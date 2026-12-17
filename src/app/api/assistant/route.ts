import Anthropic from "@anthropic-ai/sdk";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { BRAND } from "@/config/brand";
import { QUIZ } from "@/data/quiz";
import { buildSystemPrompt, PHONE_HOURS } from "@/lib/assistant/knowledge";
import { deliverLead, LeadDeliveryError } from "@/lib/lead/deliver";
import { normalizePhone, type LeadRequest } from "@/lib/lead/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** The model answers in a few seconds; saving a lead can add a cold Google Apps Script start. */
export const maxDuration = 60;

/**
 * AI assistant "Aleksandra" (chat bubble on every page), ported from Bartek on flipor.pl.
 * Needs ANTHROPIC_API_KEY in Vercel; without it the chat answers with the phone number.
 * ASSISTANT_MODEL switches the model without a code change (default Claude Haiku 5.5, the cheapest).
 * Leads go through deliverLead() with stage "chat" – the same sheet + e-mail as the quiz.
 */
const MODEL = process.env.ASSISTANT_MODEL || "claude-haiku-5-5";

const SYSTEM = buildSystemPrompt();

const values = (id: string) => (QUIZ.find((s) => s.id === id)!.options as readonly { value: string }[]).map((o) => o.value);

const SAVE_TOOL: Anthropic.Tool = {
  name: "zapisz_zgloszenie",
  description:
    "Zapisuje zgłoszenie, żeby zespół oddzwonił na bezpłatną 15-minutową rozmowę z korepetytorem. Wywołaj od razu, gdy rozmówca poda numer telefonu (imię i szczegóły nie są wymagane). Wywołaj ponownie, gdy poznasz ważne szczegóły – zespół dostanie uzupełnienie. Pola, których nie znasz, pomiń.",
  input_schema: {
    type: "object",
    properties: {
      imie: { type: "string", description: "Imię osoby, która pisze (rodzica lub ucznia)." },
      telefon: { type: "string", description: "Numer telefonu dokładnie tak, jak go podano." },
      email: { type: "string", description: "E-mail, jeśli podano." },
      oferta: { type: "string", enum: values("offer") },
      dla_kogo: { type: "string", enum: values("who") },
      etap: { type: "string", enum: values("stage") },
      poziom: { type: "string", enum: values("level") },
      przedmioty: { type: "array", items: { type: "string", enum: values("subject") }, description: "Tylko gdy oferta = science." },
      cel: { type: "string", enum: values("need") },
      podsumowanie: {
        type: "string",
        description: "2–4 zdania dla zespołu: kto pisze (rodzic/uczeń), klasa, poziom, z czym problem, cel, preferowane dni i godziny, pytania i obawy.",
      },
    },
    required: ["telefon", "podsumowanie"],
    additionalProperties: false,
  },
};

const toolInput = z.object({
  imie: z.string().trim().max(80).optional(),
  telefon: z.string().trim().max(40),
  email: z.string().trim().max(160).optional(),
  oferta: z.string().optional(),
  dla_kogo: z.string().optional(),
  etap: z.string().optional(),
  poziom: z.string().optional(),
  przedmioty: z.array(z.string()).max(4).optional(),
  cel: z.string().optional(),
  podsumowanie: z.string().trim().max(1500),
});

const body = z.object({
  leadId: z.uuid(),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1200) }))
    .min(1)
    .max(40)
    .refine((m) => m[0].role === "user" && m[m.length - 1].role === "user", "Rozmowa musi zaczynać się i kończyć wiadomością od klienta."),
  pageUrl: z.string().max(500).optional(),
  /** Where the visitor is and came from (built in the browser, src/lib/assistant/greeting.ts). */
  context: z.string().max(700).optional(),
  attribution: z.record(z.string(), z.string().max(300)).optional(),
  /** Honeypot. */
  company: z.string().max(0).optional(),
});

/* Best-effort per-instance limits (same approach as /api/leads). */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
/** How many times each conversation was saved (first save = the phone, later ones = updates). */
const saves = new Map<string, string[]>();
const MAX_SAVES = 3;

function limited(ip: string, now: number): boolean {
  for (const [k, list] of hits) {
    const recent = list.filter((t) => now - t < WINDOW);
    if (recent.length) hits.set(k, recent);
    else hits.delete(k);
  }
  const list = hits.get(ip) ?? [];
  if (list.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...list, now]);
  return false;
}

const FALLBACK_TEXT = `Przepraszam, mam chwilowy problem. Zadzwoń do nas: ${BRAND.phone} (${PHONE_HOURS}) – chętnie odpowiemy.`;

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("[assistant] ANTHROPIC_API_KEY is not set – the chat only shows the phone number.");
    return NextResponse.json({ ok: false, reply: FALLBACK_TEXT }, { status: 503 });
  }
  let parsed: z.infer<typeof body>;
  try {
    const r = body.safeParse(await request.json());
    if (!r.success) return NextResponse.json({ ok: false, reply: "Wiadomość jest za długa albo niepoprawna." }, { status: 422 });
    parsed = r.data;
  } catch {
    return NextResponse.json({ ok: false, reply: "Nieprawidłowe dane." }, { status: 400 });
  }
  if (parsed.company) return NextResponse.json({ ok: true, reply: "Dziękuję!" });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip, Date.now())) {
    return NextResponse.json({ ok: false, reply: `Dużo pytań naraz :) Zadzwoń: ${BRAND.phone}, chętnie odpowiemy.` }, { status: 429 });
  }

  const client = new Anthropic();
  const messages: Anthropic.MessageParam[] = parsed.messages.map((m, i) =>
    i === 0 && parsed.context
      ? { role: "user", content: [{ type: "text", text: `[Kontekst od strony, nie od klienta] ${parsed.context}` }, { type: "text", text: m.content }] }
      : { role: m.role, content: m.content },
  );
  let leadSaved = false;

  try {
    // Up to 3 rounds: answer, or save the lead and then answer.
    for (let round = 0; round < 3; round++) {
      const response = await client.messages.create({
        model: MODEL,
        max_tokens: 2048,
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        tools: [SAVE_TOOL],
        messages,
        output_config: { effort: "low" },
      });

      if (response.stop_reason === "refusal") {
        return NextResponse.json({ ok: true, reply: `Na to pytanie nie odpowiem, ale chętnie pomogę w sprawie zajęć. Możesz też zadzwonić: ${BRAND.phone}.`, leadSaved });
      }

      const toolUses = response.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
      if (response.stop_reason !== "tool_use" || toolUses.length === 0) {
        const reply = response.content
          .filter((b): b is Anthropic.TextBlock => b.type === "text")
          .map((b) => b.text)
          .join("\n")
          .trim();
        return NextResponse.json({ ok: true, reply: reply || FALLBACK_TEXT, leadSaved });
      }

      messages.push({ role: "assistant", content: response.content });
      const results: Anthropic.ToolResultBlockParam[] = [];
      for (const use of toolUses) {
        const outcome = await saveLead(use.input, parsed);
        if (outcome.ok) leadSaved = true;
        results.push({ type: "tool_result", tool_use_id: use.id, content: outcome.message, is_error: !outcome.ok });
      }
      messages.push({ role: "user", content: results });
    }
    return NextResponse.json({ ok: true, reply: leadSaved ? "Dziękuję! Zespół oddzwoni na bezpłatną 15-minutową rozmowę z korepetytorem." : FALLBACK_TEXT, leadSaved });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) console.error("[assistant] invalid ANTHROPIC_API_KEY");
    else if (error instanceof Anthropic.RateLimitError) console.error("[assistant] rate limited", error.message);
    else if (error instanceof Anthropic.APIError) console.error(`[assistant] API error ${error.status}`, error.message);
    else console.error("[assistant] unexpected error", error);
    return NextResponse.json({ ok: false, reply: FALLBACK_TEXT, leadSaved }, { status: 502 });
  }
}

async function saveLead(input: unknown, req: z.infer<typeof body>): Promise<{ ok: boolean; message: string }> {
  const r = toolInput.safeParse(input);
  if (!r.success) return { ok: false, message: "Brakuje telefonu albo podsumowania. Dopytaj o numer." };
  const t = r.data;
  const phone = normalizePhone(t.telefon);
  if (!phone) return { ok: false, message: "Numer telefonu jest niepoprawny. Poproś grzecznie o poprawny numer (9 cyfr)." };

  const fingerprint = JSON.stringify(t);
  const done = saves.get(req.leadId) ?? [];
  if (done.includes(fingerprint)) return { ok: true, message: "To zgłoszenie było już zapisane." };
  if (done.length >= MAX_SAVES) return { ok: true, message: "Zgłoszenie jest już zapisane, zespół zobaczy całą rozmowę." };

  const pick = (id: string, v?: string) => (v && values(id).includes(v) ? v : undefined);
  const subjects = (t.przedmioty ?? []).filter((s) => values("subject").includes(s));
  const transcript = req.messages
    .map((m) => `${m.role === "user" ? "Klient" : "Aleksandra"}: ${m.content}`)
    .join("\n")
    .slice(-6000);

  const lead = {
    stage: "chat" as const,
    // first save keeps the conversation id; updates get their own row ("…-2-chat") because the sheet skips repeated ids
    submissionId: done.length === 0 ? req.leadId : `${req.leadId}-${done.length + 1}`,
    contact: {
      name: t.imie ?? "",
      phone,
      email: t.email && z.email().safeParse(t.email).success ? t.email : "",
      firstDate: "",
      message: t.podsumowanie,
      adultOrGuardian: false,
      consent: true as const,
      marketing: false,
    },
    answers: Object.fromEntries(
      Object.entries({
        offer: pick("offer", t.oferta),
        subject: subjects.length ? subjects.join(",") : undefined,
        who: pick("who", t.dla_kogo),
        stage: pick("stage", t.etap),
        level: pick("level", t.poziom),
        need: pick("need", t.cel),
      }).filter(([, v]) => v !== undefined),
    ) as LeadRequest["answers"],
    company: "",
    pageUrl: req.pageUrl,
    attribution: req.attribution,
    chat: { summary: done.length === 0 ? t.podsumowanie : `UZUPEŁNIENIE: ${t.podsumowanie}`, transcript },
  };

  try {
    await deliverLead(lead);
  } catch (error) {
    // Never lose a lead: while the webhook is missing or down, the lead goes to the Vercel runtime logs
    // (search for "LEAD-AWARYJNY") so the team can still call back.
    const msg = error instanceof LeadDeliveryError ? error.message : "błąd zapisu";
    console.error("[assistant] LEAD-AWARYJNY (webhook nie przyjął leada)", msg, JSON.stringify({ phone, name: t.imie ?? "", summary: t.podsumowanie, page: req.pageUrl ?? "" }));
  }
  saves.set(req.leadId, [...done, fingerprint]);
  return {
    ok: true,
    message:
      done.length === 0
        ? `Zapisano numer. Podziękuj, powiedz, że zespół oddzwoni w godzinach ${PHONE_HOURS} na bezpłatną 15-minutową rozmowę z korepetytorem, i dopytaj o jedną brakującą rzecz.`
        : "Uzupełnienie zapisane.",
  };
}

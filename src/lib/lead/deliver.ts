import "server-only";
import { SCHOOL_YEAR, coursesFor, hoursLabel, isCourseOffer, labelOf, offerSummary, summarize } from "@/data/quiz";
import { normalizePhone, type ChatLeadExtra, type LeadRequest, type LeadStage, type PartialLeadRequest } from "./schema";

export class LeadDeliveryError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function sourceOf(attr: LeadRequest["attribution"], stage?: LeadStage): string {
  if (attr?.gclid || attr?.gbraid || attr?.wbraid) return "google_ads";
  if (attr?.fbclid) return "meta_ads";
  return stage === "chat" ? "website_chat" : "website";
}

const STAGE_LABEL: Record<LeadStage, string> = {
  phone: "Sam numer (quiz w toku)",
  quiz: "Quiz ukończony – bez formularza",
  callback: "Prośba o telefon (krótki formularz)",
  complete: "Pełne zgłoszenie",
  chat: "Asystentka AI Aleksandra",
};

type Lead = LeadRequest & { stage?: LeadStage; chat?: ChatLeadExtra };

/** A phone-only / quiz-only capture, shaped like a full lead with the missing fields empty. */
export function toLeadShape(p: PartialLeadRequest): LeadRequest & { stage: LeadStage } {
  return {
    stage: p.stage,
    submissionId: p.submissionId,
    contact: { name: "", phone: p.phone, email: "", firstDate: "", message: "", adultOrGuardian: false, consent: true, marketing: false },
    answers: p.answers as LeadRequest["answers"],
    company: "",
    pageUrl: p.pageUrl,
    attribution: p.attribution,
  };
}

/**
 * Payload for LEAD_WEBHOOK_URL (ZdajMatme CRM – e.g. a Base44 backend function or Google Apps Script).
 * Top-level fields are CRM-friendly; `website` carries the full structured quiz + attribution.
 */
export function buildLeadPayload(lead: Lead, receivedAt = new Date()) {
  const { contact, answers } = lead;
  const stage: LeadStage = lead.stage ?? "complete";
  const summary = summarize(answers);
  const offer = offerSummary(answers);
  const hours = hoursLabel(contact.hoursFrom, contact.hoursTo);
  const courses = coursesFor(answers);
  const schedule = courses.map((c) => `${c.day} ${c.time}`).join(" lub ");
  const firstDate = contact.firstDate ? formatDate(contact.firstDate) : "";
  const description = [
    stage === "complete"
      ? isCourseOffer(answers)
        ? `Zapis na kurs (rok szkolny ${SCHOOL_YEAR}) ze strony www.`
        : "Zgłoszenie ze strony www (quiz) – pierwsza lekcja."
      : stage === "chat"
        ? "Zapytanie z czatu (asystentka AI Aleksandra). Oddzwoń."
        : `Zgłoszenie ze strony www – ${STAGE_LABEL[stage].toLowerCase()}. Oddzwoń.`,
    stage === "chat" && !answers.offer ? "" : `Oferta: ${offer.title}${offer.price ? ` (${offer.price} zł / 60 min)` : ""}`,
    ...summary.map((r) => `${r.label}: ${r.value}`),
    schedule ? `Termin kursu: ${schedule}` : "",
    firstDate ? `Preferowana data pierwszej lekcji: ${firstDate}` : "",
    hours ? `Preferowane godziny: ${hours}` : "",
    contact.message ? `Wiadomość: ${contact.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    lead_stage: stage,
    lead_stage_label: STAGE_LABEL[stage],
    status: "Nowy",
    full_name: stage === "complete" || (stage === "chat" && contact.name) ? contact.name : `(${STAGE_LABEL[stage]})`,
    phone: normalizePhone(contact.phone) ?? contact.phone,
    email: contact.email,
    source: sourceOf(lead.attribution, stage),
    service_type:
      answers.offer === "e8" || answers.offer === "matura"
        ? `${labelOf("offer", answers.offer)} 2027/2028`
        : answers.offer === "science"
          ? `Korepetycje – ${labelOf("subject", answers.subject) || "fizyka/chemia/biologia"}`
          : labelOf("offer", answers.offer),
    subject: answers.offer === "science" ? labelOf("subject", answers.subject) : "Matematyka",
    service_category: answers.offer === "science" ? "tutoring_science" : "tutoring_math",
    quoted_price: offerSummary(answers).price && !(stage === "chat" && !answers.offer) ? `${offerSummary(answers).price} zł / 60 min` : "do ustalenia",
    client_type: answers.who === "self" ? "Uczeń" : answers.who ? "Rodzic / opiekun" : "",
    student_stage: labelOf("stage", answers.stage) || (answers.offer === "e8" ? "Szkoła podstawowa, klasa 8" : answers.offer === "matura" ? "Klasa maturalna" : ""),
    math_level: labelOf("level", answers.level) || (answers.stage === "loext" ? "Rozszerzony" : answers.stage === "lobasic" ? "Podstawowy" : ""),
    goal: labelOf("need", answers.need),
    first_name: contact.name,
    preferred_start: schedule ? `${schedule} (rok szkolny ${SCHOOL_YEAR})` : firstDate,
    preferred_first_date: contact.firstDate ?? "",
    preferred_hours: hours,
    description,
    website: {
      // the Sheets/CRM script skips a repeated submission_id – each stage gets its own row
      submission_id: stage === "complete" ? lead.submissionId : `${lead.submissionId}-${stage}`,
      lead_id: lead.submissionId,
      received_at: receivedAt.toISOString(),
      page_url: lead.pageUrl ?? "",
      attribution: lead.attribution ?? null,
      answers,
      answers_labels: Object.fromEntries(summary.map((r) => [r.id, r.value])),
      price_reference: offer.price ? { amount: offer.price, currency: "PLN", minutes: 60 } : null,
      message: contact.message,
      adult_or_guardian: contact.adultOrGuardian,
      consent: { given: true, at: receivedAt.toISOString() },
      marketing_consent: contact.marketing === true,
      ...(lead.chat ? { chat_summary: lead.chat.summary, chat_transcript: lead.chat.transcript } : {}),
    },
  };
}

/** "2026-12-03" → "czwartek, 3 grudnia 2026" */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d)));
}

export async function deliverLead(lead: Lead): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.error("[leads] LEAD_WEBHOOK_URL is not configured – lead was NOT delivered.");
    throw new LeadDeliveryError("Formularz nie jest jeszcze podłączony. Zadzwoń do nas – odbieramy.", 503);
  }
  const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": `${lead.submissionId}:${lead.stage ?? "complete"}` };
  if (process.env.LEAD_WEBHOOK_SECRET) headers["X-Webhook-Secret"] = process.env.LEAD_WEBHOOK_SECRET;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(buildLeadPayload(lead)),
      signal: AbortSignal.timeout(25_000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("[leads] webhook unreachable", error);
    throw new LeadDeliveryError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń.", 502);
  }
  if (!response.ok) {
    console.error(`[leads] webhook responded ${response.status}`, await response.text().catch(() => ""));
    throw new LeadDeliveryError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń.", 502);
  }
  // Google Apps Script always answers 200 – even when the script crashed. It reports the outcome in the body.
  const body = await response.text().catch(() => "");
  let reply: { ok?: unknown } | null = null;
  try {
    reply = JSON.parse(body) as { ok?: unknown };
  } catch {
    reply = null;
  }
  const appsScript = /^https:\/\/script\.google(usercontent)?\.com\//.test(url);
  if (reply?.ok === false || (appsScript && reply?.ok !== true)) {
    console.error("[leads] webhook did not confirm the lead", body.slice(0, 500));
    throw new LeadDeliveryError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń.", 502);
  }
}

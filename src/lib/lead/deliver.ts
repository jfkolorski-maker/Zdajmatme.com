import "server-only";
import { IS_PRODUCTION } from "@/config/brand";
import { levelById } from "@/data/site";
import { FREQ_LABEL, GOAL_LABEL, TIME_LABEL, normalizePhone, type Lead, type LeadStage } from "./schema";

export class LeadDeliveryError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/**
 * Demo mode: everything except the production deployment validates the form and answers "ok" with demo:true,
 * but delivers NOTHING (FORTUNAT W-07; brief §22 – the demo must not send real leads).
 * Override only on purpose with LEAD_DELIVERY=live (e.g. an end-to-end test on a preview).
 */
export const LEAD_DEMO = !IS_PRODUCTION && process.env.LEAD_DELIVERY !== "live";

function sourceOf(attr?: Record<string, string>): string {
  if (attr?.gclid || attr?.gbraid || attr?.wbraid) return "google_ads";
  if (attr?.fbclid) return "meta_ads";
  if (attr?.utm_source) return `utm:${attr.utm_source}`.slice(0, 60);
  return "website";
}

const STAGE_LABEL: Record<LeadStage, string> = {
  callback: "Prośba o telefon (numer + etap nauki)",
  details: "Uzupełnienie: cel, częstotliwość, terminy",
};

/**
 * Payload for LEAD_WEBHOOK_URL (Google Apps Script → sheet + e-mail; later the CRM).
 * Status names follow docs/2027/SALES_OPERATIONS.md (12 CRM statuses). Every stage is its own row:
 * submission_id = "<id>" for the lead, "<id>-details" for the enrichment; lead_id joins them.
 */
export function buildLeadPayload(lead: Lead, receivedAt = new Date()) {
  const level = levelById(lead.level);
  const isDetails = lead.stage === "details";
  const lines = [
    isDetails ? "Uzupełnienie zgłoszenia ze strony (3 pytania)." : "Nowe zgłoszenie ze strony: prośba o telefon. Oddzwoń.",
    `Etap nauki: ${level?.label ?? lead.level}`,
    level ? `Cena orientacyjna: ${level.price} zł / 60 min` : "",
    !isDetails ? `Wypełnia: ${lead.role === "student" ? "uczeń / uczennica" : "rodzic / opiekun"}` : "",
    isDetails && lead.goal ? `Cel: ${GOAL_LABEL[lead.goal]}` : "",
    isDetails && lead.frequency ? `Częstotliwość: ${FREQ_LABEL[lead.frequency]}` : "",
    isDetails && lead.times.length ? `Pasujące pory: ${lead.times.map((t) => TIME_LABEL[t]).join(", ")}` : "",
    isDetails && lead.message ? `Wiadomość: ${lead.message}` : "",
  ].filter(Boolean);

  return {
    lead_stage: lead.stage,
    lead_stage_label: STAGE_LABEL[lead.stage],
    // "Nowy" = the sheet's existing status value (README contract); CRM statuses 2–12: docs/2027/SALES_OPERATIONS.md
    status: "Nowy",
    full_name: isDetails && lead.name ? lead.name : `(${STAGE_LABEL[lead.stage]})`,
    first_name: isDetails ? lead.name : "",
    phone: normalizePhone(lead.phone) ?? lead.phone,
    email: "",
    source: sourceOf(lead.attribution),
    service_type: "Korepetycje 1:1 – matematyka",
    subject: "Matematyka",
    service_category: "tutoring_math",
    student_stage: level?.label ?? "",
    math_level: lead.level === "mr" ? "Rozszerzony" : "Podstawowy",
    quoted_price: level ? `${level.price} zł / 60 min` : "do ustalenia",
    client_type: !isDetails ? (lead.role === "student" ? "Uczeń" : "Rodzic / opiekun") : "",
    goal: isDetails && lead.goal ? GOAL_LABEL[lead.goal] : "",
    preferred_frequency: isDetails && lead.frequency ? FREQ_LABEL[lead.frequency] : "",
    preferred_hours: isDetails ? lead.times.map((t) => TIME_LABEL[t]).join(", ") : "",
    // kept from the 2026 contract so existing sheet columns stay filled (empty = not asked any more)
    preferred_start: "",
    preferred_first_date: "",
    description: lines.join("\n"),
    website: {
      submission_id: isDetails ? `${lead.submissionId}-details` : lead.submissionId,
      lead_id: lead.submissionId,
      received_at: receivedAt.toISOString(),
      page_url: lead.pageUrl ?? "",
      placement: lead.placement ?? "",
      attribution: lead.attribution ?? null,
      level: lead.level,
      // Legal basis: answering the visitor's own request (art. 6(1)(b) RODO) – no marketing consent is collected.
      legal_basis: "art. 6 ust. 1 lit. b RODO – kontakt na prośbę osoby",
      adult_or_guardian: lead.stage === "callback" ? lead.adultOrGuardian : null,
      message: isDetails ? lead.message : "",
      marketing_consent: false,
    },
  };
}

export async function deliverLead(lead: Lead): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.error("[leads] LEAD_WEBHOOK_URL is not configured – lead was NOT delivered.");
    throw new LeadDeliveryError("Formularz nie jest jeszcze podłączony. Zadzwoń do nas, odbieramy.", 503);
  }
  const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": `${lead.submissionId}:${lead.stage}` };
  if (process.env.LEAD_WEBHOOK_SECRET) headers["X-Webhook-Secret"] = process.env.LEAD_WEBHOOK_SECRET;

  let response: Response;
  try {
    response = await fetch(url, { method: "POST", headers, body: JSON.stringify(buildLeadPayload(lead)), signal: AbortSignal.timeout(25_000), cache: "no-store" });
  } catch (error) {
    console.error("[leads] webhook unreachable", error);
    throw new LeadDeliveryError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń.", 502);
  }
  if (!response.ok) {
    console.error(`[leads] webhook responded ${response.status}`, await response.text().catch(() => ""));
    throw new LeadDeliveryError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń.", 502);
  }
  // Google Apps Script answers 200 even when the script crashed – the body says what happened.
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

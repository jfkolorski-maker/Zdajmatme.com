import { z } from "zod";

/**
 * Lead contract of the 2027 site (two steps, one submissionId):
 *  1. "callback" – level + phone (the lead; minimum effort, C-08),
 *  2. "details"  – optional answers that shorten the call and help match a tutor (brief §34).
 * Shared by the browser (instant validation) and /api/leads (authoritative validation).
 */

/** "+48XXXXXXXXX" for Polish numbers, "+<digits>" for international ones, null when invalid. */
export function normalizePhone(input: string): string | null {
  const trimmed = input.trim();
  if (!/^[+\d\s()\-./]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  const hadPlus = trimmed.startsWith("+");
  if (!hadPlus && digits.startsWith("00")) digits = digits.slice(2);
  const international = hadPlus || trimmed.startsWith("00");
  if (!international && digits.length === 9) return /^[1-9]\d{8}$/.test(digits) ? `+48${digits}` : null;
  if (digits.startsWith("48") && digits.length === 11) return /^[1-9]\d{8}$/.test(digits.slice(2)) ? `+${digits}` : null;
  if (international && digits.length >= 8 && digits.length <= 15 && !digits.startsWith("0")) return `+${digits}`;
  return null;
}

export const LEVEL_IDS = ["sp", "e8", "lo", "mp", "mr", "other"] as const;
export const GOAL_IDS = ["grades", "gaps", "exam", "confidence", "higher"] as const;
export const FREQ_IDS = ["1", "2", "more"] as const;
export const TIME_IDS = ["afternoon", "evening", "weekend"] as const;

export const GOAL_LABEL: Record<(typeof GOAL_IDS)[number], string> = {
  grades: "Bieżące oceny i sprawdziany",
  gaps: "Nadrobienie zaległości",
  exam: "Przygotowanie do egzaminu",
  confidence: "Pewność siebie, mniej stresu",
  higher: "Wyższy wynik (np. rozszerzenie)",
};
export const FREQ_LABEL: Record<(typeof FREQ_IDS)[number], string> = { "1": "1 lekcja w tygodniu", "2": "2 lekcje w tygodniu", more: "Więcej przed egzaminem" };
export const TIME_LABEL: Record<(typeof TIME_IDS)[number], string> = { afternoon: "Popołudnia (pn–pt)", evening: "Wieczory po 18:00", weekend: "Weekend" };

const phone = z
  .string()
  .trim()
  .min(1, "Podaj numer telefonu.")
  .refine((v) => normalizePhone(v) !== null, "Podaj poprawny numer, np. 730 170 804.");

const common = {
  submissionId: z.uuid(),
  /** Honeypot – named unlike any real field so browsers never autofill it (B-20). */
  hp_x7q: z.string().max(0).optional().default(""),
  pageUrl: z.string().max(500).optional(),
  placement: z.string().max(40).optional(),
  attribution: z.record(z.string(), z.string().max(300)).optional(),
};

export const callbackSchema = z
  .object({
    stage: z.literal("callback"),
    ...common,
    level: z.enum(LEVEL_IDS, { error: "Wybierz, kogo dotyczy zgłoszenie." }),
    phone,
    role: z.enum(["parent", "student"]).default("parent"),
    /** Student filling in: adult, or the number belongs to a parent/guardian. */
    adultOrGuardian: z.boolean().optional().default(false),
  })
  .refine((v) => v.role !== "student" || v.adultOrGuardian, { path: ["adultOrGuardian"], message: "Potwierdź, aby kontynuować." });

export const detailsSchema = z.object({
  stage: z.literal("details"),
  ...common,
  phone,
  level: z.enum(LEVEL_IDS),
  goal: z.enum(GOAL_IDS).optional(),
  frequency: z.enum(FREQ_IDS).optional(),
  times: z.array(z.enum(TIME_IDS)).max(3).optional().default([]),
  name: z.string().trim().max(60, "Imię jest za długie.").optional().default(""),
  message: z.string().trim().max(1000, "Wiadomość może mieć maks. 1000 znaków.").optional().default(""),
});

export const leadSchema = z.discriminatedUnion("stage", [callbackSchema, detailsSchema]);
export type CallbackLead = z.infer<typeof callbackSchema>;
export type DetailsLead = z.infer<typeof detailsSchema>;
export type Lead = z.infer<typeof leadSchema>;
export type LeadStage = Lead["stage"];

/** Browser-side check of step 1 – the same rules as the server. */
export function validateCallback(v: { level?: string; phone: string; role: string; adultOrGuardian: boolean }) {
  const errors: Partial<Record<"level" | "phone" | "adultOrGuardian", string>> = {};
  if (!v.level || !(LEVEL_IDS as readonly string[]).includes(v.level)) errors.level = "Wybierz, kogo dotyczy zgłoszenie.";
  if (!v.phone.trim()) errors.phone = "Podaj numer telefonu.";
  else if (!normalizePhone(v.phone)) errors.phone = "Podaj poprawny numer, np. 730 170 804.";
  if (v.role === "student" && !v.adultOrGuardian) errors.adultOrGuardian = "Potwierdź, aby kontynuować.";
  return errors;
}

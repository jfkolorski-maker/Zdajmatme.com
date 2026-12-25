/**
 * Company data – the single source of truth for name, contact, prices and dates.
 * Every value has a source. Status of each fact: docs/2027/VERIFIED_BUSINESS_DATA.md.
 */
export const BRAND = {
  name: "ZdajMatme.com",
  shortName: "ZdajMatme",
  /** Canonical address: NEXT_PUBLIC_SITE_URL, else Vercel's production URL, else zdajmatme.com. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://zdajmatme.com")
  ).replace(/\/$/, ""),
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "730 170 804",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "zdajtoznami@gmail.com",
  /** When the phone is answered (owner, 14.12.2026; zdajmatme.com). */
  hours: "9:00–20:00",
  /** Same hours as numbers (Europe/Warsaw) – outside them the site points to the callback form (19.12.2026). */
  open: { from: 9, to: 20 },
  /** Public company profiles (Google Business Profile, Facebook, YouTube…) for schema.org sameAs. Add only real, owner-confirmed addresses. */
  profiles: [] as string[],
  privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL || "/polityka-prywatnosci",
  owner: { name: "Oliwia Siedlec", first: "Oliwia", genitive: "Oliwii", instrumental: "Oliwią", role: "założycielka ZdajMatme" },
  seo: {
    title: "Korepetycje z matematyki online 1:1 – od klasy 4 do matury | ZdajMatme",
    description:
      "Korepetycje z matematyki online 1:1: klasy 4–8, egzamin ósmoklasisty, liceum, technikum i matura. 110 zł za 60 min, rozszerzenie 125 zł. Start: bezpłatna rozmowa 15 min.",
  },
} as const;

/**
 * Prices of individual 1:1 lessons (zdajmatme.com + owner's brief, 17.12.2026). Do NOT change without the owner.
 * Monthly figures on the site are an ILLUSTRATION (lessons × price), not a separate price list.
 */
export const PRICES = {
  basic: 110,
  extended: 125,
  minutes: 60,
  pack10: { basic: 990, extended: 1125 },
} as const;

/** Official CKE dates 2027 (BIP CKE, komunikat 20.08.2026 – docs research/EXAM_FACTS_2027.md). */
export const EXAMS = {
  maturaBasic: { label: "Matura z matematyki – poziom podstawowy", short: "Matura podstawowa", date: "2027-05-05", human: "5 maja 2027" },
  maturaExtended: { label: "Matura z matematyki – poziom rozszerzony", short: "Matura rozszerzona", date: "2027-05-11", human: "11 maja 2027" },
  e8: { label: "Egzamin ósmoklasisty z matematyki", short: "Egzamin ósmoklasisty", date: "2027-05-11", human: "11 maja 2027" },
} as const;
export type ExamId = keyof typeof EXAMS;

/**
 * Referral programme (designed earlier with the owner). NOT confirmed as currently active (brief §40):
 * while false the page is noindex, carries a "draft" note and is not linked from the menu or landing pages.
 */
export const REFERRAL_CONFIRMED = false;

/**
 * Operator of the site (KRS 0001192386, data given by the owner on 2026-12-02).
 * KSH art. 206 requires seat + address, registry court, KRS, NIP and share capital on the website.
 */
export const LEGAL = {
  name: "ZDAJ TO spółka z ograniczoną odpowiedzialnością",
  shortName: "ZDAJ TO sp. z o.o.",
  seat: "Warszawie",
  address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "ul. Prymasa Augusta Hlonda 10B/10, 02-972 Warszawa",
  court: process.env.NEXT_PUBLIC_LEGAL_COURT || "Sąd Rejonowy dla m.st. Warszawy w Warszawie, XIII Wydział Gospodarczy Krajowego Rejestru Sądowego",
  krs: "0001192386",
  nip: "9512629088",
  regon: "542640501",
  capital: process.env.NEXT_PUBLIC_LEGAL_CAPITAL || "5 000,00 zł",
  effectiveFrom: "18 grudnia 2026 r.", // treść zmieniona z nową stroną (formularz 2-krokowy, bez czatu AI)
} as const;

/** tel: link – Polish numbers get +48. */
export const telHref = (phone: string = BRAND.phone) => {
  const d = phone.replace(/[^\d+]/g, "");
  return `tel:${d.startsWith("+") ? d : `+48${d}`}`;
};

/**
 * Deployment mode. Only the production deployment (main → zdajmatme.com) is indexed, loads tags and delivers leads.
 * Previews and local builds are a DEMO: noindex, no analytics, the form validates but sends nothing (FORTUNAT S-01, W-07).
 */
export const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

/**
 * Company data – the single source of truth for name, contact and figures.
 * Source: zdajmatme.com (footer, contact) + the owner's brief (price, Oliwia).
 */
export const BRAND = {
  name: "ZdajMatme.com",
  shortName: "ZdajMatme",
  tagline: "Matematyka, która buduje pewność siebie",
  /** Canonical address: NEXT_PUBLIC_SITE_URL, else Vercel's production URL, else zdajmatme.com. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://zdajmatme.com")
  ).replace(/\/$/, ""),
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "730 170 804",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "zdajtoznami@gmail.com",
  privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL || "/polityka-prywatnosci",
  owner: { name: "Oliwia Siedlec", first: "Oliwia", genitive: "Oliwii", role: "Założycielka – ZdajMatme.com" },
  /** Reference price for individual 1:1 lessons (owner's brief). Courses: price discussed on the call. */
  price: { amount: 110, minutes: 60, label: "110 zł / 60 min" },
  seo: {
    title: "Korepetycje z matematyki online 1:1, kurs ósmoklasisty i maturalny | ZdajMatme.com",
    description:
      "Korepetycje indywidualne z matematyki online, kurs do egzaminu ósmoklasisty i kurs maturalny 2026 (podstawa i rozszerzenie). Zajęcia na Microsoft Teams z wirtualną tablicą. Umów pierwszą lekcję.",
  },
} as const;

/**
 * Operator of the site (KRS 0001192386, data given by the owner on 2026-12-02).
 * KSH art. 206 requires seat + address, registry court, KRS, NIP and share capital on the website.
 * Fields marked [UZUPEŁNIJ] are still missing – they are visible on the legal pages on purpose.
 */
export const LEGAL = {
  name: "ZDAJ TO spółka z ograniczoną odpowiedzialnością",
  shortName: "ZDAJ TO sp. z o.o.",
  /** Locative, used as "z siedzibą w …". */
  seat: "Warszawie",
  address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "[UZUPEŁNIJ: ulica i numer, kod pocztowy] Warszawa",
  court: process.env.NEXT_PUBLIC_LEGAL_COURT || "Sąd Rejonowy dla m.st. Warszawy w Warszawie, [UZUPEŁNIJ: XII/XIII/XIV] Wydział Gospodarczy Krajowego Rejestru Sądowego",
  krs: "0001192386",
  nip: "9512629088",
  regon: "542640501",
  capital: process.env.NEXT_PUBLIC_LEGAL_CAPITAL || "[UZUPEŁNIJ: np. 5 000,00 zł]",
  /** Date the current versions of the policy and terms take effect. */
  effectiveFrom: "2 grudnia 2026 r.",
} as const;

/** tel: link – Polish numbers get +48. */
export const telHref = (phone: string = BRAND.phone) => {
  const d = phone.replace(/[^\d+]/g, "");
  return `tel:${d.startsWith("+") ? d : `+48${d}`}`;
};

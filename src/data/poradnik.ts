/** Guides (/poradnik). Dates are publication dates; facts in the guides come from CKE announcements linked in each guide. */
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; kicker: string };

export const GUIDES: Guide[] = [
  {
    slug: "matura-2027-matematyka",
    kicker: "Matura 2027",
    title: "Matura 2027 z matematyki – terminy, próg zdawalności i plan nauki",
    description: "Kiedy jest matura z matematyki w 2027 roku, ile trwa, ile trzeba zdobyć, żeby zdać, i jak rozplanować naukę od stycznia do maja.",
    published: "2026-12-16",
  },
  {
    slug: "egzamin-osmoklasisty-2027-matematyka",
    kicker: "Egzamin ósmoklasisty 2027",
    title: "Egzamin ósmoklasisty 2027 z matematyki – termin i jak się przygotować",
    description: "Termin egzaminu ósmoklasisty z matematyki w 2027 roku, ile trwa, kiedy są wyniki i jak przygotować dziecko krok po kroku.",
    published: "2026-12-16",
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug)!;

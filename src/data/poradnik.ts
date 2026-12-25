/** Guides (/poradnik). Dates are publication dates; facts in the guides come from CKE announcements linked in each guide. */
export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; kicker: string };

export const GUIDES: Guide[] = [
  {
    slug: "probna-matura-matematyka-2026-wynik",
    kicker: "Próbna matura",
    title: "Wynik próbnej matury z matematyki 2026 – za co były punkty i co dalej",
    description: "Ile punktów dawał każdy dział w arkuszu CKE z 18 grudnia 2026, co znaczy Twój wynik i jak ułożyć naukę do 5 maja 2027.",
    published: "2026-12-25",
  },
  {
    slug: "ile-kosztuja-korepetycje-z-matematyki",
    kicker: "Ceny korepetycji",
    title: "Ile kosztują korepetycje z matematyki? Ceny za godzinę i za miesiąc",
    description: "Średnie ceny korepetycji z matematyki w Polsce według poziomu i formy, koszt miesięczny i pytania, które warto zadać, zanim wybierzesz korepetytora.",
    published: "2026-12-25",
  },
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

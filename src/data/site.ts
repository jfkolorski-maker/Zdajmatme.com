/**
 * Shared page content. Every statement comes from zdajmatme.com, its terms (regulamin) or the owner's brief.
 * Statements still waiting for the owner's confirmation are listed in docs/2027/VERIFIED_BUSINESS_DATA.md
 * and are NOT published here.
 */
import { BRAND, EXAMS, PRICES, type ExamId } from "@/config/brand";

/* ───────── levels: the one question that routes every visitor (form, landing pages, CRM) ───────── */
export type LevelId = "sp" | "e8" | "lo" | "mp" | "mr" | "other";
export const LEVELS: { id: LevelId; label: string; short: string; price: number; href: string; exam?: ExamId }[] = [
  { id: "sp", label: "Szkoła podstawowa, klasy 4–8", short: "Klasy 4–8", price: PRICES.basic, href: "/korepetycje-matematyka-szkola-podstawowa" },
  { id: "e8", label: "Egzamin ósmoklasisty 2027", short: "Egzamin 8-klasisty", price: PRICES.basic, href: "/korepetycje-matematyka-egzamin-osmoklasisty", exam: "e8" },
  { id: "lo", label: "Liceum lub technikum, bieżący materiał", short: "Liceum / technikum", price: PRICES.basic, href: "/korepetycje-matematyka-liceum" },
  { id: "mp", label: "Matura podstawowa 2027", short: "Matura podstawowa", price: PRICES.basic, href: "/korepetycje-matematyka-matura", exam: "maturaBasic" },
  { id: "mr", label: "Matura rozszerzona 2027", short: "Matura rozszerzona", price: PRICES.extended, href: "/korepetycje-matematyka-matura-rozszerzona", exam: "maturaExtended" },
  { id: "other", label: "Inna sytuacja (np. studia, poprawka)", short: "Inna sytuacja", price: PRICES.basic, href: "/korepetycje-indywidualne" },
];
export const levelById = (id?: string) => LEVELS.find((l) => l.id === id);

/* ───────── navigation ───────── */
export const NAV = [
  { href: "/korepetycje-indywidualne", label: "Korepetycje 1:1" },
  { href: "/jak-wyglada-lekcja", label: "Jak wygląda lekcja" },
  { href: "/cennik", label: "Cennik" },
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
];

/* ───────── facts strip under the hero (all confirmed on zdajmatme.com) ───────── */
export const FACTS = [
  { icon: "user", title: "Lekcja 1:1, 60 minut", text: "Tylko uczeń i korepetytor. Pełna godzina." },
  { icon: "board", title: "Microsoft Teams i tablica", text: "Piszecie razem na wspólnej tablicy." },
  { icon: "phone", title: "Rozmowa 15 min gratis", text: "Zanim zapłacisz cokolwiek." },
  { icon: "swap", title: "Zmiana korepetytora gratis", text: "Gdy pierwszy wybór nie pasuje." },
] as const;

/* ───────── how it starts (process from zdajmatme.com: free call → plan → lessons → reports) ───────── */
export const START_STEPS = [
  { title: "Zostaw numer albo zadzwoń", text: `Oddzwaniamy w godzinach ${BRAND.hours}. Wystarczy numer i etap nauki.` },
  { title: "Rozmowa 15 minut, bezpłatnie", text: "Pytamy o klasę, problem i cel. To nie jest lekcja i do niczego nie zobowiązuje." },
  { title: "Dobór korepetytora i terminu", text: "Pod poziom ucznia, egzamin i godziny, które Wam pasują." },
  { title: "Pierwsza lekcja na Teams", text: "60 minut na wspólnej tablicy. Potem stały rytm i informacje dla rodzica." },
];

/* ───────── what a lesson looks like (facts: Teams, shared whiteboard, active solving, practice after the lesson) ───────── */
export const LESSON_FLOW = [
  { title: "Łączycie się przez Teams", text: "Link przychodzi przed lekcją. Wystarczy komputer lub tablet z mikrofonem." },
  { title: "Start od tego, z czym uczeń przychodzi", text: "Sprawdzian, zadanie domowe, dział, który sprawia kłopot." },
  { title: "Tłumaczenie na wspólnej tablicy", text: "Korepetytor pisze krok po kroku, uczeń widzi każdy ruch i pyta od razu." },
  { title: "Uczeń rozwiązuje sam, z pomocą obok", text: "Nie ogląda prezentacji. Liczy, myli się i poprawia przy korepetytorze." },
  { title: "Zadania do utrwalenia", text: "Po lekcji uczeń dostaje zadania, a rodzic informację o postępach." },
];

/** Real lesson recordings (YouTube thumbnails stored locally = first look at the real whiteboard). */
export const BOARDS = [
  { id: "lo", tab: "Liceum", topic: "Funkcja i jej wartości", img: "/video/lekcja-poster.webp", youtubeId: "8fBZJu4RNss" },
  { id: "e8", tab: "Egzamin 8-klasisty", topic: "Kąty w trójkącie", img: "/video/e8-fragment-poster.webp", youtubeId: "mLvQZZW3XYI" },
  { id: "mr", tab: "Matura rozszerzona", topic: "Równanie z parametrem", img: "/video/matura-r-poster.webp", youtubeId: "C1xyYJieWOE" },
] as const;

/* ───────── clear rules (zdajmatme.com FAQ + regulamin) ───────── */
export const RULES = [
  { title: "Płacisz za odbyte lekcje", text: "Lekcje indywidualne rozliczamy po każdym miesiącu nauki." },
  { title: "Przełożenie bez opłat", text: "Odwołaj lekcję najpóźniej 24 godziny wcześniej, a przełożymy ją na inny termin." },
  { title: "Zmiana korepetytora bez kosztów", text: "Jeśli korepetytor nie przypadnie uczniowi do gustu, zmienimy go." },
  { title: "Najpierw rozmowa, potem decyzja", text: "Bezpłatne 15 minut z korepetytorem. Bez zobowiązań." },
];

/* ───────── opinions: real message screenshots from zdajmatme.com ─────────
 * Shown: 6 of 10. Left out: opinia-1 and opinia-5 (identical text, different messengers – verify), opinia-9, opinia-10.
 * TODO (owner): confirm the authors' consent to publish; consider blurring children's first names. */
export const OPINIONS = [
  { img: "/opinie/opinia-2.webp", w: 1100, h: 732, who: "Rodzic ucznia", text: "Syn dostał 5 ze sprawdzianu z równań i przestał się stresować matematyką." },
  { img: "/opinie/opinia-4.webp", w: 775, h: 571, who: "Rodzic uczennicy", text: "Córka powiedziała, że pierwszy raz ktoś tak spokojnie i dokładnie wytłumaczył jej ułamki." },
  { img: "/opinie/opinia-7.webp", w: 852, h: 459, who: "Uczeń", text: "Świetnie tłumaczysz i w końcu nie stresuję się przed sprawdzianem. Dostałem 5." },
  { img: "/opinie/opinia-3.webp", w: 700, h: 325, who: "Rodzic ucznia", text: "Syn mówi, że w końcu rozumie funkcje i czuje się pewniej przed sprawdzianem." },
  { img: "/opinie/opinia-6.webp", w: 1100, h: 779, who: "Rodzic uczennicy", text: "Córka dostała 5 ze sprawdzianu z procentów. Miesiąc temu miała z tym duży problem." },
  { img: "/opinie/opinia-8.webp", w: 1100, h: 464, who: "Rodzic uczennicy", text: "Wszystko jest spokojnie i dokładnie tłumaczone, a córka po zajęciach naprawdę wie, co robić." },
];

/* ───────── FAQ shared by all pages (answers from zdajmatme.com FAQ + regulamin) ───────── */
export const FAQ_COMMON = [
  {
    q: "Ile kosztuje lekcja i jak się płaci?",
    a: `Lekcja 1:1 trwa ${PRICES.minutes} minut i kosztuje ${PRICES.basic} zł, na poziomie rozszerzonym ${PRICES.extended} zł. Za lekcje indywidualne rozliczamy się po każdym miesiącu nauki. Pakiet 10 lekcji kosztuje ${PRICES.pack10.basic} zł (rozszerzenie ${PRICES.pack10.extended} zł).`,
  },
  {
    q: "Czy muszę od razu kupić lekcje?",
    a: "Nie. Zaczynamy od bezpłatnej 15-minutowej rozmowy z korepetytorem: poznajemy poziom ucznia i układamy plan. To nie jest lekcja i do niczego nie zobowiązuje.",
  },
  {
    q: "Co jeśli korepetytor nie przypadnie dziecku do gustu?",
    a: "Zmienimy go na innego, bezpłatnie. Wystarczy dać nam znać telefonicznie lub mailowo.",
  },
  {
    q: "Czego potrzeba do lekcji online?",
    a: "Komputera lub tabletu z internetem i mikrofonem. Zajęcia odbywają się na Microsoft Teams, link dostajesz przed lekcją. Nie trzeba nic kupować.",
  },
  {
    q: "Co jeśli musimy odwołać lekcję?",
    a: "Daj znać najpóźniej 24 godziny wcześniej, a przełożymy lekcję indywidualną bezpłatnie na inny termin.",
  },
  {
    q: "Jak dowiem się, jak idzie dziecku?",
    a: "Rodzice regularnie dostają informacje o postępach: co zostało przerobione i nad czym uczeń teraz pracuje.",
  },
];

/**
 * Page FAQ + the common FAQ without repeating a topic the page already answers
 * (e.g. "Co jeśli muszę odwołać lekcję?" and "Co jeśli musimy odwołać lekcję?").
 */
const FAQ_TOPICS: RegExp[] = [/odwoła/i, /ile koszt|jak się płaci|kiedy się płaci/i, /czego potrzeb/i, /nie przypadnie|zmian\w* korepetytora/i, /jak idzie|postęp/i, /od razu kupić/i];
export function mergeFaq(extra: readonly { q: string; a: string }[] = []) {
  const covered = (q: string) => FAQ_TOPICS.some((t) => t.test(q) && extra.some((e) => t.test(e.q)));
  return [...extra, ...FAQ_COMMON.filter((f) => !covered(f.q))];
}

export const FAQ_ONLINE = {
  q: "Czy korepetycje online działają tak samo dobrze jak na żywo?",
  a: "Uczeń i korepetytor piszą na jednej tablicy jednocześnie, więc korepetytor widzi każdy krok rozwiązania. Odpada dojazd, więc łatwiej utrzymać regularne lekcje. Jak to wygląda, pokazujemy na nagraniach z prawdziwych lekcji.",
};

export const daysUntil = (iso: string, now = new Date()) => {
  const target = Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((target - today) / 86_400_000));
};
export { EXAMS };

/**
 * Aleksandra's first words, fitted to the visitor: the page they are on, the ad / search phrase
 * that brought them (utm_term, utm_campaign), the time of day and whether they already talked.
 * Pure (no browser APIs), so it is unit-tested; the same text goes to the model as context,
 * so the conversation continues it instead of greeting twice.
 */
import type { Attribution } from "../ads/attribution";

export interface Greeting {
  /** "Dzień dobry, jestem Aleksandra 👋" */
  hello: string;
  text: string;
  chips: string[];
  /** One line for the model: where the visitor is and where they came from. */
  context: string;
}

interface Topic {
  id: string;
  name: string;
  /** Pages that are about this topic (path prefixes). */
  paths: string[];
  /** Lower-case fragments matched in the ad keyword / campaign. */
  match: RegExp;
  line: string;
  chips: string[];
}

/** Order matters: the more specific topics come first. */
const TOPICS: Topic[] = [
  {
    id: "e8",
    name: "egzamin ósmoklasisty",
    paths: ["/kurs-osmoklasisty", "/korepetycje-matematyka-egzamin-osmoklasisty"],
    match: /[óo]smoklas|8[\s-]?klas|egzamin 8|e8/,
    line: "Przygotowania do egzaminu ósmoklasisty? Pomogę wybrać kurs albo lekcje 1-na-1 i umówić pierwsze zajęcia.",
    chips: ["Kurs czy lekcje 1-na-1?", "Ile to kosztuje?", "Oddzwońcie do mnie"],
  },
  {
    id: "matura",
    name: "matura z matematyki",
    paths: ["/kurs-maturalny", "/korepetycje-matematyka-matura"],
    match: /matur|rozszerz/,
    line: "Matura z matematyki – podstawa czy rozszerzenie? Pomogę dobrać zajęcia i umówić pierwszą lekcję.",
    chips: ["Podstawa", "Rozszerzenie", "Ile kosztuje lekcja?"],
  },
  {
    id: "science",
    name: "fizyka, chemia lub biologia",
    paths: [],
    match: /fizyk|chemi|biolog/,
    line: "Szukasz korepetycji z fizyki, chemii lub biologii? Uczymy 1-na-1 online – pomogę umówić pierwszą lekcję.",
    chips: ["Fizyka", "Chemia", "Biologia"],
  },
  {
    id: "indiv",
    name: "korepetycje z matematyki 1-na-1",
    paths: ["/korepetycje-indywidualne"],
    match: /korepet|matemat|lekcj/,
    line: "Szukasz korepetycji z matematyki online? Odpowiem na pytania i pomogę umówić pierwszą lekcję 1-na-1.",
    chips: ["Ile kosztuje lekcja?", "Jak wyglądają zajęcia?", "Oddzwońcie do mnie"],
  },
];

const HOME_CHIPS = ["Korepetycje 1-na-1", "Egzamin ósmoklasisty", "Matura", "Ile kosztuje lekcja?"];

function helloFor(hour: number): string {
  if (hour >= 5 && hour < 10) return "Dzień dobry";
  if (hour >= 18 || hour < 5) return "Dobry wieczór";
  return "Cześć";
}

export function buildGreeting(opts: { path: string; attribution: Attribution | null; hour: number; returning: boolean }): Greeting {
  const { path, attribution, hour, returning } = opts;
  const fromPage = TOPICS.find((t) => t.paths.some((p) => path.startsWith(p)));
  const phrase = [attribution?.utm_term, attribution?.utm_campaign].filter(Boolean).join(" ").toLowerCase().slice(0, 120);
  const fromAd = phrase ? TOPICS.find((t) => t.match.test(phrase)) : undefined;
  // the ad phrase is more precise than a generic page (e.g. "korepetycje fizyka" landing on the home page)
  const topic = fromPage ?? fromAd;
  const fromAds = Boolean(attribution?.gclid || attribution?.gbraid || attribution?.wbraid || attribution?.fbclid || /cpc|paid|ads/.test(attribution?.utm_medium ?? ""));

  const hello = `${helloFor(hour)}, jestem Aleksandra 👋`;
  let text: string;
  let chips: string[];
  if (returning) {
    text = "Miło Cię znowu widzieć! Wracamy do rozmowy o zajęciach? Napisz pytanie albo zostaw numer – oddzwonimy.";
    chips = ["Mam pytanie", "Oddzwońcie do mnie"];
  } else if (topic) {
    text = topic.line;
    chips = topic.chips;
  } else if (path.startsWith("/kontakt")) {
    text = "Wolisz napisać niż dzwonić? Odpowiem od razu na pytania o zajęcia, a zespół oddzwoni i ustali pierwszą lekcję.";
    chips = ["Ile kosztuje lekcja?", "Jak wyglądają zajęcia?", "Oddzwońcie do mnie"];
  } else {
    text = "Odpowiem na pytania o korepetycje i kursy online i pomogę umówić pierwszą lekcję. Czego szukasz?";
    chips = HOME_CHIPS;
  }
  if (fromAds && !returning && !chips.includes("Oddzwońcie do mnie")) chips = [...chips.slice(0, 2), "Oddzwońcie do mnie"];

  const source = fromAds
    ? `z reklamy${attribution?.fbclid ? " Meta" : " Google"}${phrase ? ` (fraza/kampania: „${phrase}”)` : ""}`
    : attribution?.referrer && /google\./.test(attribution.referrer)
      ? "z wyszukiwarki Google"
      : "bezpośrednio lub z innej strony";
  const context = [
    `Odwiedzający jest na stronie: ${path === "/" ? "strona główna" : path}.`,
    `Wejście: ${source}.`,
    topic ? `Prawdopodobnie interesuje go: ${topic.name}.` : "",
    `Aleksandra przywitała go: „${hello} ${text}”.`,
  ]
    .filter(Boolean)
    .join(" ");

  return { hello, text, chips, context };
}

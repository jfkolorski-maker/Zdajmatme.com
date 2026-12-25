import type { Metadata } from "next";
import { GuideShell } from "@/components/poradnik/GuideShell";
import { A } from "@/components/seo/SeoArticle";
import { guideBySlug } from "@/data/poradnik";
import { pageMeta } from "@/lib/seo";

const G = guideBySlug("probna-matura-matematyka-2026-wynik");
const TASKS = "https://egzaminy.gov.pl/pliki/33237/58a79ec1f7c76dd0b4101590837e3e082fa2b7bea88a56caed5e533345fec210";
const MARKING = "https://egzaminy.gov.pl/pliki/33302/f248b5924a0779765ee69913a62fbab0fafc762f0d24ac6310e551324d64d2d0";

export const metadata: Metadata = { ...pageMeta(`/poradnik/${G.slug}`, `${G.title} | ZdajMatme`, G.description), openGraph: { ...pageMeta(`/poradnik/${G.slug}`, G.title, G.description).openGraph, type: "article" } };

/** Points per task: CKE marking rules for 18.12.2026 (MARKING). Grouping into topics is ours; the points must add up to 50. */
const TOPICS: { name: string; tasks: string; points: number }[] = [
  { name: "Funkcje (w tym kwadratowa i zadanie optymalizacyjne)", tasks: "8–11, 28, 29, 34", points: 12 },
  { name: "Liczby, potęgi, logarytmy, wyrażenia, dowód podzielności", tasks: "1–6, 25", points: 8 },
  { name: "Geometria analityczna", tasks: "18.1, 18.2, 19, 31", points: 7 },
  { name: "Równania, układy równań i nierówności", tasks: "7, 26, 27", points: 5 },
  { name: "Stereometria", tasks: "20, 21, 32", points: 5 },
  { name: "Kombinatoryka, prawdopodobieństwo i statystyka", tasks: "22–24, 33", points: 5 },
  { name: "Ciągi", tasks: "12, 13, 30", points: 4 },
  { name: "Trygonometria", tasks: "14, 16", points: 2 },
  { name: "Planimetria", tasks: "15, 17", points: 2 },
];

const FAQ = [
  { q: "Ile punktów trzeba było mieć na próbnej maturze z matematyki, żeby zdać?", a: "Próbnej matury się nie zdaje ani nie oblewa. Próg na prawdziwej maturze to 30%, czyli 15 z 50 punktów na poziomie podstawowym." },
  { q: "Czy wynik próbnej matury liczy się na studia?", a: "Nie. Do rekrutacji liczy się wynik matury z maja 2027. Próbna pokazuje tylko, nad czym pracować." },
  { q: "Kiedy jest prawdziwa matura z matematyki w 2027 roku?", a: "Poziom podstawowy 5 maja 2027 (środa) o 9:00, poziom rozszerzony 11 maja 2027 (wtorek) o 9:00." },
];

export default function ProbnaMaturaPage() {
  return (
    <GuideShell
      guide={G}
      level="mp"
      faq={FAQ}
      cta={{
        href: "/korepetycje-matematyka-matura",
        title: "Chcesz omówić swój arkusz z korepetytorem?",
        text: "Zaczynamy od bezpłatnej, 15-minutowej rozmowy o wyniku i celu. Potem lekcje online 1-na-1: 110 zł za 60 minut, rozszerzenie 125 zł.",
        label: "Korepetycje do matury",
      }}
    >
      <p>
        W arkuszu próbnym CKE z <strong>18 grudnia 2026</strong> (poziom podstawowy) można było zdobyć <strong>50 punktów</strong>, a próg 30% to{" "}
        <strong>15 punktów</strong>. Najwięcej, bo 12 punktów, dawały funkcje, a razem z geometrią analityczną było to 19 z 50 punktów. Od powrotu do
        szkoły w styczniu do matury 5 maja 2027 zostaje około 17 tygodni.
      </p>

      <h2 className="t-h3">Za co były punkty w arkuszu z 18 grudnia 2026</h2>
      <table>
        <thead>
          <tr><th scope="col">Dział</th><th scope="col">Punkty</th><th scope="col">Zadania</th></tr>
        </thead>
        <tbody>
          {TOPICS.map((t) => (
            <tr key={t.name}><td>{t.name}</td><td>{t.points}</td><td>{t.tasks}</td></tr>
          ))}
          <tr><td><strong>Razem</strong></td><td><strong>{TOPICS.reduce((s, t) => s + t.points, 0)}</strong></td><td>34 zadania</td></tr>
        </tbody>
      </table>
      <p>
        Punkty policzyliśmy z <a href={MARKING} rel="noopener">zasad oceniania CKE</a>, podział na działy jest nasz. Zadania możesz pobrać tutaj:{" "}
        <a href={TASKS} rel="noopener">arkusz z 18 grudnia 2026 (PDF)</a>. W maju proporcje mogą być inne, bo każdy arkusz jest nowy.
      </p>

      <h2 className="t-h3">Co mówi Twój wynik</h2>
      <p>To nasze wskazówki, a nie oficjalna skala CKE.</p>
      <ul>
        <li><strong>Poniżej 15 punktów (mniej niż 30%):</strong> zacznij od zadań zamkniętych. Dawały razem 25 punktów, po 1 za każde, czyli więcej niż wynosi próg.</li>
        <li><strong>15–25 punktów (30–50%):</strong> próg jest, ale bez zapasu. Wybierz dwa działy z największą stratą i przerób je do końca.</li>
        <li><strong>26–37 punktów (52–74%):</strong> podstawy działają. Punkty czekają zwykle w zadaniach otwartych, w których trzeba zapisać całe rozwiązanie.</li>
        <li><strong>38 punktów i więcej (od 76%):</strong> pracuj na pełnych arkuszach na czas i szukaj powtarzających się błędów w obliczeniach.</li>
      </ul>

      <h2 className="t-h3">Jak przeanalizować arkusz w 30 minut</h2>
      <ol>
        <li>Przy każdym zadaniu bez kompletu punktów wpisz dział z tabeli powyżej.</li>
        <li>Dopisz powód: „nie umiem”, „umiem, ale się pomyliłem” albo „zabrakło czasu”.</li>
        <li>Zsumuj stracone punkty w działach. Zacznij od tego, w którym suma przy „nie umiem” jest największa.</li>
        <li>Błędy z nieuwagi zbieraj na osobnej liście. Przed każdym kolejnym arkuszem przeczytaj ją jeszcze raz.</li>
      </ol>

      <h2 className="t-h3">Plan na 17 tygodni</h2>
      <table>
        <thead>
          <tr><th scope="col">Kiedy</th><th scope="col">Co robić</th></tr>
        </thead>
        <tbody>
          <tr><td>Styczeń</td><td>Analiza arkusza, równania i nierówności, funkcja liniowa</td></tr>
          <tr><td>Luty</td><td>Funkcja kwadratowa, odczytywanie z wykresu, geometria analityczna</td></tr>
          <tr><td>Marzec</td><td>Ciągi, trygonometria, planimetria i stereometria</td></tr>
          <tr><td>Kwiecień</td><td>Prawdopodobieństwo i statystyka, co tydzień jeden pełny arkusz na 180 minut</td></tr>
          <tr><td>1–4 maja</td><td>Lekka powtórka i sen</td></tr>
        </tbody>
      </table>
      <p>
        Pełne terminy i zasady są w poradniku <A href="/poradnik/matura-2027-matematyka">Matura 2027 z matematyki</A>. Jeśli braków jest dużo, zobacz{" "}
        <A href="/zaleglosci-z-matematyki">jak nadrabiamy zaległości</A>.
      </p>
    </GuideShell>
  );
}

import type { Metadata } from "next";
import { GuideShell } from "@/components/poradnik/GuideShell";
import { A } from "@/components/seo/SeoArticle";
import { guideBySlug } from "@/data/poradnik";
import { pageMeta } from "@/lib/seo";

const G = guideBySlug("matura-2027-matematyka");
const CKE = "https://bip.cke.gov.pl/attachments/download/10422";

export const metadata: Metadata = { ...pageMeta(`/poradnik/${G.slug}`, `${G.title} | ZdajMatme`, G.description), openGraph: { ...pageMeta(`/poradnik/${G.slug}`, G.title, G.description).openGraph, type: "article" } };

/** Facts checked 16.12.2026 against the CKE schedule for 2027 (bip.cke.gov.pl) and the CKE description of the 2023 formula. */
export default function Matura2027Page() {
  return (
    <GuideShell
      guide={G}
      level="mp"
      cta={{
        href: "/korepetycje-matematyka-matura",
        title: "Potrzebujesz pomocy przed maturą?",
        text: "Korepetycje z matematyki do matury online 1-na-1: poziom podstawowy 110 zł, rozszerzony 125 zł za 60 minut.",
        label: "Korepetycje do matury",
      }}
    >
      <p>
        Matura z matematyki na poziomie podstawowym jest obowiązkowa dla każdego maturzysty. W 2027 roku odbędzie się w{" "}
        <strong>środę 5 maja o 9:00</strong>, a poziom rozszerzony we <strong>wtorek 11 maja o 9:00</strong>. Poniżej zebraliśmy
        najważniejsze terminy, zasady i prosty plan nauki na ostatnie miesiące.
      </p>

      <h2 className="t-h3">Terminy matury 2027 z matematyki</h2>
      <table>
        <thead>
          <tr><th scope="col">Co</th><th scope="col">Kiedy</th></tr>
        </thead>
        <tbody>
          <tr><td>Matematyka – poziom podstawowy</td><td>5 maja 2027 (środa), 9:00</td></tr>
          <tr><td>Matematyka – poziom rozszerzony</td><td>11 maja 2027 (wtorek), 9:00</td></tr>
          <tr><td>Wyniki matury</td><td>9 lipca 2027</td></tr>
          <tr><td>Matura poprawkowa (część pisemna)</td><td>23 sierpnia 2027 (poniedziałek), 9:00</td></tr>
          <tr><td>Wyniki poprawki</td><td>10 września 2027</td></tr>
        </tbody>
      </table>
      <p>
        Źródło: <a href={CKE} rel="noopener">harmonogram egzaminów w 2027 r., Centralna Komisja Egzaminacyjna</a>. Sesja maturalna
        zaczyna się 4 maja egzaminem z języka polskiego.
      </p>

      <h2 className="t-h3">Ile trwa matura z matematyki i co można mieć</h2>
      <p>
        Egzamin na każdym poziomie trwa <strong>180 minut</strong>. Na salę można wnieść linijkę, cyrkiel i kalkulator prosty. Każdy zdający
        dostaje broszurę CKE „Wybrane wzory matematyczne” – warto ćwiczyć z nią przez cały rok, żeby na egzaminie szybko w niej szukać.
      </p>

      <h2 className="t-h3">Ile trzeba mieć, żeby zdać</h2>
      <p>
        Żeby zdać maturę z matematyki, trzeba zdobyć co najmniej <strong>30% punktów</strong> na poziomie podstawowym. Wynik z poziomu
        rozszerzonego liczy się głównie przy rekrutacji na studia – kierunki ścisłe, ekonomiczne i techniczne często go wymagają, więc
        sprawdź zasady wybranych uczelni.
      </p>

      <h2 className="t-h3">Plan nauki: styczeń–maj 2027</h2>
      <ol>
        <li><strong>Styczeń:</strong> przeanalizuj wynik próbnej matury z grudnia. Wypisz działy, w których uciekło najwięcej punktów – pomoże <A href="/poradnik/probna-matura-matematyka-2026-wynik">podział punktów w arkuszu z 18 grudnia</A>.</li>
        <li><strong>Luty–marzec:</strong> po kolei uzupełniaj braki – funkcje (w tym kwadratowa), ciągi, geometria, prawdopodobieństwo i statystyka. Jeden dział na 1–2 tygodnie.</li>
        <li><strong>Kwiecień:</strong> rozwiązuj pełne arkusze CKE z poprzednich lat na czas, 180 minut bez przerwy. Po każdym arkuszu omów błędy.</li>
        <li><strong>Maj:</strong> powtórka zadań, w których najczęściej się mylisz, i spokojny sen przed egzaminem.</li>
      </ol>
      <p>
        Najczęstszy błąd to rozwiązywanie samych łatwych zadań, bo dają poczucie postępu. Więcej daje praca nad tym, czego jeszcze nie umiesz –
        najlepiej z kimś, kto pokaże, gdzie dokładnie pojawia się błąd.
      </p>

      <h2 className="t-h3">Korepetycje czy kurs?</h2>
      <p>
        Jeśli braki są duże albo dotyczą konkretnych działów, najszybciej pomogą lekcje 1-na-1 – zobacz{" "}
        <A href="/korepetycje-matematyka-matura">korepetycje z matematyki do matury</A>. Jeśli wolisz uczyć się w grupie i przerobić cały materiał
        po kolei, sprawdź <A href="/kurs-maturalny">kurs maturalny</A>. Ceny obu form są w <A href="/cennik">cenniku</A>.
      </p>
    </GuideShell>
  );
}

import type { Metadata } from "next";
import { GuideShell } from "@/components/poradnik/GuideShell";
import { A } from "@/components/seo/SeoArticle";
import { guideBySlug } from "@/data/poradnik";
import { pageMeta } from "@/lib/seo";

const G = guideBySlug("egzamin-osmoklasisty-2027-matematyka");
const CKE = "https://bip.cke.gov.pl/attachments/download/10422";

export const metadata: Metadata = { ...pageMeta(`/poradnik/${G.slug}`, `${G.title} | ZdajMatme.com`, G.description), openGraph: { ...pageMeta(`/poradnik/${G.slug}`, G.title, G.description).openGraph, type: "article" } };

/** Facts checked 16.12.2026 against the CKE schedule for 2027 (bip.cke.gov.pl). */
export default function E82027Page() {
  return (
    <GuideShell
      guide={G}
      preset={{ offer: "indiv", stage: "e8prep" }}
      cta={{
        href: "/korepetycje-matematyka-egzamin-osmoklasisty",
        title: "Chcesz, żeby dziecko poszło na egzamin spokojniejsze?",
        text: "Korepetycje z matematyki dla ósmoklasisty online 1-na-1: 110 zł za 60 minut, podsumowania postępów dla rodzica.",
        label: "Korepetycje do egzaminu ósmoklasisty",
      }}
    >
      <p>
        Egzamin ósmoklasisty z matematyki w 2027 roku odbędzie się we <strong>wtorek 11 maja o 9:00</strong>. Dzień wcześniej uczniowie piszą
        język polski, dzień później język obcy. Poniżej terminy, zasady i plan przygotowań dla rodzica i ucznia.
      </p>

      <h2 className="t-h3">Terminy egzaminu ósmoklasisty 2027</h2>
      <table>
        <thead>
          <tr><th scope="col">Co</th><th scope="col">Kiedy</th></tr>
        </thead>
        <tbody>
          <tr><td>Język polski</td><td>10 maja 2027 (poniedziałek), 9:00</td></tr>
          <tr><td>Matematyka</td><td>11 maja 2027 (wtorek), 9:00</td></tr>
          <tr><td>Język obcy nowożytny</td><td>12 maja 2027 (środa), 9:00</td></tr>
          <tr><td>Matematyka – termin dodatkowy</td><td>10 czerwca 2027 (czwartek), 9:00</td></tr>
          <tr><td>Wyniki</td><td>6 lipca 2027</td></tr>
        </tbody>
      </table>
      <p>
        Źródło: <a href={CKE} rel="noopener">harmonogram egzaminów w 2027 r., Centralna Komisja Egzaminacyjna</a>. Termin dodatkowy jest dla
        uczniów, którzy z ważnych powodów nie mogli przystąpić do egzaminu w maju.
      </p>

      <h2 className="t-h3">Ile trwa egzamin i czy można go nie zdać</h2>
      <p>
        Egzamin z matematyki trwa <strong>125 minut</strong> (uczniowie z dostosowaniami mogą mieć więcej czasu). Egzaminu ósmoklasisty
        nie da się „oblać” – nie ma progu zaliczenia. Wynik ma jednak duże znaczenie przy rekrutacji do szkoły średniej, bo przelicza się go
        na punkty razem z ocenami ze świadectwa.
      </p>

      <h2 className="t-h3">Co sprawia ósmoklasistom najwięcej kłopotu</h2>
      <ul>
        <li>zadania tekstowe – przełożenie treści na działania lub równanie,</li>
        <li>procenty i ułamki, które „miały być w młodszych klasach”,</li>
        <li>geometria: pola, obwody, kąty i bryły,</li>
        <li>zadania otwarte, w których trzeba zapisać pełne rozwiązanie, a nie tylko wynik.</li>
      </ul>

      <h2 className="t-h3">Plan przygotowań: styczeń–maj 2027</h2>
      <ol>
        <li><strong>Styczeń:</strong> omówcie wynik próbnego egzaminu z grudnia i wypiszcie działy do poprawy.</li>
        <li><strong>Luty–marzec:</strong> regularnie, 2–3 razy w tygodniu po 30–45 minut, uzupełniajcie zaległości z klas 4–7. Krótko i często działa lepiej niż raz w tygodniu długo.</li>
        <li><strong>Kwiecień:</strong> pełne arkusze CKE z poprzednich lat na czas, z omówieniem błędów.</li>
        <li><strong>Maj:</strong> lekka powtórka i odpoczynek. Ostatnie dni przed egzaminem to nie czas na nowy materiał.</li>
      </ol>

      <h2 className="t-h3">Jak może pomóc rodzic</h2>
      <p>
        Najwięcej daje stały rytm nauki i spokój. Jeśli wspólna nauka kończy się nerwami, lepiej oddać matematykę komuś z zewnątrz, a samemu
        pilnować tylko regularności. Zobacz <A href="/korepetycje-matematyka-egzamin-osmoklasisty">korepetycje do egzaminu ósmoklasisty</A> albo{" "}
        <A href="/kurs-osmoklasisty">kurs w małej grupie</A>. Ceny są w <A href="/cennik">cenniku</A>.
      </p>
    </GuideShell>
  );
}

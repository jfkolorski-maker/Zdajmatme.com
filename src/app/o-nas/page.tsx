import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { Founder, Hero, LeadSection, LessonProof, Opinions, Rules } from "@/components/sections/Sections";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { BRAND, LEGAL, PRICES } from "@/config/brand";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/o-nas", "O nas – ZdajMatme.com, korepetycje z matematyki online", "Poznaj ZdajMatme: korepetycje z matematyki online 1:1 założone przez Oliwię Siedlec. Nauka, która zaczyna się od ucznia.");

/** Text from zdajmatme.com/o-nas (owner's own words), without "real results" claims that need data. */
const MISSION = [
  { icon: "shield", title: "Przełamujemy strach", text: "Matematyka jest logiczna i zrozumiała. Strach zastępujemy ciekawością." },
  { icon: "heart", title: "Wzmacniamy wiarę w siebie", text: "Każde samodzielnie rozwiązane zadanie to krok do dużej zmiany." },
  { icon: "chat", title: "Nauka z empatią", text: "Bez stresu i presji. Nie ma głupich pytań, a każdy błąd czegoś uczy." },
];

/** The offer in plain facts – for a parent in a hurry and for AI assistants quoting us. Only confirmed data (docs/2027/VERIFIED_BUSINESS_DATA.md). */
const AT_A_GLANCE: [string, string][] = [
  ["Czym się zajmujemy", "Korepetycje z matematyki online, 1 uczeń i 1 korepetytor"],
  ["Dla kogo", "Klasy 4–8, egzamin ósmoklasisty, liceum, technikum, matura podstawowa i rozszerzona"],
  ["Gdzie", "Cała Polska, na Microsoft Teams ze wspólną tablicą. Nie prowadzimy zajęć stacjonarnych"],
  ["Cena", `${PRICES.basic} zł za ${PRICES.minutes} minut, poziom rozszerzony ${PRICES.extended} zł`],
  ["Pakiet 10 lekcji", `${PRICES.pack10.basic} zł, poziom rozszerzony ${PRICES.pack10.extended} zł`],
  ["Jak zacząć", "Od bezpłatnej, 15-minutowej rozmowy z korepetytorem"],
  ["Płatność", "Za lekcje indywidualne po każdym miesiącu nauki"],
  ["Zmiana korepetytora", "Bezpłatna"],
  ["Przełożenie lekcji", "Bezpłatne, jeśli dasz znać najpóźniej 24 godziny wcześniej"],
  ["Kto prowadzi", `${BRAND.owner.name}, założycielka. Firma: ${LEGAL.shortName}, Warszawa`],
  ["Telefon", `${BRAND.phone}, odbieramy ${BRAND.hours}`],
];

export default function ONasPage() {
  return (
    <PageShell ld={[breadcrumbLd("/o-nas", "O nas")]}>
      <Breadcrumbs items={[{ name: "O nas" }]} />
      <Hero
        kicker="O nas"
        h1={["Nauka, która ", "zaczyna się od ucznia", ""]}
        lead="Każdy uczeń ma inne potrzeby, cele i tempo nauki. Pomagamy znaleźć sposób, który naprawdę działa."
        placement="onas"
      />
      <section className="sec sec--paper" aria-labelledby="story-title">
        <div className="shell">
          <div className="prose" style={{ marginInline: "auto" }}>
            <h2 className="h2" id="story-title" style={{ marginTop: 0 }}>
              Nasze podejście
            </h2>
            <p>
              Tworzymy miejsce, w którym matematyka przestaje być tylko kolejnym szkolnym obowiązkiem. Każdy uczeń dostaje indywidualne podejście, rozumie materiał i przede wszystkim wierzy, że naprawdę da
              radę.
            </p>
            <p>Nie chodzi tylko o lepsze oceny. Chcemy, żeby uczeń wychodził z zajęć z poczuciem, że wie więcej, rozumie więcej i potrafi więcej, niż mu się wydawało.</p>
            <blockquote className="box">
              <p>
                „Zawsze zależało mi na tym, żeby matematyka była dla ucznia czymś więcej niż przedmiotem do zaliczenia. Bardzo często problem nie tkwi w braku zdolności, ale w tym, że materiał
                przedstawiono w sposób, który do kogoś po prostu nie trafia.”
              </p>
              <p style={{ marginTop: 10, fontWeight: 700 }}>{BRAND.owner.name}, {BRAND.owner.role}</p>
            </blockquote>
          </div>
        </div>
      </section>
      <section className="sec sec--sand" aria-labelledby="mission-title">
        <div className="shell">
          <SectionHead kicker="Nasza misja" title={<span id="mission-title">Budujemy pewność siebie przez liczby</span>} lead="Nie „odbębniamy” materiału. Chcemy realnej zmiany w podejściu ucznia do matematyki." />
          <ul role="list" className="grid-3">
            {MISSION.map((m) => (
              <li key={m.title} className="card rv">
                <span className="ico"><Icon name={m.icon} /></span>
                <h3 className="h3">{m.title}</h3>
                <p className="muted">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec sec--paper" aria-labelledby="glance-title">
        <div className="shell">
          <div className="prose" style={{ marginInline: "auto" }}>
            <h2 className="h2" id="glance-title" style={{ marginTop: 0 }}>
              ZdajMatme w skrócie
            </h2>
            <table>
              <tbody>
                {AT_A_GLANCE.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Founder tone="cream" />
      <LessonProof />
      <Opinions tone="sand" />
      <Rules tone="cream" />
      <LeadSection placement="onas" />
    </PageShell>
  );
}

import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { Founder, Hero, LeadSection, LessonProof, Opinions, Rules } from "@/components/sections/Sections";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { BRAND } from "@/config/brand";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/o-nas", "O nas – ZdajMatme.com, korepetycje z matematyki online", "Poznaj ZdajMatme: korepetycje z matematyki online 1:1 założone przez Oliwię Siedlec. Nauka, która zaczyna się od ucznia.");

/** Text from zdajmatme.com/o-nas (owner's own words), without "real results" claims that need data. */
const MISSION = [
  { icon: "shield", title: "Przełamujemy strach", text: "Matematyka jest logiczna i zrozumiała. Strach zastępujemy ciekawością." },
  { icon: "heart", title: "Wzmacniamy wiarę w siebie", text: "Każde samodzielnie rozwiązane zadanie to krok do dużej zmiany." },
  { icon: "chat", title: "Nauka z empatią", text: "Bez stresu i presji. Nie ma głupich pytań, a każdy błąd czegoś uczy." },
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
      <Founder tone="cream" />
      <LessonProof />
      <Opinions tone="sand" />
      <Rules tone="cream" />
      <LeadSection placement="onas" />
    </PageShell>
  );
}

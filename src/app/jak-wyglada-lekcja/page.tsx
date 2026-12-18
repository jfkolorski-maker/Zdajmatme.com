import { mergeFaq } from "@/data/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { FaqSection, Hero, LeadSection, LessonProof, Opinions, Rules, StartSteps } from "@/components/sections/Sections";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { FAQ_ONLINE } from "@/data/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

const PATH = "/jak-wyglada-lekcja";
export const metadata = pageMeta(
  PATH,
  "Jak wygląda lekcja matematyki online 1:1 | ZdajMatme",
  "Zobacz prawdziwą tablicę z lekcji: Microsoft Teams, wspólna tablica, 60 minut 1:1. Co jest potrzebne, jak przebiega lekcja i co dostaje rodzic.",
);

const NEEDS = [
  { icon: "board", title: "Komputer lub tablet", text: "Z mikrofonem. Kamera pomaga, ale nie jest konieczna." },
  { icon: "chat", title: "Microsoft Teams", text: "Link do lekcji przychodzi wcześniej. Konto nie jest potrzebne, wystarczy przeglądarka." },
  { icon: "book", title: "Zeszyt i to, co zadano w szkole", text: "Sprawdzian, zadanie domowe albo dział, z którym jest kłopot." },
];

const PARENT = [
  { icon: "heart", title: "Spokojne tempo", text: "Uczeń może pytać, ile potrzebuje. Nikt w klasie nie patrzy." },
  { icon: "trend", title: "Informacje dla rodzica", text: "Co przerobiliśmy i nad czym uczeń pracuje teraz." },
  { icon: "swap", title: "Zmiana korepetytora gratis", text: "Jeśli współpraca nie zagra, dobieramy kogoś innego bez opłat." },
];

const FAQ = [
  FAQ_ONLINE,
  { q: "Czy muszę instalować Microsoft Teams?", a: "Nie musisz. Do lekcji można dołączyć z przeglądarki na komputerze. Na tablecie lub telefonie potrzebna jest bezpłatna aplikacja Teams." },
  { q: "Czy rodzic może być obecny na lekcji?", a: "Tak, szczególnie na pierwszej lekcji. Później zwykle lepiej, gdy uczeń pracuje sam, a rodzic dostaje informacje o postępach." },
];

export default function LessonPage() {
  return (
    <PageShell ld={[breadcrumbLd(PATH, "Jak wygląda lekcja"), faqLd(mergeFaq(FAQ))]}>
      <Breadcrumbs items={[{ name: "Jak wygląda lekcja" }]} />
      <Hero
        kicker="Lekcja online 1:1 · 60 minut"
        h1={["Jak wygląda ", "lekcja matematyki online", ""]}
        lead="Uczeń i korepetytor łączą się przez Microsoft Teams i piszą na jednej tablicy. Poniżej pokazujemy prawdziwe fragmenty naszych zajęć."
        photo="desk"
        placement="lekcja"
      />
      <LessonProof more={false} />
      <section className="sec sec--paper" aria-labelledby="needs-title">
        <div className="shell">
          <SectionHead kicker="Przygotowanie" title={<span id="needs-title">Co jest potrzebne do lekcji</span>} />
          <ul role="list" className="grid-3">
            {NEEDS.map((n) => (
              <li key={n.title} className="card rv">
                <span className="ico"><Icon name={n.icon} /></span>
                <h3 className="h3">{n.title}</h3>
                <p className="muted">{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec sec--sand" aria-labelledby="parent-title">
        <div className="shell">
          <SectionHead kicker="Dla rodzica" title={<span id="parent-title">Co zyskuje rodzic</span>} />
          <ul role="list" className="grid-3">
            {PARENT.map((n) => (
              <li key={n.title} className="card rv">
                <span className="ico"><Icon name={n.icon} /></span>
                <h3 className="h3">{n.title}</h3>
                <p className="muted">{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <StartSteps />
      <Opinions tone="sand" />
      <Rules tone="cream" />
      <FaqSection extra={FAQ} tone="paper" />
      <LeadSection placement="lekcja" />
    </PageShell>
  );
}

import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { LeadSection, StartSteps } from "@/components/sections/Sections";
import { Icon } from "@/components/ui/Icon";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { BRAND, LEGAL } from "@/config/brand";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kontakt", "Kontakt – umów bezpłatną rozmowę | ZdajMatme.com", `Zadzwoń (${BRAND.phone}), napisz e-mail lub zostaw numer: oddzwonimy i porozmawiamy o pierwszej lekcji matematyki online.`);

export default function KontaktPage() {
  return (
    <PageShell ld={[breadcrumbLd("/kontakt", "Kontakt")]}>
      <Breadcrumbs items={[{ name: "Kontakt" }]} />
      <section className="sec sec--paper" aria-labelledby="h1" style={{ paddingTop: 24 }}>
        <div className="shell" style={{ display: "grid", gap: 22 }}>
          <span className="kicker">Kontakt</span>
          <h1 className="h1" id="h1">
            Porozmawiajmy <span className="mark">o uczniu</span>
          </h1>
          <p className="lead">Zadzwoń, napisz albo zostaw numer w formularzu poniżej. Pierwsza rozmowa trwa około 15 minut i jest bezpłatna.</p>
          <ul role="list" className="grid-3">
            <li className="card">
              <span className="ico"><Icon name="phone" /></span>
              <h2 className="h3">Telefon</h2>
              <p><PhoneLink placement="kontakt_card" className="link" /></p>
              <p className="muted">Odbieramy {BRAND.hours}</p>
            </li>
            <li className="card">
              <span className="ico"><Icon name="mail" /></span>
              <h2 className="h3">E-mail</h2>
              <p><a className="link" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>
            </li>
            <li className="card">
              <span className="ico"><Icon name="home" /></span>
              <h2 className="h3">Firma</h2>
              <p>{LEGAL.shortName}</p>
              <p className="muted">{LEGAL.address}. Adres rejestrowy, zajęcia odbywają się tylko online.</p>
            </li>
          </ul>
        </div>
      </section>
      <StartSteps />
      <LeadSection placement="kontakt" title="Wolisz, żebyśmy oddzwonili?" />
    </PageShell>
  );
}

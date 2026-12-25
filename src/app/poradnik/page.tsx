import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { ExamDates, LeadSection } from "@/components/sections/Sections";
import { GUIDES } from "@/data/poradnik";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/poradnik",
  "Poradnik – matura, egzamin ósmoklasisty i korepetycje | ZdajMatme",
  "Terminy, zasady i plany nauki do matury i egzaminu ósmoklasisty z matematyki oraz ceny korepetycji. Porady dla uczniów i rodziców.",
);

export default function PoradnikPage() {
  return (
    <PageShell ld={[breadcrumbLd("/poradnik", "Poradnik")]}>
      <Breadcrumbs items={[{ name: "Poradnik" }]} />
      <section className="sec sec--cream" style={{ paddingTop: 24 }}>
        <div className="shell" style={{ display: "grid", gap: 18, maxWidth: 860 }}>
          <span className="kicker">Poradnik 2027</span>
          <h1 className="h1">
            Matematyka <span className="mark">przed egzaminem</span>
          </h1>
          <p className="lead">Terminy, zasady i plany nauki do matury i egzaminu ósmoklasisty z matematyki oraz ceny korepetycji.</p>
          <ul role="list" style={{ display: "grid", gap: 14, marginTop: 8 }}>
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/poradnik/${g.slug}`} className="card guide-card">
                  <span className="kicker">{g.kicker}</span>
                  <b className="h3">{g.title}</b>
                  <span className="muted">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ExamDates />
      <LeadSection placement="poradnik" />
    </PageShell>
  );
}

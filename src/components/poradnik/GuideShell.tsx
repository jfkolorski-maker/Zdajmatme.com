import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { LeadSection } from "@/components/sections/Sections";
import { BRAND } from "@/config/brand";
import type { Guide } from "@/data/poradnik";
import type { LevelId } from "@/data/site";
import { ORG_REF, faqLd } from "@/lib/seo";

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });

/** One guide: title, dates, text, a box leading to the matching offer page, then the call-back form. */
export function GuideShell({ guide, cta, level, faq, children }: { guide: Guide; cta: { href: string; title: string; text: string; label: string }; level?: LevelId; faq?: { q: string; a: string }[]; children: ReactNode }) {
  const url = `${BRAND.url}/poradnik/${guide.slug}`;
  const ld = [
    {
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      datePublished: guide.published,
      dateModified: guide.updated ?? guide.published,
      inLanguage: "pl-PL",
      mainEntityOfPage: url,
      image: `${BRAND.url}/opengraph-image.jpg`,
      author: ORG_REF,
      publisher: ORG_REF,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: `${BRAND.url}/` },
        { "@type": "ListItem", position: 2, name: "Poradnik", item: `${BRAND.url}/poradnik` },
        { "@type": "ListItem", position: 3, name: guide.kicker, item: url },
      ],
    },
    ...(faq ? [faqLd(faq)] : []),
  ];
  return (
    <PageShell ld={ld}>
      <Breadcrumbs items={[{ href: "/poradnik", name: "Poradnik" }, { name: guide.kicker }]} />
      <section className="sec sec--paper" style={{ paddingTop: 24 }}>
        <div className="shell">
          <article className="prose" style={{ marginInline: "auto" }}>
            <span className="kicker">{guide.kicker}</span>
            <h1 className="h1" style={{ marginTop: 10 }}>{guide.title}</h1>
            <p className="muted" style={{ fontSize: "0.92rem" }}>
              {BRAND.name} · opublikowano <time dateTime={guide.published}>{fmt(guide.published)}</time>
              {guide.updated ? (
                <>
                  {" "}· zaktualizowano <time dateTime={guide.updated}>{fmt(guide.updated)}</time>
                </>
              ) : null}
            </p>
            {children}
            {faq ? (
              <>
                <h2 className="t-h3">Pytania i odpowiedzi</h2>
                {faq.map((f) => (
                  <div key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </>
            ) : null}
            <aside className="box box--green" style={{ marginTop: 40 }}>
              <p style={{ fontSize: "1.2rem", fontWeight: 750, color: "#fff" }}>{cta.title}</p>
              <p style={{ marginTop: 8 }}>{cta.text}</p>
              <p style={{ marginTop: 16 }}>
                <Link href={cta.href} className="btn btn--light">
                  {cta.label}
                </Link>
              </p>
            </aside>
          </article>
        </div>
      </section>
      <LeadSection level={level} placement={`guide_${guide.slug}`} />
    </PageShell>
  );
}

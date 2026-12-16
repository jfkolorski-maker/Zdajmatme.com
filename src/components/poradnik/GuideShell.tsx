import Link from "next/link";
import type { ReactNode } from "react";
import { Tracking } from "@/components/ads/Tracking";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCall } from "@/components/layout/StickyCall";
import { Providers } from "@/components/Providers";
import { FinalCta } from "@/components/sections/FinalCta";
import { BRAND } from "@/config/brand";
import type { Guide } from "@/data/poradnik";
import type { QuizAnswers } from "@/data/quiz";
import { jsonLdScript } from "@/lib/seo";

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });

/** One guide: title, date, text, a box leading to the matching offer page, the call-back block. Server-rendered text. */
export function GuideShell({ guide, cta, preset, children }: { guide: Guide; cta: { href: string; title: string; text: string; label: string }; preset?: QuizAnswers; children: ReactNode }) {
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
      author: { "@type": "Organization", name: BRAND.name, url: BRAND.url },
      publisher: { "@type": "Organization", name: BRAND.name, url: BRAND.url },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: `${BRAND.url}/` },
        { "@type": "ListItem", position: 2, name: "Poradnik", item: `${BRAND.url}/poradnik` },
        { "@type": "ListItem", position: 3, name: guide.kicker, item: url },
      ],
    },
  ];
  return (
    <Providers>
      <Tracking />
      <Header />
      <main className="bg-night text-white">
        <div className="shell pb-12 pt-[100px] md:pt-[150px]">
          <article className="seo-prose mx-auto max-w-3xl">
            <nav aria-label="Ścieżka" className="text-[0.85rem] text-white/55">
              <Link href="/" className="hover:text-white">Strona główna</Link> › <Link href="/poradnik" className="hover:text-white">Poradnik</Link>
            </nav>
            <p className="!mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.3em] !text-accent">{guide.kicker}</p>
            <h1 className="t-h2 !mt-3">{guide.title}</h1>
            <p className="!text-[0.9rem] !text-white/55">
              {BRAND.name} · opublikowano <time dateTime={guide.published}>{fmt(guide.published)}</time>
              {guide.updated ? <> · zaktualizowano <time dateTime={guide.updated}>{fmt(guide.updated)}</time></> : null}
            </p>
            {children}
            <aside className="!mt-10 rounded-[22px] border-2 border-accent bg-surface p-6">
              <p className="!text-[1.2rem] font-bold !text-white">{cta.title}</p>
              <p className="!mt-2">{cta.text}</p>
              <Link href={cta.href} className="btn btn-primary !mt-4 max-w-full !whitespace-normal text-center !no-underline">{cta.label}</Link>
            </aside>
          </article>
        </div>
        <FinalCta preset={preset} />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ld) }} />
    </Providers>
  );
}

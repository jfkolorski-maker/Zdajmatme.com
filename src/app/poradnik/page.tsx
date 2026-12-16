import type { Metadata } from "next";
import Link from "next/link";
import { Tracking } from "@/components/ads/Tracking";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCall } from "@/components/layout/StickyCall";
import { Providers } from "@/components/Providers";
import { FinalCta } from "@/components/sections/FinalCta";
import { GUIDES } from "@/data/poradnik";
import { breadcrumbLd, jsonLdScript, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/poradnik",
  "Poradnik – matura i egzamin ósmoklasisty z matematyki | ZdajMatme.com",
  "Terminy, zasady i plany nauki do matury i egzaminu ósmoklasisty z matematyki. Praktyczne porady dla uczniów i rodziców.",
);

export default function PoradnikPage() {
  return (
    <Providers>
      <Tracking />
      <Header />
      <main className="bg-night text-white">
        <section className="shell pb-14 pt-[100px] md:pt-[150px]">
          <div className="mx-auto max-w-3xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">Poradnik</p>
            <h1 className="t-h2 mt-3">Matematyka przed egzaminem – poradnik</h1>
            <p className="t-lead mt-4 text-white/80">Terminy, zasady i plany nauki do matury i egzaminu ósmoklasisty z matematyki.</p>
            <ul className="mt-8 grid gap-3">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/poradnik/${g.slug}`} className="block rounded-[22px] border border-white/10 bg-surface p-5 transition-colors hover:border-accent">
                    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent">{g.kicker}</span>
                    <span className="mt-1 block text-[1.15rem] font-bold leading-snug">{g.title}</span>
                    <span className="mt-2 block text-white/70">{g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumbLd("/poradnik", "Poradnik")]) }} />
    </Providers>
  );
}

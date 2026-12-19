import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { FaqSection, Facts, Hero, LeadSection, LessonProof, Opinions, Pricing, QuickCallback, StartSteps } from "@/components/sections/Sections";
import { SeeAlso, SeoArticle } from "@/components/seo/SeoArticle";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import type { ExamId } from "@/config/brand";
import { mergeFaq, type LevelId } from "@/data/site";
import { breadcrumbLd, faqLd } from "@/lib/seo";

type HelpItem = { art?: string; icon?: string; title: string; text: string };
/** 2026 illustration keys → line icons (no AI illustrations in 2027). */
const ART_ICON: Record<string, string> = { indiv: "user", "kor-homework": "board", grades: "trend", regular: "calendar", math: "book", exam: "target", science: "book", sp48: "book", lobasic: "cap", prep: "target" };

/**
 * SEO page (price, online, city…): hero → facts → what's included → real lesson → how it starts → prices → long text → reviews → FAQ → form.
 * Keeps the props of the 2026 OfferPage, so the checked article text moved over unchanged.
 */
export function OfferPage({
  path,
  crumb,
  hero,
  help,
  article,
  faq,
  service,
  level,
  exam,
  pricing = true,
}: {
  path: string;
  crumb: string;
  hero: { slug: string; kicker: string; title: string; accent: string; lead: string; image?: string; points?: string[] };
  help: { kicker: string; title: string; lead?: string; items: HelpItem[]; accent?: string[]; slug?: string };
  article: { title: string; body: ReactNode };
  faq: { q: string; a: string }[];
  service: object;
  level?: LevelId;
  exam?: ExamId;
  pricing?: boolean;
  preset?: unknown;
}) {
  return (
    <PageShell ld={[breadcrumbLd(path, crumb), service, faqLd(mergeFaq(faq))]}>
      <Breadcrumbs items={[{ name: crumb }]} />
      <Hero kicker={hero.kicker} h1={[`${hero.title} `, hero.accent, ""]} lead={hero.lead} exam={exam} placement={hero.slug} />
      <Facts />
      {/* 19.12.2026: short callback form and opinions right under the first screen (Ads traffic: /korepetycje-online, /cennik). */}
      <QuickCallback level={level} placement={hero.slug} />
      <Opinions tone="sand" />
      <section className="sec sec--cream" aria-labelledby="help-title">
        <div className="shell">
          <SectionHead kicker={help.kicker} title={<span id="help-title">{help.title}</span>} lead={help.lead} />
          <ul role="list" className="grid-4">
            {help.items.map((i) => (
              <li key={i.title} className="card rv">
                <span className="ico">
                  <Icon name={i.icon ?? ART_ICON[i.art ?? ""] ?? "checkCircle"} />
                </span>
                <h3 className="h3">{i.title}</h3>
                <p className="muted">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <LessonProof first={level === "mr" ? "mr" : level === "e8" || level === "sp" ? "e8" : "lo"} />
      <StartSteps tone={pricing ? "cream" : "sand"} />
      {pricing ? <Pricing exam={exam} placement={`${hero.slug}_pricing`} tone="sand" /> : null}
      <SeoArticle id="art-title" title={article.title} tone="cream">
        {article.body}
      </SeoArticle>
      <FaqSection extra={faq} tone="sand" />
      <SeeAlso current={path} tone="cream" />
      <LeadSection level={level} placement={hero.slug} id="zapis-dol" />
    </PageShell>
  );
}

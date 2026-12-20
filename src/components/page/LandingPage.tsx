import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { Approach, FaqSection, Facts, Founder, Hero, LeadSection, LessonProof, Opinions, Pricing, Problems, QuickCallback } from "@/components/sections/Sections";
import { LANDINGS } from "@/data/landings";
import { mergeFaq } from "@/data/site";
import { breadcrumbLd, faqLd, pageMeta, tutoringServiceLd } from "@/lib/seo";

export type LandingId = keyof typeof LANDINGS;

export const landingMeta = (id: LandingId): Metadata => {
  const l = LANDINGS[id];
  return pageMeta(l.path, l.metaTitle, l.metaDescription);
};

/**
 * One template for every search-intent landing page (one ad group = one page).
 * Order (19.12.2026, Ads traffic): what is it + price → short callback form → what others say → is it for us →
 * how does a lesson look → how much → who is behind it → FAQ → form.
 */
export function LandingPage({ id }: { id: LandingId }) {
  const l = LANDINGS[id];
  const board = l.level === "e8" || l.level === "sp" ? "e8" : l.level === "mr" ? "mr" : "lo";
  const ld = [breadcrumbLd(l.path, l.crumb), tutoringServiceLd(l.serviceName), faqLd(mergeFaq(l.faq))];
  return (
    <PageShell ld={ld}>
      <Breadcrumbs items={[{ name: l.crumb }]} />
      <Hero kicker={l.kicker} h1={l.h1} lead={l.lead} priceFocus={l.priceFocus} exam={l.exam} photo={l.exam ? "desk" : "home"} placement={`lp_${id}`} />
      <Facts />
      {/* 19.12.2026 (Ads traffic, 98% phone, ~11% scroll): form and opinions moved up; exam dates (the hero badge
          already counts the days), start steps and rules (covered by facts + FAQ) left out to shorten the page. */}
      <QuickCallback level={l.level} placement={`lp_${id}`} fold={id !== "indywidualne" && id !== "zaleglosci"} />
      <Opinions tone="sand" />
      <Problems title={l.problemsTitle} items={l.problems} tone="cream" />
      <Approach title={l.planTitle} items={l.plan} />
      <LessonProof first={board} />
      <Pricing exam={l.exam} placement={`lp_${id}_pricing`} tone="cream" />
      <Founder tone="sand" />
      <FaqSection extra={l.faq} tone="cream" />
      <LeadSection level={l.level} placement={`lp_${id}`} id="zapis-dol" />
    </PageShell>
  );
}

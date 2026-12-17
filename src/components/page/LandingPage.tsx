import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { Approach, ExamDates, FaqSection, Facts, Founder, Hero, LeadSection, LessonProof, Opinions, Pricing, Problems, Rules, StartSteps } from "@/components/sections/Sections";
import { LANDINGS } from "@/data/landings";
import { FAQ_COMMON } from "@/data/site";
import { breadcrumbLd, faqLd, pageMeta, tutoringServiceLd } from "@/lib/seo";

export type LandingId = keyof typeof LANDINGS;

export const landingMeta = (id: LandingId): Metadata => {
  const l = LANDINGS[id];
  return pageMeta(l.path, l.metaTitle, l.metaDescription);
};

/**
 * One template for every search-intent landing page (one ad group = one page).
 * Order follows the parent's questions: what is it → is it for us → how does a lesson look →
 * how does it start → how much → who is behind it → what do others say → rules → FAQ → form.
 */
export function LandingPage({ id }: { id: LandingId }) {
  const l = LANDINGS[id];
  const board = l.level === "e8" || l.level === "sp" ? "e8" : l.level === "mr" ? "mr" : "lo";
  const ld = [breadcrumbLd(l.path, l.crumb), tutoringServiceLd(l.serviceName), faqLd([...l.faq, ...FAQ_COMMON])];
  return (
    <PageShell ld={ld}>
      <Breadcrumbs items={[{ name: l.crumb }]} />
      <Hero kicker={l.kicker} h1={l.h1} lead={l.lead} priceFocus={l.priceFocus} exam={l.exam} photo={l.exam ? "desk" : "home"} placement={`lp_${id}`} />
      <Facts />
      <Problems title={l.problemsTitle} items={l.problems} />
      <Approach title={l.planTitle} items={l.plan} />
      <LessonProof first={board} />
      <StartSteps />
      {l.exam ? <ExamDates main={l.exam} /> : null}
      <Pricing exam={l.exam} placement={`lp_${id}_pricing`} tone={l.exam ? "cream" : "paper"} />
      <Founder tone={l.exam ? "paper" : "cream"} />
      <Opinions tone="sand" />
      <Rules tone="cream" />
      <FaqSection extra={l.faq} tone="paper" />
      <LeadSection level={l.level} placement={`lp_${id}`} />
    </PageShell>
  );
}

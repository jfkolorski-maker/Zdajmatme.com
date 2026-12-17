import type { ReactNode } from "react";
import { Tracking } from "@/components/ads/Tracking";
import { KorPricing } from "@/components/korepetycje/KorSections";
import { LandingHelp, LandingHero } from "@/components/landing/IntentLanding";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCall } from "@/components/layout/StickyCall";
import { Providers } from "@/components/Providers";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { QuizSection } from "@/components/sections/QuizSection";
import { Results, StartFree, Tutors } from "@/components/sections/StartFree";
import { Testimonials } from "@/components/sections/Testimonials";
import { VideoLesson } from "@/components/sections/VideoLesson";
import { SeeAlso, SeoArticle } from "@/components/seo/SeoArticle";
import { START_FAQ } from "@/data/content";
import type { QuizAnswers } from "@/data/quiz";
import { breadcrumbLd, faqLd, jsonLdScript } from "@/lib/seo";

type Hero = Parameters<typeof LandingHero>[0];
type Help = Parameters<typeof LandingHelp>[0];

/** The page's price question first, then the free call + guarantee, then the rest. */
const withStart = (faq: { q: string; a: string }[]) => [...faq.slice(0, 1), ...START_FAQ, ...faq.slice(1)];

/**
 * One search intent = one page: hero → free call + guarantee → reviews → what we help with → sample lesson → tutors/results (when filled) → prices
 * → text for Google and careful readers → FAQ → quiz → see also. Used by the SEO offer pages.
 */
export function OfferPage({
  path,
  crumb,
  hero,
  help,
  article,
  faq,
  preset,
  service,
}: {
  path: string;
  crumb: string;
  hero: Hero;
  help: Help;
  article: { title: string; body: ReactNode };
  faq: { q: string; a: string }[];
  preset?: QuizAnswers;
  service: object;
}) {
  return (
    <Providers>
      <Tracking />
      <Header />
      <main>
        <LandingHero {...hero} preset={preset} />
        <StartFree placement={hero.slug} preset={preset} withForm={false} />
        <Testimonials />
        <LandingHelp {...help} />
        <VideoLesson />
        <Tutors />
        <Results />
        <KorPricing />
        <SeoArticle id={`${hero.slug}-article`} title={article.title}>
          {article.body}
        </SeoArticle>
        <Faq items={withStart(faq)} lead="Ceny, lekcje online, postępy i odwoływanie zajęć." />
        <QuizSection preset={preset} />
        <SeeAlso current={path} />
        <FinalCta preset={preset} />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([service, breadcrumbLd(path, crumb), faqLd(withStart(faq))]) }} />
    </Providers>
  );
}

"use client";

import Image from "next/image";
import { FadeUp } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/motion/SectionHead";
import { presetQuiz } from "@/components/sections/Offer";
import { Icon } from "@/components/ui/icons";
import { FeatureList } from "@/components/ui/Premium";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { CallbackForm } from "@/components/lead/CallbackForm";
import { BRAND } from "@/config/brand";
import type { QuizAnswers } from "@/data/quiz";
import { track } from "@/lib/ads/track";

/**
 * Building blocks of the intent landing pages (one search intent = one page = one ad group),
 * e.g. /korepetycje-matematyka-matura. Facts only from the offer already on the site
 * (1:1 lessons, 110 / 125 zł, Teams, free 15-min call, free tutor change) – no dates, results or seat counts.
 */
function toQuiz(placement: string) {
  presetQuiz("indiv");
  track({ name: "cta_click", placement, label: "quiz" });
}

export function LandingHero({
  slug,
  image,
  kicker,
  title,
  accent,
  lead,
  points,
  preset,
}: {
  slug: string;
  image: string;
  kicker: string;
  title: string;
  accent: string;
  lead: string;
  points: string[];
  /** What the page is about – sent with the callback request. */
  preset?: QuizAnswers;
}) {
  return (
    <section id="start" aria-labelledby={`${slug}-title`} className="relative overflow-hidden text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,24,28,0.78),rgba(21,24,28,0.85)_70%,var(--color-night))]" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pb-16 pt-[100px] text-center md:pb-24 md:pt-[180px]">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">{kicker}</p>
        <h1 id={`${slug}-title`} className="t-h1 mt-4">
          {title} <span className="text-accent">{accent}</span>
        </h1>
        <p className="t-lead mt-4 max-w-xl text-white/80">{lead}</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[0.92rem] text-white/80">
          {points.map((p) => (
            <li key={p} className="inline-flex items-center gap-1.5">
              <Icon name="check" size={16} className="text-accent" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-5 inline-flex items-baseline gap-2 rounded-full border border-accent/50 bg-night/50 px-5 py-2 backdrop-blur">
          <span className="text-white/70">od</span>
          <span className="text-[1.35rem] font-semibold text-accent">110 zł</span>
          <span className="text-white/70">/ 60 min</span>
        </p>
        <ul className="mt-3 flex flex-col items-center gap-1 text-[0.9rem] font-medium text-white sm:flex-row sm:gap-4">
          <li className="inline-flex items-center gap-1.5">
            <Icon name="phone" size={15} className="text-accent" />
            Na start bezpłatna rozmowa 15 min
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon name="shield" size={16} className="text-accent" />
            Gwarancja zmiany korepetytora
          </li>
        </ul>
        <div className="mt-7 flex w-full max-w-[24rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a href="#zapisy" onClick={() => toQuiz(`${slug}_hero`)} className="btn btn-primary">
            Umów pierwszą lekcję <Icon name="arrow" size={18} />
          </a>
          <PhoneLink placement={`${slug}_hero`} className="btn btn-on-dark">
            <Icon name="phone" size={18} />
            Zadzwoń: {BRAND.phone}
          </PhoneLink>
        </div>
        <p className="mt-4 text-[0.88rem] text-white/70">
          Odbieramy w godz. {BRAND.hours}.{" "}
          <a href="#cennik" onClick={() => track({ name: "cta_click", placement: `${slug}_hero`, label: "pricing" })} className="font-semibold text-white underline decoration-accent underline-offset-4 hover:text-accent">
            Zobacz cennik
          </a>
        </p>
        <CallbackForm placement={`${slug}_hero`} answers={preset} className="mt-6 max-w-[36rem]" />
      </div>
    </section>
  );
}

export function LandingHelp({ slug, kicker, title, accent, lead, items }: { slug: string; kicker: string; title: string; accent: string[]; lead: string; items: { art: string; title: string; text: string }[] }) {
  return (
    <section aria-labelledby={`${slug}-help`} className="section-y bg-night text-white">
      <div className="shell">
        <SectionHead kicker={kicker} title={title} accent={accent} lead={lead} id={`${slug}-help`} />
        <FeatureList items={items} />
        <FadeUp className="mt-8 text-center">
          <a href="#zapisy" onClick={() => toQuiz(`${slug}_help`)} className="btn btn-primary">
            Umów pierwszą lekcję <Icon name="arrow" size={18} />
          </a>
        </FadeUp>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { FadeUp } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/motion/SectionHead";
import { CallbackForm } from "@/components/lead/CallbackForm";
import { Icon } from "@/components/ui/icons";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { WHITE } from "@/components/ui/Premium";
import { BRAND } from "@/config/brand";
import type { QuizAnswers } from "@/data/quiz";
import { RESULTS, START, TUTORS } from "@/data/content";

/**
 * "Bez ryzyka" – the answer to "110 zł for someone I don't know?". No trial lesson (owner 17.12):
 * a free 15-minute call with a tutor (level + plan) and a free tutor change. Right under the hero,
 * because 98% of Ads visitors are on phones and decide in the first two screens.
 */
export function StartFree({ placement, preset, withForm = true }: { placement: string; preset?: QuizAnswers; withForm?: boolean }) {
  return (
    <section id="bez-ryzyka" aria-labelledby={`${placement}-start`} className="section-y scroll-mt-16 bg-surface text-white">
      <div className="shell">
        <SectionHead kicker={START.kicker} title={START.title} accent={START.accent} lead={START.lead} id={`${placement}-start`} />
        <ol className="mx-auto mt-8 grid max-w-5xl gap-3 md:mt-12 md:grid-cols-3 md:gap-4">
          {START.steps.map((s, i) => (
            <FadeUp key={s.title} as="li" delay={i * 0.06} className={`${WHITE} flex h-full items-start gap-4 px-4 py-4 md:flex-col md:px-6 md:py-6`}>
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-night">
                  <Icon name={s.icon} size={22} strokeWidth={2.2} />
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-night text-[0.7rem] font-bold text-white">{i + 1}</span>
                </span>
                <span>
                  <span className="block text-[1.06rem] font-bold leading-snug">{s.title}</span>
                  <span className="mt-1 block text-[0.93rem] leading-snug text-[#4a4f57]">{s.text}</span>
                </span>
            </FadeUp>
          ))}
        </ol>
        <FadeUp delay={0.18} className="mx-auto mt-7 max-w-[36rem]">
          {withForm ? (
            <CallbackForm placement={`${placement}_start`} answers={preset} />
          ) : (
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a href="#start" className="btn btn-primary w-full max-w-[24rem] sm:w-auto">
                Umów bezpłatną rozmowę <Icon name="arrow" size={18} />
              </a>
              <PhoneLink placement={`${placement}_start`} className="btn btn-on-dark w-full max-w-[24rem] sm:w-auto">
                <Icon name="phone" size={18} /> {BRAND.phone}
              </PhoneLink>
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}

/** Kto uczy – real tutors only (src/data/content.ts TUTORS). Hidden while the list is empty. */
export function Tutors() {
  if (TUTORS.length === 0) return null;
  return (
    <section id="kto-uczy" aria-labelledby="tutors-title" className="section-y bg-night text-white">
      <div className="shell">
        <SectionHead kicker="Kto uczy" title="Poznaj naszych korepetytorów" accent={["korepetytorów"]} lead="Na bezpłatnej rozmowie dobieramy korepetytora do ucznia." id="tutors-title" />
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-5">
          {TUTORS.map((t, i) => (
            <FadeUp key={t.name} as="li" delay={Math.min(i, 3) * 0.06} className={`${WHITE} h-full`}>
                <span className="relative block aspect-[4/5] w-full">
                  <Image src={t.photo} alt={`${t.name} – ${t.role}`} fill sizes="(min-width: 768px) 30vw, 45vw" className="object-cover object-top" />
                </span>
                <span className="block px-3.5 py-3.5 md:px-5 md:py-5">
                  <span className="block text-[1.02rem] font-bold leading-snug">{t.name}</span>
                  <span className="block text-[0.82rem] font-semibold text-accent">{t.role}</span>
                  <span className="mt-1.5 block text-[0.88rem] leading-snug text-[#4a4f57]">{t.text}</span>
                </span>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Wyniki uczniów – real, confirmed results only (src/data/content.ts RESULTS). Hidden while empty. */
export function Results() {
  if (RESULTS.length === 0) return null;
  return (
    <section id="wyniki" aria-labelledby="results-title" className="section-y bg-surface text-white">
      <div className="shell">
        <SectionHead kicker="Wyniki" title="Wyniki naszych uczniów" accent={["Wyniki"]} id="results-title" />
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
          {RESULTS.map((r, i) => (
            <FadeUp key={r.label + i} as="li" delay={Math.min(i, 3) * 0.05} className={`${WHITE} h-full px-4 py-5 text-center`}>
                <span className="block text-[clamp(1.7rem,8vw,2.4rem)] font-bold leading-none tracking-tight text-accent">{r.value}</span>
                <span className="mt-2 block text-[0.9rem] font-semibold leading-snug">{r.label}</span>
                {r.note && <span className="mt-1 block text-[0.8rem] text-[#6b7078]">{r.note}</span>}
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}

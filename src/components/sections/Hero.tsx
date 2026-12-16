"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { HeroLoader } from "@/components/sections/HeroLoader";
import { Icon } from "@/components/ui/icons";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { BRAND } from "@/config/brand";
import { HERO, TRUST } from "@/data/content";
import { track } from "@/lib/ads/track";
import { playInline } from "@/lib/video";

const VIDEO = { mp4: "/video/hero.mp4", webm: "/video/hero.webm", poster: "/video/hero-poster.webp" };
const VIDEO_HTML =
  `<video class="absolute inset-x-0 bottom-px top-0 h-[calc(100%-1px)] w-full object-cover" autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture poster="${VIDEO.poster}" aria-label="Film: Oliwia z ZdajMatme.com rozwiązuje zadanie z procentów na tablecie">` +
  `<source src="${VIDEO.webm}" type="video/webm"><source src="${VIDEO.mp4}" type="video/mp4"></video>`;

/**
 * zdajmatme.com typewriter ("prosta" → "łatwa" → "intuicyjna"). The first word is server-rendered,
 * so the full headline is readable on the first paint and without JavaScript. Off with reduced motion.
 */
function Typewriter({ words }: { words: readonly string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let i = words[0].length;
    let deleting = true;
    let t = 0;
    const tick = () => {
      if (deleting) {
        i -= 1;
        setText(words[w].slice(0, i));
        if (i === 0) {
          deleting = false;
          w = (w + 1) % words.length;
        }
        t = window.setTimeout(tick, 70);
      } else {
        i += 1;
        setText(words[w].slice(0, i));
        if (i === words[w].length) {
          deleting = true;
          t = window.setTimeout(tick, 1800);
        } else t = window.setTimeout(tick, 110);
      }
    };
    t = window.setTimeout(tick, 2600);
    return () => window.clearTimeout(t);
  }, [words]);
  return (
    <span className="inline-flex items-baseline whitespace-nowrap text-accent">
      {text}
      <span aria-hidden="true" className="caret ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-full bg-accent" />
    </span>
  );
}

/**
 * Hero film (Oliwia + a problem solved on the tablet). Autoplays muted, inline and in a loop – the only way
 * browsers allow autoplay – with a large sound toggle. The page opens on the ZdajMatme loading screen
 * (HeroLoader), so the film starts downloading right away and the loader lifts once it really plays.
 * `onReady` fires once: on the first `playing`, or when playback is impossible (iPhone
 * Low Power Mode, a network error) – then the poster (first frame) stays. Pauses when scrolled away.
 */
function HeroFilm({ videoRef: ref, onReady, onProgress }: { videoRef: React.RefObject<HTMLVideoElement | null>; onReady: () => void; onProgress: (p: number) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = wrapRef.current?.querySelector("video");
    if (!v) return;
    ref.current = v;
    const onPlaying = () => onReady();
    const onBuffer = () => {
      if (v.duration > 0 && v.buffered.length) onProgress(v.buffered.end(v.buffered.length - 1) / v.duration);
    };
    v.addEventListener("playing", onPlaying);
    v.addEventListener("progress", onBuffer);
    v.addEventListener("error", onReady, true);
    // the browser may already have started it from the HTML (autoplay) before React woke up
    if (!v.paused && v.readyState >= 3) onReady();
    // the film starts on its own, muted (the only autoplay browsers allow) – also with "reduce motion" on
    void playInline(v).then((ok) => {
      if (!ok) onReady();
    });
    // retry as soon as there is data (some browsers reject play() before that)
    const retry = () => {
      if (v.paused) void playInline(v);
    };
    v.addEventListener("loadeddata", retry);
    v.addEventListener("canplay", retry);
    // blocked autoplay (iPhone Low Power Mode, data saver): the visitor's first touch, scroll or key starts it
    const gestures = ["pointerdown", "touchend", "keydown", "scroll"] as const;
    gestures.forEach((g) => window.addEventListener(g, retry, { once: true, passive: true }));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else void v.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      gestures.forEach((g) => window.removeEventListener(g, retry));
      v.removeEventListener("loadeddata", retry);
      v.removeEventListener("canplay", retry);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("progress", onBuffer);
      v.removeEventListener("error", onReady, true);
    };
  }, [ref, onReady, onProgress]);

  return (
    <>
      {/* first frame of the film – painted from the server HTML, shown until the film plays */}
      <Image src={VIDEO.poster} alt="" fill priority sizes="(min-width: 768px) 26rem, 100vw" className="object-cover" />
      {/* The <video> comes as raw HTML so `autoplay muted playsinline` are real attributes from the first byte
          (React drops `muted` from server HTML, and iOS refuses muted autoplay without it). It is never hidden
          with opacity: Safari does not autoplay invisible videos. Its poster is the same first frame. */}
      <div
        ref={wrapRef}
        className="contents"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: VIDEO_HTML }}
      />
    </>
  );
}

/** Mute state of the hero film; "Włącz dźwięk" always restarts it from the beginning, with sound. */
function useSound(ref: React.RefObject<HTMLVideoElement | null>) {
  const [muted, setMuted] = useState(true);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    }
    track({ name: "cta_click", placement: "hero_video", label: next ? "sound_off" : "sound_on" });
  };
  return { muted, toggle };
}

/** Muted: a large orange "Włącz dźwięk" button that is hard to miss. With sound: a small "Wycisz" pill. */
function SoundButton({ muted, onClick, className = "" }: { muted: boolean; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={!muted}
      className={`items-center justify-center whitespace-nowrap rounded-full font-bold transition-[background-color,transform] active:scale-95 ${
        muted
          ? "sound-cta h-14 gap-2.5 bg-accent px-7 text-[1.05rem] text-night ring-2 ring-white/70 hover:bg-accent-bright md:h-16 md:px-8 md:text-[1.15rem]"
          : "h-11 gap-2 bg-black/45 px-4 text-[0.88rem] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-black/60"
      } ${className}`}
    >
      <Icon name={muted ? "soundOff" : "soundOn"} size={muted ? 24 : 18} className={muted ? "text-night" : "text-accent"} />
      {muted ? "Włącz dźwięk" : "Wycisz"}
    </button>
  );
}

/** The loading screen greets visitors from outside only: coming back to "/" from a subpage skips it
 *  (client-side navigation via this flag, a full page load via the referrer check in HeroLoader). */
let loaderShown = false;

/** Loading-screen state: real download progress drives the bar; `ready` lifts the screen (once). */
function useLoader() {
  // first mount = server HTML being hydrated → loading; a later client-side visit to "/" → no screen
  const [state, setState] = useState<"loading" | "leaving" | "done">(() => (loaderShown ? "done" : "loading"));
  useEffect(() => {
    loaderShown = true;
    // already hidden by CSS before the first paint; just drop it from the DOM
    if (!document.documentElement.classList.contains("zm-skip-loader")) return;
    const t = window.setTimeout(() => setState("done"), 0);
    return () => window.clearTimeout(t);
  }, []);
  const barRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(0.08);
  const progress = useCallback((p: number) => {
    // never go backwards, keep the last stretch for the moment the film actually plays
    const next = Math.max(shown.current, Math.min(0.92, p));
    shown.current = next;
    if (barRef.current) barRef.current.style.transform = `scaleX(${next})`;
  }, []);
  const ready = useCallback(() => {
    if (barRef.current) barRef.current.style.transform = "scaleX(1)";
    setState((s) => (s === "loading" ? "leaving" : s));
  }, []);
  useEffect(() => {
    if (state !== "leaving") return;
    const t = window.setTimeout(() => setState("done"), 650);
    return () => window.clearTimeout(t);
  }, [state]);
  // a slow connection never holds the page: after 2 s the poster takes over and the film fades in later
  useEffect(() => {
    const t = window.setTimeout(ready, 2000);
    return () => window.clearTimeout(t);
  }, [ready]);
  return { state, barRef, progress, ready };
}

/** Phones: full-screen film, copy + buttons at the bottom. Desktop: copy left, the portrait film as a card on the right. */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sound = useSound(videoRef);
  const loader = useLoader();
  return (
    <>
    <HeroLoader state={loader.state} barRef={loader.barRef} />
    <section id="start" aria-labelledby="hero-title" className="relative overflow-hidden bg-night text-white">
      <div className="md:shell md:grid md:min-h-[min(100svh,58rem)] md:grid-cols-[1fr_auto] md:items-center md:gap-14 md:pb-12 md:pt-[6.5rem]">
        {/* film: full-bleed background on phones, portrait card on desktop */}
        <div className="absolute inset-x-0 top-0 aspect-[9/16] w-full md:relative md:order-2 md:w-auto md:aspect-[9/16] md:h-[min(62svh,32rem)] lg:h-[min(76svh,46rem)] md:overflow-hidden md:rounded-[24px] md:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] md:ring-1 md:ring-white/10">
          <HeroFilm videoRef={videoRef} onReady={loader.ready} onProgress={loader.progress} />
          {/* desktop: sound toggle at the bottom edge of the film card */}
          <SoundButton muted={sound.muted} onClick={sound.toggle} className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 md:inline-flex" />
          {/* phones: shade only at the bottom, where the copy sits */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(30,34,40,0.35)_0%,rgba(30,34,40,0)_14%,rgba(30,34,40,0)_46%,rgba(30,34,40,0.8)_70%,rgba(30,34,40,0.96)_100%)] md:hidden" />
        </div>

        {/* copy */}
        <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end md:order-1 md:block md:min-h-0">
          <div className="shell pointer-events-auto pb-4 pt-28 text-center [text-shadow:0_2px_16px_rgba(30,34,40,0.7)] md:w-auto md:p-0 md:text-left md:[text-shadow:none]">
            <div className="mb-4 flex justify-center md:hidden">
              <SoundButton muted={sound.muted} onClick={sound.toggle} className="inline-flex" />
            </div>
            <h1 id="hero-title" aria-label={`${HERO.seoLine}. ${HERO.title} ${HERO.words[0]}`} className="font-bold leading-[1.1] tracking-[-0.03em] text-[clamp(1.6rem,6.8vw,3.4rem)] md:max-w-[34rem]">
              {/* the search phrase, small above the slogan – Google reads the H1, the eye reads the slogan */}
              <span className="mb-2 block text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.18em] text-accent md:mb-3 md:text-[0.82rem]">{HERO.seoLine}</span>
              <span className="block">{HERO.title}</span>
              <span className="block" aria-hidden="true">
                <Typewriter words={HERO.words} />
              </span>
            </h1>

            <div className="hero-rise mx-auto mt-4 grid max-w-[26rem] grid-cols-[1.3fr_1fr] gap-2 md:mx-0 md:mt-7 md:max-w-[22rem] md:grid-cols-1 md:gap-3 lg:max-w-[31rem] lg:grid-cols-2" style={{ animationDelay: "0.15s" }}>
              <a
                href="#zapisy"
                className="btn btn-primary !min-h-12 !gap-1.5 !px-2.5 !py-2 !text-[clamp(0.76rem,3.55vw,0.9rem)] md:!min-h-14 md:!px-5 md:!text-[0.98rem]"
                onClick={() => track({ name: "cta_click", placement: "hero", label: "quiz" })}
              >
                {HERO.ctaQuiz}
                <Icon name="arrow" size={16} className="hidden shrink-0 sm:block" />
              </a>
              <PhoneLink placement="hero" className="btn btn-on-dark !border-2 !border-accent !min-h-12 !gap-1.5 !px-2.5 !py-2 !text-[clamp(0.76rem,3.55vw,0.9rem)] tabular-nums md:!min-h-14 md:!px-5 md:!text-[0.98rem]">
                <Icon name="phone" size={16} className="shrink-0 text-accent" />
                {BRAND.phone}
              </PhoneLink>
            </div>
            <ul aria-label="Co oferujemy" className="hero-rise mx-auto mt-3 flex max-w-[24rem] flex-wrap justify-center gap-x-3 gap-y-0.5 text-[0.74rem] text-white/80 md:mx-0 md:mt-5 md:max-w-none md:justify-start md:text-[0.85rem]" style={{ animationDelay: "0.3s" }}>
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-1 whitespace-nowrap">
                  <Icon name="check" size={12} strokeWidth={3} className="text-accent" />
                  {t}
                </li>
              ))}
            </ul>
            <a href="#oferta" className="hero-rise group mt-8 hidden items-center gap-3 text-[0.85rem] font-semibold text-white/60 transition-colors hover:text-white md:inline-flex" style={{ animationDelay: "0.5s" }} onClick={() => track({ name: "cta_click", placement: "hero", label: "offer_cue" })}>
              <span className="relative block h-px w-9 overflow-hidden bg-white/15">
                <span className="absolute inset-y-0 left-0 w-1/2 bg-accent" />
              </span>
              {HERO.cue}
            </a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

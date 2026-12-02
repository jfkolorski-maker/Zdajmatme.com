"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    __zmHeroReady?: boolean;
  }
}

/** Longest the visitor ever waits – a slow connection still gets the page (with the hero photo). */
const MAX_WAIT = 5000;

/**
 * Loading screen as on zdajmatme.com (logo, orange progress bar, tagline), home page only.
 * It covers the first paint while the hero film downloads: the bar follows the film's buffering and the
 * screen fades out when the film plays (or after MAX_WAIT). Shown only when the visitor arrives from
 * outside – never on internal navigation or a client-side route change. The inline script decides
 * before the first paint (class on <html>), so a returning visitor never sees a flash.
 */
export function Preloader() {
  // SSR + first hydration: true (the inline script has already put one of the two classes on <html>);
  // a client-side route change to "/" later: neither class is there → nothing to show
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return true;
    const c = document.documentElement.classList;
    return c.contains("zm-loading") || c.contains("zm-skip-loader");
  });
  const [pct, setPct] = useState(8);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!show) return;
    // coming from our own pages: the screen is already hidden by CSS (html.zm-skip-loader)
    if (!html.classList.contains("zm-loading")) return;
    let done = false;
    const timers: number[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      setPct(100);
      timers.push(window.setTimeout(() => {
        setOut(true);
        html.classList.remove("zm-loading");
      }, 380));
      timers.push(window.setTimeout(() => setShow(false), 1000));
    };
    const onProgress = (e: Event) => setPct((p) => Math.max(p, Math.min(92, (e as CustomEvent<number>).detail)));
    window.addEventListener("zm:hero-progress", onProgress);
    window.addEventListener("zm:hero-ready", finish);
    timers.push(window.setTimeout(() => setPct((p) => Math.max(p, 30)), 120));
    timers.push(window.setTimeout(finish, MAX_WAIT));
    if (window.__zmHeroReady) finish();
    return () => {
      window.removeEventListener("zm:hero-progress", onProgress);
      window.removeEventListener("zm:hero-ready", finish);
      timers.forEach((t) => window.clearTimeout(t));
    };
    // runs once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;
  return (
    <div id="zm-preloader" className={out ? "is-out" : ""} aria-hidden="true">
      {/* before the first paint: skip the screen when coming from our own pages */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){var d=document.documentElement,r=false;try{r=!!document.referrer&&new URL(document.referrer).host===location.host}catch(e){}d.classList.add(r?'zm-skip-loader':'zm-loading')})();",
        }}
      />
      <div className="flex w-full max-w-[350px] flex-col items-center px-5">
        <p className="mb-5 text-center text-[clamp(1.8rem,6vw,2.8rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-white">
          Zdaj<span className="text-accent">matme.com</span>
        </p>
        <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-accent shadow-[0_0_10px_rgba(255,165,80,0.5)] transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-center text-[0.9rem] tracking-[0.02em] text-[#cccccc] opacity-80">Skuteczne korepetycje z matematyki on&#8209;line</p>
      </div>
    </div>
  );
}

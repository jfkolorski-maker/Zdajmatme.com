import type { RefObject } from "react";

const SYMBOLS = ["π", "√", "∑", "∫", "%", "x²"] as const;

/**
 * ZdajMatme loading screen, shown until the hero film can play. Server-rendered, so it is the first
 * thing painted; the inline <noscript> style and the CSS fail-safe in globals.css make sure it can
 * never stay on screen without JavaScript or if the film never answers.
 */
export function HeroLoader({ state, barRef }: { state: "loading" | "leaving" | "done"; barRef: RefObject<HTMLSpanElement | null> }) {
  if (state === "done") return null;
  return (
    <div
      id="hero-loader"
      data-state={state}
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night text-white transition-[opacity,visibility] duration-500 ease-out ${state === "leaving" ? "invisible opacity-0" : ""}`}
    >
      {/* before the first paint: arriving from one of our own pages (full page load) or from an ad click
          (gclid / gbraid / wbraid in the address) skips the screen – ad visitors see the offer at once */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){try{if((document.referrer&&new URL(document.referrer).host===location.host)||/[?&](gclid|gbraid|wbraid)=/.test(location.search))document.documentElement.classList.add('zm-skip-loader')}catch(e){}})();",
        }}
      />
      <noscript>
        <style>{"#hero-loader{display:none}"}</style>
      </noscript>
      {/* soft orange glow behind the logo */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,165,80,0.16)_0%,rgba(255,165,80,0)_65%)]" />

      <div className="loader-in relative flex flex-col items-center px-6 text-center">
        <ul aria-hidden="true" className="mb-7 flex gap-2.5 font-math text-[1.25rem] text-accent sm:gap-4 sm:text-[1.6rem]">
          {SYMBOLS.map((s, i) => (
            <li key={s} className="loader-symbol grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10 sm:h-12 sm:w-12" style={{ animationDelay: `${i * 0.12}s` }}>
              {s}
            </li>
          ))}
        </ul>

        <span className="text-[2rem] font-bold leading-none tracking-[-0.02em] sm:text-[2.6rem]">
          Zdaj<span className="text-accent">Matme.com</span>
        </span>
        <span className="mt-3 text-[0.85rem] font-medium tracking-[0.02em] text-white/60 sm:text-[0.95rem]">Matematyka, która buduje pewność siebie</span>

        <span aria-hidden="true" className="mt-9 block h-1 w-48 overflow-hidden rounded-full bg-white/10 sm:w-60">
          <span ref={barRef} className="block h-full w-full origin-left rounded-full bg-accent transition-transform duration-500 ease-out" style={{ transform: "scaleX(0.08)" }} />
        </span>
        <span className="mt-4 text-[0.8rem] text-white/50">Przygotowujemy lekcję…</span>
      </div>
    </div>
  );
}

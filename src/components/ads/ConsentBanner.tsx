"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { BRAND } from "@/config/brand";
import { updateConsent } from "@/lib/ads/track";
import { OPEN_CONSENT_EVENT, consentOf, readConsent, saveConsent } from "@/lib/consent";

/** First-party cookies the tags leave behind – removed when consent is withdrawn. */
const ANALYTICS_COOKIES = /^(_ga|_gid|_gat|_clck|_clsk)/;
const MARKETING_COOKIES = /^(_gcl|_fbp|_fbc)/;

function dropCookies(match: RegExp) {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!match.test(name)) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

type View = "closed" | "banner" | "settings";

/**
 * Cookie banner (RODO / Prawo komunikacji elektronicznej, Google Consent Mode v2).
 * Shown until the visitor chooses; "Tylko niezbędne" is as easy as "Akceptuję".
 * Reopened from the footer ("Ustawienia cookies") through OPEN_CONSENT_EVENT.
 */
export function ConsentBanner() {
  const [view, setView] = useState<View>("closed");
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const stored = readConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage after mount
    if (!stored) setView("banner");
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setView("settings");
    };
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  const save = (a: boolean, m: boolean) => {
    const prev = readConsent();
    saveConsent(consentOf(a, m));
    updateConsent({ analytics: a, marketing: m });
    if (prev?.analytics && !a) dropCookies(ANALYTICS_COOKIES);
    if (prev?.marketing && !m) dropCookies(MARKETING_COOKIES);
    setView("closed");
  };

  if (view === "closed") return null;

  const open = view === "settings";
  // Odrzuć i Akceptuję: ten sam rozmiar i ta sama waga (RODO) – oba pełne przyciski.
  const btn =
    "inline-flex min-h-10 flex-1 items-center justify-center rounded-full px-3 text-[0.8rem] font-semibold leading-tight transition active:scale-[0.97] sm:flex-none sm:px-5 sm:text-sm";
  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className="fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[70] mx-auto max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto rounded-2xl border border-line bg-white px-3 py-2.5 text-left shadow-[0_18px_50px_-20px_rgba(10,22,51,0.55)] sm:px-4 sm:py-3 md:bottom-4 md:max-w-4xl"
    >
      <div className={open ? "" : "md:flex md:items-center md:gap-4"}>
        <p id={titleId} className="text-[0.75rem] leading-snug text-muted sm:text-[0.8rem] md:flex-1">
          <span className="font-semibold text-surface">Cookies:</span> niezbędne działają zawsze, analityczne i marketingowe (Google, Microsoft, Meta) tylko za Twoją
          zgodą.{" "}
          <Link href={BRAND.privacyUrl} className="font-semibold text-surface underline underline-offset-2">
            Polityka cookies
          </Link>
        </p>

        {open ? (
          <ul className="mt-2 space-y-1.5 text-[0.75rem] leading-snug text-muted sm:text-[0.8rem]">
            <Toggle title="Niezbędne" text="Działanie strony, quiz i zapamiętanie tego wyboru. Zawsze włączone." checked disabled />
            <Toggle title="Analityczne" text="Statystyki odwiedzin (Google Analytics) oraz nagrania i mapy kliknięć bez wpisywanych danych (Microsoft Clarity)." checked={analytics} onChange={setAnalytics} />
            <Toggle title="Marketingowe" text="Pomiar i dopasowanie reklam Google Ads i Meta." checked={marketing} onChange={setMarketing} />
          </ul>
        ) : null}

        <div className={`mt-2 flex items-center gap-2 ${open ? "flex-wrap" : "md:mt-0 md:shrink-0"}`}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setView(open ? "banner" : "settings")}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1 px-1 ${open ? "basis-full sm:basis-auto" : ""} text-[0.75rem] font-semibold text-surface underline underline-offset-2 sm:text-[0.8rem]`}
          >
            Ustawienia
            <svg aria-hidden viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${open ? "" : "rotate-180"}`}>
              <path d="M2 8l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {open ? (
            <button type="button" onClick={() => save(analytics, marketing)} className={`${btn} border-[1.5px] border-line bg-white text-surface sm:ml-auto`}>
              Zapisz
            </button>
          ) : null}
          <button type="button" onClick={() => save(false, false)} className={`${btn} bg-surface text-white hover:bg-night ${open ? "" : "ml-auto"}`}>
            Odrzuć
          </button>
          <button type="button" onClick={() => save(true, true)} className={`${btn} bg-accent text-night hover:bg-accent-bright`}>
            Akceptuję
          </button>
        </div>
      </div>
    </div>
  );
}

function Toggle({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <li>
      <label className={`flex items-start justify-between gap-4 rounded-xl border border-line px-2.5 py-1.5 sm:px-3 sm:py-2 ${disabled ? "" : "cursor-pointer"}`}>
        <span>
          <span className="block font-semibold text-surface">{title}</span>
          {text}
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#212121] disabled:opacity-60"
        />
      </label>
    </li>
  );
}

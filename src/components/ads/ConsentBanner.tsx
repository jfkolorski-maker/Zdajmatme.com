"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { BRAND } from "@/config/brand";
import { updateConsent } from "@/lib/ads/track";
import { OPEN_CONSENT_EVENT, consentOf, readConsent, saveConsent } from "@/lib/consent";

/** First-party cookies the tags leave behind – removed when consent is withdrawn. */
const ANALYTICS_COOKIES = /^(_ga|_gid|_gat)/;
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

  const btn = "btn !min-h-11 !px-1.5 !text-[0.78rem] !leading-tight !whitespace-normal !tracking-normal sm:!min-h-12 sm:!px-5 sm:!text-sm";
  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className="fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[70] mx-auto max-h-[calc(100dvh-2rem)] max-w-xl overflow-y-auto rounded-3xl border border-line bg-white p-4 text-left shadow-[0_30px_80px_-30px_rgba(10,22,51,0.5)] sm:inset-x-3 sm:p-5 md:bottom-6 md:p-6"
    >
      <h2 id={titleId} className="text-[0.95rem] font-bold text-surface sm:text-[1.05rem]">
        {view === "settings" ? "Ustawienia cookies" : "Szanujemy Twoją prywatność"}
      </h2>

      {view === "banner" ? (
        <p className="mt-1.5 text-[0.8rem] leading-snug text-muted sm:hidden">
          Cookies niezbędne działają zawsze. Za zgodą użyjemy też analitycznych i marketingowych (Google, Meta). Zmienisz to w stopce.{" "}
          <Link href={BRAND.privacyUrl} className="font-semibold text-surface underline underline-offset-2">
            Polityka cookies
          </Link>
        </p>
      ) : null}
      {view === "banner" ? (
        <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:block">
          Używamy plików cookies niezbędnych do działania strony. Za Twoją zgodą użyjemy też cookies analitycznych (statystyki odwiedzin) i marketingowych
          (Google, Meta – pomiar skuteczności reklam). Zgodę możesz w każdej chwili zmienić w stopce, w „Ustawieniach cookies”. Więcej w{" "}
          <Link href={BRAND.privacyUrl} className="font-semibold text-surface underline underline-offset-2">
            polityce prywatności i cookies
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-3 space-y-2 text-[0.8rem] leading-snug text-muted sm:space-y-3 sm:text-sm sm:leading-relaxed">
          <Toggle title="Niezbędne" text="Działanie strony, postęp quizu w bieżącej sesji i zapamiętanie tego wyboru. Zawsze włączone." checked disabled />
          <Toggle
            title="Analityczne"
            text="Anonimowe statystyki odwiedzin (Google Analytics), żebyśmy wiedzieli, co poprawić."
            checked={analytics}
            onChange={setAnalytics}
          />
          <Toggle
            title="Marketingowe"
            text="Pomiar skuteczności reklam Google Ads i Meta (Facebook, Instagram) oraz dopasowanie reklam."
            checked={marketing}
            onChange={setMarketing}
          />
        </ul>
      )}

      <div className={`mt-3 grid gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:justify-end ${view === "banner" ? "grid-cols-3" : "grid-cols-2"}`}>
        {view === "banner" ? (
          <button type="button" onClick={() => setView("settings")} className={`${btn} btn-secondary sm:mr-auto`}>
            Ustawienia
          </button>
        ) : (
          <button type="button" onClick={() => save(analytics, marketing)} className={`${btn} btn-secondary sm:mr-auto`}>
            Zapisz wybór
          </button>
        )}
        <button type="button" onClick={() => save(false, false)} className={`${btn} btn-secondary`}>
          Tylko niezbędne
        </button>
        <button type="button" onClick={() => save(true, true)} className={`${btn} btn-primary ${view === "banner" ? "" : "col-span-2"} sm:col-span-1`}>
          <span className="sm:hidden">Akceptuję</span>
          <span className="hidden sm:inline">Akceptuję wszystkie</span>
        </button>
      </div>
    </div>
  );
}

function Toggle({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <li>
      <label className={`flex items-start justify-between gap-4 rounded-2xl border border-line px-3 py-2.5 sm:p-3 ${disabled ? "" : "cursor-pointer"}`}>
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
          className="mt-1 h-5 w-5 shrink-0 accent-[#212121] disabled:opacity-60"
        />
      </label>
    </li>
  );
}

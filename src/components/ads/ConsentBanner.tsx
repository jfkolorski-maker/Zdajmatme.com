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
  // Odrzuć i Akceptuję: ten sam rozmiar i ta sama waga (RODO).
  return (
    <div role="dialog" aria-labelledby={titleId} className="cb">
      <p id={titleId}>
        <b>Cookies:</b> niezbędne działają zawsze, analityczne i marketingowe (Google, Microsoft, Meta) tylko za Twoją zgodą.{" "}
        <Link href={BRAND.privacyUrl} className="link">
          Polityka cookies
        </Link>
      </p>
      {open ? (
        <ul role="list" style={{ display: "grid", gap: 8 }}>
          <Toggle title="Niezbędne" text="Działanie strony, formularz i zapamiętanie tego wyboru. Zawsze włączone." checked disabled />
          <Toggle title="Analityczne" text="Statystyki odwiedzin (Google Analytics) oraz nagrania i mapy kliknięć bez wpisywanych danych (Microsoft Clarity)." checked={analytics} onChange={setAnalytics} />
          <Toggle title="Marketingowe" text="Pomiar i dopasowanie reklam Google Ads i Meta." checked={marketing} onChange={setMarketing} />
        </ul>
      ) : null}
      <div className="cb__btns">
        <button type="button" aria-expanded={open} onClick={() => setView(open ? "banner" : "settings")} className="btn btn--ghost">
          {open ? "Ukryj ustawienia" : "Ustawienia"}
        </button>
        {open ? (
          <button type="button" onClick={() => save(analytics, marketing)} className="btn btn--ghost">
            Zapisz wybór
          </button>
        ) : null}
        <button type="button" onClick={() => save(false, false)} className="btn">
          Odrzuć
        </button>
        <button type="button" onClick={() => save(true, true)} className="btn">
          Akceptuję
        </button>
      </div>
    </div>
  );
}

function Toggle({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <li>
      <label className="check" style={{ gridTemplateColumns: "1fr 24px" }}>
        <span>
          <b style={{ display: "block", color: "var(--green)" }}>{title}</b>
          {text}
        </span>
        <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} />
      </label>
    </li>
  );
}

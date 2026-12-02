/**
 * Cookie consent state (RODO + Prawo komunikacji elektronicznej, Google Consent Mode v2).
 * Stored in localStorage under CONSENT_KEY as JSON; the inline script in AdsScripts
 * reads the same format before any tag loads, so keep both in sync.
 */
export const CONSENT_KEY = "zdajmatme.consent";
export const CONSENT_VERSION = 1;
/** Fired on window to reopen the banner in "settings" view (footer link, legal pages). */
export const OPEN_CONSENT_EVENT = "zdajmatme:open-consent";

export interface Consent {
  v: number;
  analytics: boolean;
  marketing: boolean;
  /** ISO time of the choice – kept as proof of consent. */
  at: string;
}

export const consentOf = (analytics: boolean, marketing: boolean, at = new Date()): Consent => ({
  v: CONSENT_VERSION,
  analytics,
  marketing,
  at: at.toISOString(),
});

/** Reads the stored value; also accepts the old "granted"/"denied" strings. Unknown → null (ask again). */
export function parseConsent(raw: string | null | undefined): Consent | null {
  if (!raw) return null;
  if (raw === "granted") return { v: CONSENT_VERSION, analytics: true, marketing: true, at: "" };
  if (raw === "denied") return { v: CONSENT_VERSION, analytics: false, marketing: false, at: "" };
  try {
    const o = JSON.parse(raw) as Partial<Consent> | null;
    if (o && o.v === CONSENT_VERSION && typeof o.analytics === "boolean" && typeof o.marketing === "boolean") {
      return { v: o.v, analytics: o.analytics, marketing: o.marketing, at: typeof o.at === "string" ? o.at : "" };
    }
  } catch {
    /* not JSON */
  }
  return null;
}

/** Google Consent Mode v2 signals for a choice. */
export function consentModeOf(c: Pick<Consent, "analytics" | "marketing">) {
  const g = (b: boolean) => (b ? "granted" : "denied");
  return {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.marketing),
    ad_user_data: g(c.marketing),
    ad_personalization: g(c.marketing),
  };
}

export function readConsent(): Consent | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

export function saveConsent(c: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
  } catch {
    /* private mode – the choice lasts for this page view only */
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

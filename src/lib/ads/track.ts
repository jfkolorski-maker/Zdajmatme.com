"use client";

/**
 * Conversion tracking for Google Ads (gtag.js) and Meta Pixel.
 * Both are opt-in via env vars and gated by cookie consent; with no IDs
 * configured every call is a harmless no-op. No placeholder IDs.
 * PRIVACY: no personal data and no answers about the student are ever sent (only step numbers / ids).
 */
import type { Consent } from "@/lib/consent";

/** Google Tag Manager container (GTM-…). When set, GA4 and Google Ads tags live in the container and the direct IDs below are ignored. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const GADS_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GADS_ID || "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const LEAD_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL || "";
const CALL_LABEL = process.env.NEXT_PUBLIC_GADS_CALL_LABEL || "";
export const GA4_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GA4_ID || "";
/** Microsoft Clarity project (session recordings + heatmaps) – loaded only after consent to analytics. */
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "";
export const TRACKING_ENABLED = Boolean(GTM_ID || GADS_ID || GA4_ID || META_PIXEL_ID || CLARITY_ID);

type Fn = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Fn;
    fbq?: Fn;
    dataLayer?: unknown[];
    zmApplyConsent?: (analytics: boolean, marketing: boolean) => void;
  }
}

const gtag: Fn = (...args) => window.gtag?.(...args);
const fbq: Fn = (...args) => window.fbq?.(...args);

export type TrackEvent =
  | { name: "phone_click"; placement: string }
  | { name: "cta_click"; placement: string; label: string }
  /** first interaction with the lead form (level chip or phone field) */
  | { name: "lead_form_start"; placement: string }
  /** step 2 of the form ("3 pytania") answered and sent – enrichment, NOT a second lead */
  | { name: "form_step_complete"; step: number; placement: string }
  /** main lead: fires only after the server confirmed delivery (C-10). transactionId = submissionId → Ads de-duplication. */
  | { name: "lead_submit"; transactionId: string; leadType: "callback"; level: string; placement: string }
  | { name: "video_play"; video: string }
  | { name: "calculator_use"; placement: string };

export function track(e: TrackEvent) {
  if (typeof window === "undefined") return;
  const { name, ...params } = e;
  if (GTM_ID) {
    // Tag Manager: a plain dataLayer event, matched by Custom Event triggers in the container.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
  } else {
    gtag("event", name, params);
  }
  switch (name) {
    case "phone_click":
      if (GADS_ID && CALL_LABEL) gtag("event", "conversion", { send_to: `${GADS_ID}/${CALL_LABEL}` });
      fbq("track", "Contact");
      break;
    case "lead_submit":
      if (!GTM_ID) gtag("event", "generate_lead", { currency: "PLN" });
      if (GADS_ID && LEAD_LABEL) gtag("event", "conversion", { send_to: `${GADS_ID}/${LEAD_LABEL}`, transaction_id: e.transactionId });
      fbq("track", "Lead");
      break;
  }
}

/** Applies a banner choice to the tags (defined by the inline script in AdsScripts; no-op without IDs). */
export function updateConsent(c: Pick<Consent, "analytics" | "marketing">) {
  window.zmApplyConsent?.(c.analytics, c.marketing);
}

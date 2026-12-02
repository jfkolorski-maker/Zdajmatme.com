"use client";

import { openConsentSettings } from "@/lib/consent";

/** Footer / legal-page link that reopens the cookie banner in settings view. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Ustawienia cookies
    </button>
  );
}

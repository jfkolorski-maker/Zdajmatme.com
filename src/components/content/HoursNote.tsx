"use client";

import { BRAND } from "@/config/brand";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { useAfterHours } from "@/lib/hours/useAfterHours";

/**
 * Line under the hero buttons. Ads run 7–23, the phone is answered 9–20 (19.12.2026):
 * outside those hours it says so and points to the callback form instead of an unanswered call.
 */
export function HeroPhoneLine({ placement }: { placement: string }) {
  const after = useAfterHours();
  if (after)
    return (
      <p className="hero__sub hero__sub--after" role="status">
        Telefon odbieramy {BRAND.hours}.{" "}
        <a href="#zapis" className="link">
          Zostaw numer
        </a>
        , oddzwonimy od {BRAND.open.from}:00.
      </p>
    );
  return (
    <p className="hero__sub">
      <span className="hero__wide">albo zadzwoń: </span>
      <PhoneLink placement={`${placement}_hero`} /> · {BRAND.hours}
    </p>
  );
}

/** "When do you call back" line for the callback form under the hero. */
export function CallbackWhen() {
  const after = useAfterHours();
  return <>{after ? `Teraz nie odbieramy telefonu. Zostaw numer, oddzwonimy od ${BRAND.open.from}:00.` : `Zostaw numer, oddzwonimy w godzinach ${BRAND.hours}.`}</>;
}

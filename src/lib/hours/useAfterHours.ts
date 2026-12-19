"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/config/brand";
import { isAfterHours } from "./hours";

/**
 * true when nobody answers the phone right now (Ads run 7–23, phones 9–20).
 * Pages are static, so this is false on the server and in the first render, then updated after mount
 * and once a minute. `?godziny=po` / `?godziny=w` force the state (screenshots and tests).
 */
export function useAfterHours(): boolean {
  const [after, setAfter] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("godziny");
    const check = () => setAfter(forced === "po" ? true : forced === "w" ? false : isAfterHours(new Date(), BRAND.open.from, BRAND.open.to));
    check();
    const t = window.setInterval(check, 60_000);
    return () => window.clearInterval(t);
  }, []);
  return after;
}

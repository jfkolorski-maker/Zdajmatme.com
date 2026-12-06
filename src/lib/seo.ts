import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

/**
 * Full per-page metadata: title, description, canonical and the link preview (Open Graph / X).
 * Each page sets its own preview – otherwise it inherits the home page's (layout) one.
 * Descriptions carry no year, so they never go out of date in search results.
 */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${BRAND.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pl_PL", siteName: BRAND.name, url, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

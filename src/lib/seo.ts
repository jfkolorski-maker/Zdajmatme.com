import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

/**
 * Full per-page metadata: title, description, canonical and the link preview (Open Graph / X).
 * Each page sets its own preview – otherwise it inherits the home page's (layout) one.
 * Descriptions carry no year, so they never go out of date in search results.
 */
/** Link preview image (src/app/opengraph-image.jpg). A page's own openGraph replaces the layout's, so each page names it again. */
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "ZdajMatme.com – korepetycje i kursy z matematyki online" };

export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${BRAND.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pl_PL", siteName: BRAND.name, url, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

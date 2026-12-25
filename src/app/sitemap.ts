import type { MetadataRoute } from "next";
import { BRAND, IS_PRODUCTION, REFERRAL_CONFIRMED } from "@/config/brand";

/** lastModified = the date a page's content last changed; update it by hand when you edit that page. */
const PAGES: [path: string, lastModified: string, changeFrequency: "monthly" | "yearly", priority: number][] = [
  ["", "2026-12-18", "monthly", 1],
  ["/korepetycje-indywidualne", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-matematyka-matura", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-matematyka-matura-rozszerzona", "2026-12-18", "monthly", 0.8],
  ["/zaleglosci-z-matematyki", "2026-12-18", "monthly", 0.8],
  ["/jak-wyglada-lekcja", "2026-12-18", "monthly", 0.7],
  ["/korepetycje-matematyka-egzamin-osmoklasisty", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-online", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-matematyka-szkola-podstawowa", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-matematyka-liceum", "2026-12-18", "monthly", 0.8],
  ["/korepetycje-matematyka-warszawa", "2026-12-18", "monthly", 0.7],
  ["/cennik", "2026-12-25", "monthly", 0.7],
  ["/poradnik", "2026-12-25", "monthly", 0.6],
  ["/poradnik/probna-matura-matematyka-2026-wynik", "2026-12-25", "monthly", 0.6],
  ["/poradnik/ile-kosztuja-korepetycje-z-matematyki", "2026-12-25", "monthly", 0.6],
  ["/poradnik/matura-2027-matematyka", "2026-12-25", "monthly", 0.6],
  ["/poradnik/egzamin-osmoklasisty-2027-matematyka", "2026-12-18", "monthly", 0.6],
  ["/kurs-osmoklasisty", "2026-12-18", "monthly", 0.7],
  ["/kurs-maturalny", "2026-12-18", "monthly", 0.7],
  ["/o-nas", "2026-12-25", "monthly", 0.6],
  ["/kontakt", "2026-12-18", "monthly", 0.6],
  ["/polityka-prywatnosci", "2026-12-18", "yearly", 0.2],
  ["/regulamin", "2026-12-18", "yearly", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Previews are not indexed, so they publish an empty sitemap.
  if (!IS_PRODUCTION) return [];
  const pages = REFERRAL_CONFIRMED ? [...PAGES, ["/program-polecen", "2026-12-17", "monthly", 0.4] as (typeof PAGES)[number]] : PAGES;
  return pages.map(([path, lastModified, changeFrequency, priority]) => ({ url: `${BRAND.url}${path}`, lastModified, changeFrequency, priority }));
}

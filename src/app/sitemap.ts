import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

/** lastModified = the date a page's content last changed; update it by hand when you edit that page. */
const PAGES: [path: string, lastModified: string, changeFrequency: "monthly" | "yearly", priority: number][] = [
  ["", "2026-12-16", "monthly", 1],
  ["/korepetycje-indywidualne", "2026-12-16", "monthly", 0.8],
  ["/korepetycje-matematyka-matura", "2026-12-14", "monthly", 0.8],
  ["/korepetycje-matematyka-egzamin-osmoklasisty", "2026-12-14", "monthly", 0.8],
  ["/korepetycje-online", "2026-12-16", "monthly", 0.8],
  ["/korepetycje-matematyka-szkola-podstawowa", "2026-12-16", "monthly", 0.8],
  ["/korepetycje-matematyka-liceum", "2026-12-16", "monthly", 0.8],
  ["/korepetycje-matematyka-warszawa", "2026-12-16", "monthly", 0.7],
  ["/cennik", "2026-12-16", "monthly", 0.7],
  ["/poradnik", "2026-12-16", "monthly", 0.6],
  ["/poradnik/matura-2027-matematyka", "2026-12-16", "monthly", 0.6],
  ["/poradnik/egzamin-osmoklasisty-2027-matematyka", "2026-12-16", "monthly", 0.6],
  ["/kurs-osmoklasisty", "2026-12-07", "monthly", 0.7],
  ["/kurs-maturalny", "2026-12-07", "monthly", 0.7],
  ["/o-nas", "2026-12-07", "monthly", 0.6],
  ["/kontakt", "2026-12-07", "monthly", 0.6],
  ["/polityka-prywatnosci", "2026-12-02", "yearly", 0.2],
  ["/regulamin", "2026-12-02", "yearly", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, lastModified, changeFrequency, priority]) => ({ url: `${BRAND.url}${path}`, lastModified, changeFrequency, priority }));
}

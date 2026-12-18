import type { MetadataRoute } from "next";
import { BRAND, IS_PRODUCTION } from "@/config/brand";

/** Production: index everything but the API. Previews / demo: block all crawlers (FORTUNAT S-01). */
export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }], sitemap: `${BRAND.url}/sitemap.xml` };
}

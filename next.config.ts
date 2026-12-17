import path from "node:path";
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep Turbopack scoped to this folder.
  turbopack: { root: path.join(__dirname) },
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Old zdajmatme.com (PHP) addresses – search results, old ads, bookmarks – go to the new pages.
  async redirects() {
    const old: [string, string][] = [
      ["/index.php", "/"],
      ["/index.html", "/"],
      ["/korepetycje-indywidualne.php", "/korepetycje-indywidualne"],
      ["/kurs-osmoklasisty.php", "/kurs-osmoklasisty"],
      ["/kurs-maturalny.php", "/kurs-maturalny"],
      ["/o-nas.php", "/o-nas"],
      ["/kontakt.php", "/kontakt"],
      ["/polityka-prywatnosci.php", "/polityka-prywatnosci"],
      ["/polityka-prywatnosci.html", "/polityka-prywatnosci"],
      ["/regulamin.php", "/regulamin"],
      ["/regulamin.html", "/regulamin"],
    ];
    return old.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    // Every non-production deployment (Vercel preview, local build) is a demo: never indexed (FORTUNAT S-01).
    const demo = process.env.VERCEL_ENV !== "production" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] : [];
    return [{ source: "/(.*)", headers: [...securityHeaders, ...demo] }];
  },
};

export default nextConfig;

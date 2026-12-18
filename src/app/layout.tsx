import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { AdsScripts } from "@/components/ads/AdsScripts";
import { ConsentBanner } from "@/components/ads/ConsentBanner";
import { BRAND, IS_PRODUCTION } from "@/config/brand";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: BRAND.seo.title,
  description: BRAND.seo.description,
  applicationName: BRAND.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pl_PL", url: BRAND.url, siteName: BRAND.name, title: BRAND.seo.title, description: BRAND.seo.description },
  twitter: { card: "summary_large_image", title: BRAND.seo.title, description: BRAND.seo.description },
  // Only the production deployment is indexed; previews are demos (FORTUNAT S-01, brief §25).
  robots: IS_PRODUCTION ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#fbf7f1", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">
          Przejdź do treści
        </a>
        {/* Tags and the cookie banner only on production: previews measure nothing. */}
        {IS_PRODUCTION ? <AdsScripts /> : null}
        {children}
        {IS_PRODUCTION ? <ConsentBanner /> : null}
      </body>
    </html>
  );
}

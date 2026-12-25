import type { ReactNode } from "react";
import { Tracking } from "@/components/ads/Tracking";
import { Reveal } from "@/components/ui/Reveal";
import { jsonLdScript, siteLd } from "@/lib/seo";
import { DemoBanner } from "./DemoBanner";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileBar } from "./MobileBar";

/** Every page: demo note (previews only), header, content, footer, phone bar, attribution capture, JSON-LD. */
export function PageShell({ children, ld = [], bar = true }: { children: ReactNode; ld?: object[]; bar?: boolean }) {
  return (
    <>
      <DemoBanner />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {bar ? <MobileBar /> : null}
      <Tracking />
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([...siteLd, ...ld]) }} />
    </>
  );
}

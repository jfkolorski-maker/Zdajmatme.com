import type { Metadata } from "next";
import { BRAND, LEGAL, PRICES } from "@/config/brand";

/**
 * Full per-page metadata: title, description, canonical and the link preview (Open Graph / X).
 * Each page sets its own preview – otherwise it inherits the home page's (layout) one.
 * Descriptions carry no year, so they never go out of date in search results.
 */
/** Link preview image (src/app/opengraph-image.jpg). A page's own openGraph replaces the layout's, so each page names it again. */
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "ZdajMatme.com – korepetycje z matematyki online 1:1, Oliwia Siedlec przy biurku" };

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

/** BreadcrumbList for a sub-page: Strona główna › page. Helps Google show the site structure in results. */
export function breadcrumbLd(path: string, name: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: `${BRAND.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${BRAND.url}${path}` },
    ],
  };
}

/** FAQPage from a page's own questions (the same text the visitor sees). */
export function faqLd(items: readonly { q: string; a: string }[]) {
  return { "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}

const ORG_ID = `${BRAND.url}/#org`;
/** Reference to the company described by siteLd (that block is on every page, so the reference always resolves). */
export const ORG_REF = { "@id": ORG_ID };

/** Who runs the site – on every page (PageShell), so search engines and AI assistants read the same facts wherever they land. */
export const siteLd = [
  {
    "@type": "EducationalOrganization",
    "@id": ORG_ID,
    name: BRAND.name,
    alternateName: BRAND.shortName,
    legalName: LEGAL.name,
    url: `${BRAND.url}/`,
    logo: `${BRAND.url}/icon.png`,
    image: `${BRAND.url}${OG_IMAGE.url}`,
    description: BRAND.seo.description,
    telephone: `+48${BRAND.phone.replace(/\D/g, "")}`,
    email: BRAND.email,
    taxID: LEGAL.nip,
    founder: { "@type": "Person", name: BRAND.owner.name, jobTitle: BRAND.owner.role },
    knowsAbout: ["Matematyka", "Egzamin ósmoklasisty", "Matura z matematyki", "Korepetycje online"],
    address: { "@type": "PostalAddress", streetAddress: "ul. Prymasa Augusta Hlonda 10B/10", postalCode: "02-972", addressLocality: "Warszawa", addressCountry: "PL" },
    areaServed: { "@type": "Country", name: "Polska" },
    ...(BRAND.profiles.length ? { sameAs: BRAND.profiles } : {}),
  },
  { "@type": "WebSite", "@id": `${BRAND.url}/#website`, name: BRAND.name, alternateName: BRAND.shortName, url: `${BRAND.url}/`, inLanguage: "pl-PL", publisher: ORG_REF },
];

export const jsonLdScript = (graph: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

/** Service + the 1:1 price list (owner: 110 zł basic, 125 zł extended, 10-lesson pack −10%). */
export function tutoringServiceLd(name: string, serviceType = "Korepetycje z matematyki") {
  return {
    "@type": "Service",
    name,
    serviceType,
    areaServed: { "@type": "Country", name: "Polska" },
    availableChannel: { "@type": "ServiceChannel", name: "Lekcje online na Microsoft Teams" },
    provider: ORG_REF,
    offers: [
      { "@type": "Offer", name: "Lekcja 1-na-1 – poziom podstawowy, 60 min", price: PRICES.basic, priceCurrency: "PLN" },
      { "@type": "Offer", name: "Lekcja 1-na-1 – poziom rozszerzony, 60 min", price: PRICES.extended, priceCurrency: "PLN" },
    ],
  };
}

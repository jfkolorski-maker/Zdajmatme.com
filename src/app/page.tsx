import { PageShell } from "@/components/layout/PageShell";
import { FaqSection, Facts, Founder, Hero, LeadSection, LessonProof, LevelGrid, Opinions, Pricing, Rules, StartSteps } from "@/components/sections/Sections";
import { BRAND, LEGAL, PRICES } from "@/config/brand";
import { FAQ_COMMON } from "@/data/site";
import { faqLd, pageMeta, tutoringServiceLd } from "@/lib/seo";

export const metadata = pageMeta("/", BRAND.seo.title, BRAND.seo.description);

const org = {
  "@type": "EducationalOrganization",
  "@id": `${BRAND.url}/#org`,
  name: BRAND.name,
  url: BRAND.url,
  telephone: `+48${BRAND.phone.replace(/\D/g, "")}`,
  email: BRAND.email,
  image: `${BRAND.url}/opengraph-image.jpg`,
  description: BRAND.seo.description,
  founder: { "@type": "Person", name: BRAND.owner.name },
  knowsAbout: ["Matematyka", "Egzamin ósmoklasisty", "Matura z matematyki", "Korepetycje online"],
  address: { "@type": "PostalAddress", streetAddress: "ul. Prymasa Augusta Hlonda 10B/10", postalCode: "02-972", addressLocality: "Warszawa", addressCountry: "PL" },
  areaServed: { "@type": "Country", name: "Polska" },
  legalName: LEGAL.name,
  taxID: LEGAL.nip,
};

/**
 * Home: parent-first. Order answers the parent's questions in sequence (CUSTOMER_RESEARCH.md §objections):
 * who is this for → what is a lesson really like → how do we start → how much → who is behind it → what others say → rules → FAQ → call me.
 */
export default function HomePage() {
  return (
    <PageShell ld={[org, tutoringServiceLd("Korepetycje z matematyki online 1:1"), faqLd(FAQ_COMMON)]}>
      <Hero
        kicker="Korepetycje z matematyki online · 1:1"
        h1={["Matematyka 1:1 online, ", "w tempie Twojego dziecka", ""]}
        lead={`Lekcje 1:1 na Microsoft Teams: szkoła podstawowa, liceum i technikum na bieżąco w ciągu roku, egzamin ósmoklasisty i matura. Zaczynamy od bezpłatnej, 15-minutowej rozmowy. Potem ${PRICES.basic} zł za 60 minut, rozszerzenie ${PRICES.extended} zł.`}
        placement="home"
      />
      <Facts />
      <LevelGrid tone="sand" />
      <LessonProof />
      <StartSteps tone="cream" />
      <Pricing placement="home_pricing" tone="sand" />
      <Founder tone="cream" />
      <Opinions tone="sand" />
      <Rules tone="cream" />
      <FaqSection tone="sand" />
      <LeadSection placement="home" />
    </PageShell>
  );
}

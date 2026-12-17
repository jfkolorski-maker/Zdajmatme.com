import type { Metadata } from "next";
import { Tracking } from "@/components/ads/Tracking";
import { KorPricing } from "@/components/korepetycje/KorSections";
import { LandingHelp, LandingHero } from "@/components/landing/IntentLanding";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCall } from "@/components/layout/StickyCall";
import { Providers } from "@/components/Providers";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { QuizSection } from "@/components/sections/QuizSection";
import { Results, StartFree, Tutors } from "@/components/sections/StartFree";
import { Testimonials } from "@/components/sections/Testimonials";
import { VideoLesson } from "@/components/sections/VideoLesson";
import { BRAND } from "@/config/brand";
import { START_FAQ } from "@/data/content";
import { SeeAlso } from "@/components/seo/SeoArticle";
import { breadcrumbLd, faqLd, jsonLdScript, pageMeta } from "@/lib/seo";

/** Intent landing for "korepetycje matematyka matura" (Google Ads ad group + SEO). 1:1 lessons only – group courses live on /kurs-maturalny. */
export const metadata: Metadata = pageMeta(
  "/korepetycje-matematyka-matura",
  "Korepetycje z matematyki do matury online – podstawa i rozszerzenie | ZdajMatme.com",
  "Korepetycje z matematyki do matury 1-na-1 online: poziom podstawowy i rozszerzony, zadania maturalne CKE. 110 zł za 60 minut, rozszerzenie 125 zł. Umów pierwszą lekcję.",
);

const HELP = [
  { art: "kor-test", title: "Matura podstawowa", text: "Typowe zadania i pewniaki – żeby spokojnie zdać." },
  { art: "confidence", title: "Matura rozszerzona", text: "Trudniejsze zadania i strategie ich rozwiązywania." },
  { art: "kor-homework", title: "Arkusze CKE", text: "Rozwiązujemy arkusze i omawiamy błędy krok po kroku." },
  { art: "grades", title: "Zaległości z liceum", text: "Uzupełniamy luki z wcześniejszych klas." },
];

const FAQ = [
  {
    q: "Ile kosztuje lekcja przed maturą?",
    a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł na poziomie podstawowym, 125 zł na rozszerzonym. Pakiet 10 lekcji jest tańszy o 10% (990 zł lub 1125 zł). Za lekcje indywidualne rozliczamy się po każdym miesiącu.",
  },
  ...START_FAQ,
  { q: "Czy pomagacie z maturą rozszerzoną?", a: "Tak. Uczymy na obu poziomach – podstawowym i rozszerzonym. Poziom wybierasz w krótkim formularzu poniżej." },
  { q: "Jak wyglądają lekcje online?", a: "Na Microsoft Teams, z wirtualną tablicą – rozwiązujemy zadania razem, tak jakbyśmy siedzieli obok siebie." },
  { q: "Wolę zajęcia w grupie. Macie kurs?", a: "Tak, prowadzimy też kurs maturalny w małej grupie – szczegóły znajdziesz na stronie kursu maturalnego." },
  { q: "Co jeśli muszę odwołać lekcję?", a: "Daj znać najpóźniej 24 godziny wcześniej – przełożymy lekcję indywidualną bezpłatnie na inny termin." },
];

const service = {
  "@type": "Service",
  name: "Korepetycje z matematyki do matury online",
  serviceType: "Korepetycje z matematyki",
  areaServed: { "@type": "Country", name: "Polska" },
  provider: { "@type": "EducationalOrganization", name: BRAND.name, url: BRAND.url },
  offers: [
    { "@type": "Offer", name: "Matura podstawowa – 60 min", price: 110, priceCurrency: "PLN" },
    { "@type": "Offer", name: "Matura rozszerzona – 60 min", price: 125, priceCurrency: "PLN" },
  ],
};

export default function MaturaTutoringPage() {
  return (
    <Providers>
      <Tracking />
      <Header />
      <main>
        <LandingHero
          preset={{ offer: "indiv", stage: "prep" }}
          slug="kmm"
          image="/images/matura-hero.webp"
          kicker="Matura z matematyki · 1-na-1 online"
          title="Korepetycje z matematyki do"
          accent="matury"
          lead="Poziom podstawowy i rozszerzony. Uczymy na zadaniach maturalnych CKE, w tempie ucznia."
          points={["Lekcje 1-na-1", "Podstawa i rozszerzenie", "Online na Teams", "Płatność co miesiąc"]}
        />
        <StartFree placement="kmm" preset={{ offer: "indiv", stage: "prep" }} withForm={false} />
        <Testimonials />
        <LandingHelp
          slug="kmm"
          kicker="Przed maturą"
          title="Z czym pomagamy maturzystom"
          accent={["maturzystom"]}
          lead="Na bezpłatnej rozmowie sprawdzamy, co już umiesz, i układamy plan nauki."
          items={HELP}
        />
        <VideoLesson />
        <Tutors />
        <Results />
        <KorPricing />
        <Faq items={FAQ} lead="Ceny, poziom rozszerzony, lekcje online i odwoływanie zajęć." />
        <QuizSection preset={{ offer: "indiv", stage: "prep" }} />
        <SeeAlso current="/korepetycje-matematyka-matura" />
        <FinalCta preset={{ offer: "indiv", stage: "prep" }} />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([service, breadcrumbLd("/korepetycje-matematyka-matura", "Korepetycje do matury"), faqLd(FAQ)]) }} />
    </Providers>
  );
}

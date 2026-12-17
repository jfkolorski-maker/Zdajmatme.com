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

/** Intent landing for "korepetycje matematyka 8 klasa / egzamin ósmoklasisty" (Google Ads ad group + SEO). 1:1 lessons only. */
export const metadata: Metadata = pageMeta(
  "/korepetycje-matematyka-egzamin-osmoklasisty",
  "Korepetycje z matematyki do egzaminu ósmoklasisty online | ZdajMatme.com",
  "Korepetycje z matematyki dla ucznia 8 klasy, 1-na-1 online: zadania egzaminacyjne CKE i nadrabianie zaległości. 110 zł za 60 minut. Umów pierwszą lekcję.",
);

const HELP = [
  { art: "exam", title: "Zadania egzaminacyjne", text: "Ćwiczymy typowe zadania z egzaminu ósmoklasisty." },
  { art: "grades", title: "Zaległości z klas 4–7", text: "Spokojnie uzupełniamy luki, na których buduje się egzamin." },
  { art: "kor-homework", title: "Bieżąca nauka", text: "Sprawdziany, kartkówki i prace domowe w 8 klasie." },
  { art: "confidence", title: "Mniej stresu", text: "Dziecko idzie na egzamin, wiedząc, co je czeka." },
];

const FAQ = [
  {
    q: "Ile kosztuje lekcja?",
    a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł. Pakiet 10 lekcji jest tańszy o 10% (990 zł). Za lekcje indywidualne rozliczamy się po każdym miesiącu.",
  },
  ...START_FAQ,
  { q: "Jak wyglądają lekcje online?", a: "Na Microsoft Teams, z wirtualną tablicą – rozwiązujemy zadania razem, tak jakbyśmy siedzieli obok siebie." },
  { q: "Jak będę informowany/a o postępach dziecka?", a: "Po każdej serii zajęć dostajesz podsumowanie: postępy, przerobiony materiał i to, nad czym teraz pracujemy." },
  { q: "Macie też kurs w grupie?", a: "Tak, prowadzimy kurs do egzaminu ósmoklasisty w małej grupie – szczegóły znajdziesz na stronie kursu." },
  { q: "Co jeśli musimy odwołać lekcję?", a: "Dajcie znać najpóźniej 24 godziny wcześniej – przełożymy lekcję indywidualną bezpłatnie na inny termin." },
];

const service = {
  "@type": "Service",
  name: "Korepetycje z matematyki do egzaminu ósmoklasisty online",
  serviceType: "Korepetycje z matematyki",
  areaServed: { "@type": "Country", name: "Polska" },
  provider: { "@type": "EducationalOrganization", name: BRAND.name, url: BRAND.url },
  offers: [{ "@type": "Offer", name: "Lekcja 1-na-1 – 60 min", price: 110, priceCurrency: "PLN" }],
};

export default function E8TutoringPage() {
  return (
    <Providers>
      <Tracking />
      <Header />
      <main>
        <LandingHero
          preset={{ offer: "indiv", stage: "e8prep" }}
          slug="kme8"
          image="/images/e8-hero.webp"
          kicker="Egzamin ósmoklasisty · 1-na-1 online"
          title="Korepetycje z matematyki do"
          accent="egzaminu ósmoklasisty"
          lead="Lekcje 1-na-1 dla ucznia 8 klasy. Ćwiczymy zadania egzaminacyjne CKE w tempie dziecka."
          points={["Lekcje 1-na-1", "Zadania jak na egzaminie", "Online na Teams", "Płatność co miesiąc"]}
        />
        <StartFree placement="kme8" preset={{ offer: "indiv", stage: "e8prep" }} withForm={false} />
        <Testimonials />
        <LandingHelp
          slug="kme8"
          kicker="Przed egzaminem"
          title="Z czym pomagamy ósmoklasistom"
          accent={["ósmoklasistom"]}
          lead="Na bezpłatnej rozmowie sprawdzamy, co dziecko już umie, i układamy plan nauki."
          items={HELP}
        />
        <VideoLesson />
        <Tutors />
        <Results />
        <KorPricing />
        <Faq items={FAQ} lead="Ceny, lekcje online, postępy dziecka i odwoływanie zajęć." />
        <QuizSection preset={{ offer: "indiv", stage: "e8prep" }} />
        <SeeAlso current="/korepetycje-matematyka-egzamin-osmoklasisty" />
        <FinalCta preset={{ offer: "indiv", stage: "e8prep" }} />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([service, breadcrumbLd("/korepetycje-matematyka-egzamin-osmoklasisty", "Korepetycje do egzaminu ósmoklasisty"), faqLd(FAQ)]) }} />
    </Providers>
  );
}

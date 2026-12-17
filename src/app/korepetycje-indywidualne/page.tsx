import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Tracking } from "@/components/ads/Tracking";
import { KorForWhom, KorHero, KorPricing, KorWhy } from "@/components/korepetycje/KorSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCall } from "@/components/layout/StickyCall";
import { Providers } from "@/components/Providers";
import { FinalCta } from "@/components/sections/FinalCta";
import { QuizSection } from "@/components/sections/QuizSection";
import { StartFree } from "@/components/sections/StartFree";
import { VideoLesson } from "@/components/sections/VideoLesson";
import { A, SeeAlso, SeoArticle } from "@/components/seo/SeoArticle";
import { BRAND } from "@/config/brand";
import { breadcrumbLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/korepetycje-indywidualne", "Korepetycje z matematyki online 1-na-1 – korepetytor matematyki | ZdajMatme.com", "Korepetycje z matematyki 1-na-1 online – szkoła podstawowa, egzamin ósmoklasisty, liceum i matura. 110 zł za 60 minut, poziom rozszerzony 125 zł. Umów pierwszą lekcję.");

const service = {
  "@type": "Service",
  name: "Korepetycje indywidualne z matematyki online",
  provider: { "@type": "EducationalOrganization", name: BRAND.name, url: BRAND.url },
  offers: [
    { "@type": "Offer", name: "Poziom podstawowy – 60 min", price: 110, priceCurrency: "PLN" },
    { "@type": "Offer", name: "Poziom rozszerzony – 60 min", price: 125, priceCurrency: "PLN" },
    { "@type": "Offer", name: "Pakiet 10 lekcji – poziom podstawowy", price: 990, priceCurrency: "PLN" },
    { "@type": "Offer", name: "Pakiet 10 lekcji – poziom rozszerzony", price: 1125, priceCurrency: "PLN" },
  ],
};

/** Sub-page transferred 1:1 from zdajmatme.com/korepetycje-indywidualne.php (to be reworked later); ends with the quiz + contact. */
export default function KorepetycjePage() {
  return (
    <Providers>
      <Tracking />
      <Header />
      <main>
        <KorHero />
        <StartFree placement="kor" preset={{ offer: "indiv" }} />
        <KorForWhom />
        <VideoLesson />
        <KorWhy />
        <KorPricing />
        <SeoArticle id="kor-article" title="Korepetycje z matematyki online – jak to działa">
          <p>
            Korepetycje z matematyki online to lekcje <strong>1-na-1</strong> z korepetytorem przez internet. W ZdajMatme spotykamy się na{" "}
            <strong>Microsoft Teams</strong>, a zadania rozwiązujemy razem na wirtualnej tablicy – uczeń widzi każdy krok i sam pisze rozwiązania.
            Lekcja trwa 60 minut i kosztuje 110 zł, na poziomie rozszerzonym 125 zł.
          </p>
          <h3>Matematyka online na każdym etapie</h3>
          <ul>
            <li><A href="/korepetycje-matematyka-szkola-podstawowa">szkoła podstawowa, klasy 4–8</A> – zaległości, sprawdziany, prace domowe,</li>
            <li><A href="/korepetycje-matematyka-egzamin-osmoklasisty">egzamin ósmoklasisty</A> – zadania w stylu CKE,</li>
            <li><A href="/korepetycje-matematyka-liceum">liceum i technikum</A> – poziom podstawowy i rozszerzony,</li>
            <li><A href="/korepetycje-matematyka-matura">matura z matematyki</A> – arkusze CKE i strategie rozwiązywania zadań.</li>
          </ul>
          <h3>Dlaczego online</h3>
          <p>
            Bez dojazdów łatwiej o regularne lekcje, a regularność w matematyce daje najwięcej. Uczeń uczy się w swoim pokoju, przy swoim
            biurku, a termin dopasowujemy do planu lekcji. Wystarczy komputer lub tablet z mikrofonem i internetem.
          </p>
          <h3>Jak zacząć</h3>
          <p>
            Wypełnij krótki formularz poniżej albo zadzwoń: {BRAND.phone}. Oddzwonimy, zapytamy o klasę, poziom i cel nauki, i ustalimy termin
            pierwszej lekcji. Wszystkie ceny są w <A href="/cennik">cenniku</A>. Uczymy też fizyki, chemii i biologii – zobacz{" "}
            <A href="/korepetycje-online">korepetycje online</A>.
          </p>
        </SeoArticle>
        <QuizSection preset={{ offer: "indiv" }} />
        <SeeAlso current="/korepetycje-indywidualne" />
        <FinalCta preset={{ offer: "indiv" }} />
      </main>
      <Footer />
      <StickyCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([service, breadcrumbLd("/korepetycje-indywidualne", "Korepetycje z matematyki online")]) }} />
    </Providers>
  );
}

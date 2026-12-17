import type { Metadata } from "next";
import { A } from "@/components/seo/SeoArticle";
import { OfferPage } from "@/components/seo/OfferPage";
import { LEGAL } from "@/config/brand";
import { pageMeta, tutoringServiceLd } from "@/lib/seo";

const PATH = "/korepetycje-matematyka-warszawa";

/**
 * SEO page for "korepetycje matematyka Warszawa". Honest: the company is based in Warsaw, lessons are online only
 * (no home visits are offered – do not add them without the owner's confirmation).
 */
export const metadata: Metadata = pageMeta(
  PATH,
  "Korepetycje z matematyki Warszawa – lekcje online 1-na-1 | ZdajMatme.com",
  "Korepetycje z matematyki dla uczniów z Warszawy – lekcje online 1-na-1, bez dojazdów. Szkoła podstawowa, egzamin ósmoklasisty, liceum i matura. Od 110 zł za 60 minut.",
);

const FAQ = [
  { q: "Czy przyjeżdżacie do domu ucznia?", a: "Nie. Wszystkie lekcje odbywają się online na Microsoft Teams. Dzięki temu nie tracicie czasu na dojazdy po Warszawie, a termin łatwiej dopasować do planu lekcji." },
  { q: "Ile kosztuje lekcja?", a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł, na poziomie rozszerzonym 125 zł. Pakiet 10 lekcji jest tańszy o 10%." },
  { q: "Gdzie jest wasza firma?", a: `Operatorem ZdajMatme.com jest ${LEGAL.shortName} z siedzibą w Warszawie (${LEGAL.address}). To adres rejestrowy – nie prowadzimy tam zajęć stacjonarnych.` },
  { q: "W jakich godzinach można się z wami skontaktować?", a: "Telefony odbieramy od 9:00 do 20:00. Możesz też zostawić zgłoszenie w formularzu – oddzwonimy." },
  { q: "Co jeśli muszę odwołać lekcję?", a: "Daj znać najpóźniej 24 godziny wcześniej – przełożymy lekcję bezpłatnie na inny termin." },
];

export default function WarszawaPage() {
  return (
    <OfferPage
      path={PATH}
      crumb="Korepetycje z matematyki – Warszawa"
      service={{ ...tutoringServiceLd("Korepetycje z matematyki online dla uczniów z Warszawy"), areaServed: [{ "@type": "City", name: "Warszawa" }, { "@type": "Country", name: "Polska" }] }}
      faq={FAQ}
      preset={{ offer: "indiv" }}
      hero={{
        slug: "kwa",
        image: "/images/kor-hero.webp",
        kicker: "Warszawa · lekcje online 1-na-1",
        title: "Korepetycje z matematyki",
        accent: "w Warszawie",
        lead: "Jesteśmy firmą z Warszawy i uczymy online – bez dojazdów i korków, w terminie, który pasuje do planu lekcji.",
        points: ["Lekcje 1-na-1", "Bez dojazdów", "Online na Teams", "Płatność co miesiąc"],
      }}
      help={{
        slug: "kwa",
        kicker: "Dla uczniów z Warszawy",
        title: "Z czym pomagamy",
        accent: ["pomagamy"],
        lead: "Na bezpłatnej 15-minutowej rozmowie sprawdzamy, co uczeń już umie, i ustalamy plan.",
        items: [
          { art: "sp48", title: "Szkoła podstawowa", text: "Klasy 4–8: zaległości, sprawdziany, prace domowe." },
          { art: "exam", title: "Egzamin ósmoklasisty", text: "Typowe zadania egzaminacyjne CKE." },
          { art: "lobasic", title: "Liceum i technikum", text: "Poziom podstawowy i rozszerzony." },
          { art: "prep", title: "Matura", text: "Arkusze CKE i strategie rozwiązywania zadań." },
        ],
      }}
      article={{
        title: "Korepetycje z matematyki dla uczniów z Warszawy – online",
        body: (
          <>
            <p>
              Szukasz korepetycji z matematyki w Warszawie? W dużym mieście dojazd na zajęcia potrafi zająć więcej czasu niż sama lekcja.
              Dlatego w ZdajMatme uczymy <strong>online, 1-na-1</strong>: uczeń łączy się z domu przez Microsoft Teams, a zadania rozwiązujemy
              razem na wirtualnej tablicy. Bez korków, bez szukania parkingu i bez dodatkowej godziny w drodze.
            </p>
            <h3>Dla kogo</h3>
            <ul>
              <li>uczniowie szkół podstawowych, klasy 4–8 – <A href="/korepetycje-matematyka-szkola-podstawowa">więcej o lekcjach dla podstawówki</A>,</li>
              <li>ósmoklasiści przed egzaminem – <A href="/korepetycje-matematyka-egzamin-osmoklasisty">korepetycje do egzaminu ósmoklasisty</A>,</li>
              <li>uczniowie liceów i techników – <A href="/korepetycje-matematyka-liceum">matematyka w liceum</A>,</li>
              <li>maturzyści – <A href="/korepetycje-matematyka-matura">korepetycje do matury</A>.</li>
            </ul>
            <h3>Ile to kosztuje</h3>
            <p>
              Lekcja trwa 60 minut i kosztuje <strong>110 zł</strong>, na poziomie rozszerzonym <strong>125 zł</strong>. Pakiet 10 lekcji jest tańszy o 10%.
              Rozliczamy się po każdym miesiącu. Pełny <A href="/cennik">cennik</A> obejmuje też kursy w małych grupach.
            </p>
            <h3>Kim jesteśmy</h3>
            <p>
              ZdajMatme.com prowadzi {LEGAL.shortName} z siedzibą w Warszawie. Szkołę założyła Oliwia Siedlec – więcej o nas na stronie{" "}
              <A href="/o-nas">O nas</A>. Uczymy online, więc z naszych lekcji korzystają też uczniowie spoza Warszawy.
            </p>
          </>
        ),
      }}
    />
  );
}

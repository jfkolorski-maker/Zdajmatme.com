import type { Metadata } from "next";
import { A } from "@/components/seo/SeoArticle";
import { OfferPage } from "@/components/seo/OfferPage";
import { COURSES } from "@/data/courses";
import { pageMeta, tutoringServiceLd } from "@/lib/seo";

const PATH = "/cennik";

/** SEO page for "korepetycje matematyka cena / ile kosztują korepetycje". Prices only from the site (owner's price list). */
export const metadata: Metadata = pageMeta(
  PATH,
  "Cennik – ile kosztują korepetycje z matematyki online | ZdajMatme",
  "Korepetycje z matematyki online 1:1: 110 zł za 60 minut, rozszerzenie 125 zł, pakiet 10 lekcji 10% taniej. Ceny kursów do egzaminu ósmoklasisty i matury.",
);

const FAQ = [
  { q: "Ile kosztuje lekcja korepetycji z matematyki?", a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł na poziomie podstawowym (także szkoła podstawowa i egzamin ósmoklasisty) oraz 125 zł na poziomie rozszerzonym." },
  { q: "Czy jest taniej przy większej liczbie lekcji?", a: "Tak. Pakiet 10 lekcji jest tańszy o 10%: 990 zł na poziomie podstawowym i 1125 zł na rozszerzonym." },
  { q: "Kiedy się płaci?", a: "Za lekcje indywidualne rozliczamy się po każdym miesiącu. Kursy grupowe można opłacić jednorazowo (taniej) lub w trakcie kursu." },
  { q: "Ile kosztują fizyka, chemia i biologia?", a: "Tyle samo co matematyka: 110 zł za 60 minut, na poziomie rozszerzonym 125 zł." },
  { q: "Co jeśli muszę odwołać lekcję?", a: "Daj znać najpóźniej 24 godziny wcześniej – przełożymy lekcję indywidualną bezpłatnie na inny termin." },
];

export default function CennikPage() {
  return (
    <OfferPage
      path={PATH}
      crumb="Cennik"
      service={tutoringServiceLd("Korepetycje z matematyki online 1-na-1 – cennik")}
      faq={FAQ}
      hero={{
        slug: "cen",
        image: "/images/oferta-korepetycje.webp",
        kicker: "Cennik · korepetycje i kursy",
        title: "Ile kosztują korepetycje z",
        accent: "matematyki",
        lead: "Jedna lekcja 1-na-1 to 60 minut. Płacisz po każdym miesiącu, bez opłat wpisowych.",
        points: ["110 zł / 60 min", "Rozszerzenie 125 zł", "Pakiet 10 lekcji −10%", "Płatność co miesiąc"],
      }}
      help={{
        slug: "cen",
        kicker: "W cenie lekcji",
        title: "Co dostajesz w cenie",
        accent: ["w cenie"],
        lead: "Cena jest ta sama na każdym etapie poziomu podstawowego – od klasy 4 po maturę podstawową.",
        items: [
          { art: "indiv", title: "60 minut 1-na-1", text: "Cała lekcja tylko dla jednego ucznia." },
          { art: "kor-homework", title: "Wirtualna tablica", text: "Zadania rozwiązujemy razem na Teams." },
          { art: "grades", title: "Podsumowania", text: "Po każdej serii zajęć – co przerobiliśmy i co dalej." },
          { art: "regular", title: "Elastyczne terminy", text: "Lekcję przełożysz bezpłatnie, jeśli dasz znać 24 h wcześniej." },
        ],
      }}
      article={{
        title: "Cennik korepetycji i kursów z matematyki",
        body: (
          <>
            <h3>Korepetycje indywidualne 1-na-1 (online)</h3>
            <table>
              <thead>
                <tr><th scope="col">Poziom</th><th scope="col">1 lekcja (60 min)</th><th scope="col">Pakiet 10 lekcji</th></tr>
              </thead>
              <tbody>
                <tr><td>Szkoła podstawowa, egzamin ósmoklasisty, liceum i matura – poziom podstawowy</td><td>110 zł</td><td>990 zł</td></tr>
                <tr><td>Liceum i matura – poziom rozszerzony</td><td>125 zł</td><td>1125 zł</td></tr>
              </tbody>
            </table>
            <p>Fizyka, chemia i biologia kosztują tyle samo. Za lekcje indywidualne rozliczamy się po każdym miesiącu.</p>
            <h3>Kursy w małej grupie (online)</h3>
            <table>
              <thead>
                <tr><th scope="col">Kurs</th><th scope="col">Zajęcia</th><th scope="col">Cena</th></tr>
              </thead>
              <tbody>
                <tr><td><A href="/kurs-osmoklasisty">{COURSES.e8.name}</A></td><td>{COURSES.e8.length}</td><td>{COURSES.e8.lesson} lub {COURSES.e8.full}</td></tr>
                <tr><td><A href="/kurs-maturalny">{COURSES["matura-basic"].name}</A></td><td>{COURSES["matura-basic"].length}</td><td>{COURSES["matura-basic"].lesson} lub {COURSES["matura-basic"].full}</td></tr>
                <tr><td><A href="/kurs-maturalny">{COURSES["matura-extended"].name}</A></td><td>{COURSES["matura-extended"].length}</td><td>{COURSES["matura-extended"].lesson} lub {COURSES["matura-extended"].full}</td></tr>
              </tbody>
            </table>
            <h3>Korepetycje czy kurs?</h3>
            <p>
              Lekcje 1-na-1 są najlepsze, gdy uczeń ma konkretne zaległości albo potrzebuje tempa dopasowanego do siebie. Kurs w małej
              grupie jest tańszy za godzinę i prowadzi przez cały materiał egzaminu krok po kroku. Nie wiesz, co wybrać? Zadzwoń albo
              wypełnij krótki formularz poniżej – doradzimy. Więcej o lekcjach: <A href="/korepetycje-indywidualne">korepetycje z matematyki online</A>. Porównanie z cenami w Polsce: <A href="/poradnik/ile-kosztuja-korepetycje-z-matematyki">ile kosztują korepetycje z matematyki</A>.
            </p>
          </>
        ),
      }}
    />
  );
}

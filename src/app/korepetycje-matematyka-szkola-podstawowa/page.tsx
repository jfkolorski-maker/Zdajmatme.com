import type { Metadata } from "next";
import { A } from "@/components/seo/SeoArticle";
import { OfferPage } from "@/components/seo/OfferPage";
import { pageMeta, tutoringServiceLd } from "@/lib/seo";

const PATH = "/korepetycje-matematyka-szkola-podstawowa";

/** SEO page for "korepetycje matematyka szkoła podstawowa" (grades 4–8). */
export const metadata: Metadata = pageMeta(
  PATH,
  "Korepetycje z matematyki – szkoła podstawowa, klasy 4–8, online | ZdajMatme.com",
  "Korepetycje z matematyki online 1-na-1 dla uczniów klas 4–8: ułamki, procenty, równania, geometria i zaległości. 110 zł za 60 minut. Umów pierwszą lekcję.",
);

const FAQ = [
  { q: "Od której klasy uczycie?", a: "Prowadzimy korepetycje z matematyki dla uczniów klas 4–8 szkoły podstawowej, a także dla liceum, technikum i maturzystów." },
  { q: "Ile kosztuje lekcja?", a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł. Pakiet 10 lekcji jest tańszy o 10% (990 zł). Za lekcje indywidualne rozliczamy się po każdym miesiącu." },
  { q: "Czy młodsze dziecko poradzi sobie z lekcją online?", a: "Zwykle tak. Zajęcia odbywają się na Microsoft Teams z wirtualną tablicą, a rodzic pomaga tylko przy pierwszym połączeniu." },
  { q: "Jak będę informowany/a o postępach dziecka?", a: "Po każdej serii zajęć dostajesz podsumowanie: postępy, przerobiony materiał i to, nad czym teraz pracujemy." },
  { q: "Co jeśli musimy odwołać lekcję?", a: "Dajcie znać najpóźniej 24 godziny wcześniej – przełożymy lekcję bezpłatnie na inny termin." },
];

export default function SzkolaPodstawowaPage() {
  return (
    <OfferPage
      path={PATH}
      crumb="Matematyka – szkoła podstawowa"
      service={tutoringServiceLd("Korepetycje z matematyki dla szkoły podstawowej (klasy 4–8) online")}
      faq={FAQ}
      preset={{ offer: "indiv", stage: "sp48" }}
      hero={{
        slug: "ksp",
        image: "/images/kor-uczen.webp",
        kicker: "Szkoła podstawowa · klasy 4–8",
        title: "Korepetycje z matematyki dla",
        accent: "szkoły podstawowej",
        lead: "Lekcje 1-na-1 online w tempie dziecka. Nadrabiamy zaległości i przygotowujemy do sprawdzianów.",
        points: ["Lekcje 1-na-1", "Klasy 4–8", "Online na Teams", "Podsumowania dla rodzica"],
      }}
      help={{
        slug: "ksp",
        kicker: "Klasy 4–8",
        title: "Z czym pomagamy w podstawówce",
        accent: ["podstawówce"],
        lead: "Najpierw sprawdzamy, gdzie są luki, potem budujemy na tym, co dziecko już umie.",
        items: [
          { art: "grades", title: "Zaległości", text: "Ułamki, procenty, działania – podstawy, na których buduje się dalsza nauka." },
          { art: "kor-test", title: "Sprawdziany i kartkówki", text: "Przygotowanie do bieżących sprawdzianów w szkole." },
          { art: "kor-homework", title: "Prace domowe", text: "Tłumaczymy, zamiast rozwiązywać za ucznia." },
          { art: "confidence", title: "Pewność siebie", text: "Mniej stresu przy tablicy i na klasówce." },
        ],
      }}
      article={{
        title: "Matematyka w szkole podstawowej – kiedy warto zacząć korepetycje",
        body: (
          <>
            <p>
              W klasach 4–8 matematyka szybko przyspiesza: pojawiają się ułamki, procenty, równania, potęgi i coraz więcej geometrii. Jeśli
              uczeń nie zrozumie jednego działu, kolejne zaczynają się sypać. Dlatego najlepiej reagować wcześnie – zanim słaba ocena
              zamieni się w przekonanie, że „matematyka nie jest dla mnie”.
            </p>
            <h3>Sygnały, że dziecku przyda się pomoc</h3>
            <ul>
              <li>kolejne słabe oceny ze sprawdzianów, mimo że dziecko się uczy,</li>
              <li>prace domowe z matematyki trwają bardzo długo albo kończą się kłótnią,</li>
              <li>dziecko mówi, że „nic nie rozumie” z lekcji,</li>
              <li>zbliża się <A href="/korepetycje-matematyka-egzamin-osmoklasisty">egzamin ósmoklasisty</A>, a zaległości są z klas 4–7.</li>
            </ul>
            <h3>Jak uczymy</h3>
            <p>
              Lekcje są <strong>1-na-1 online</strong> na Microsoft Teams i trwają 60 minut. Uczeń i nauczyciel piszą na tej samej wirtualnej tablicy,
              więc widać każdy krok rozwiązania. Tłumaczymy na przykładach, w tempie dziecka, i wracamy do tematów, które sprawiają kłopot.
              Po każdej serii zajęć rodzic dostaje krótkie podsumowanie postępów.
            </p>
            <h3>Cena</h3>
            <p>
              Lekcja kosztuje <strong>110 zł za 60 minut</strong>, pakiet 10 lekcji 990 zł. Rozliczamy się po każdym miesiącu. Szczegóły w{" "}
              <A href="/cennik">cenniku</A>.
            </p>
          </>
        ),
      }}
    />
  );
}

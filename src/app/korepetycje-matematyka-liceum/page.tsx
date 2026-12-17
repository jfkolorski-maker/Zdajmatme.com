import type { Metadata } from "next";
import { A } from "@/components/seo/SeoArticle";
import { OfferPage } from "@/components/seo/OfferPage";
import { pageMeta, tutoringServiceLd } from "@/lib/seo";

const PATH = "/korepetycje-matematyka-liceum";

/** SEO page for "korepetycje matematyka liceum / technikum / rozszerzona". */
export const metadata: Metadata = pageMeta(
  PATH,
  "Korepetycje z matematyki – liceum i technikum, podstawa i rozszerzenie | ZdajMatme.com",
  "Korepetycje z matematyki online 1-na-1 dla liceum i technikum: poziom podstawowy i rozszerzony, zaległości, sprawdziany, przygotowanie do matury. Od 110 zł za 60 minut.",
);

const FAQ = [
  { q: "Ile kosztuje lekcja dla ucznia liceum?", a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł na poziomie podstawowym, 125 zł na rozszerzonym. Pakiet 10 lekcji jest tańszy o 10% (990 zł lub 1125 zł)." },
  { q: "Czy uczycie matematyki rozszerzonej?", a: "Tak. Uczymy na obu poziomach – podstawowym i rozszerzonym – w liceum i technikum." },
  { q: "Czy pomagacie też z bieżącym materiałem, nie tylko z maturą?", a: "Tak. Pracujemy z tym, co jest teraz w szkole: sprawdziany, kartkówki, zaległości z wcześniejszych klas." },
  { q: "Jak wyglądają lekcje online?", a: "Na Microsoft Teams, z wirtualną tablicą – rozwiązujemy zadania razem, tak jakbyśmy siedzieli obok siebie." },
  { q: "Co jeśli muszę odwołać lekcję?", a: "Daj znać najpóźniej 24 godziny wcześniej – przełożymy lekcję bezpłatnie na inny termin." },
];

export default function LiceumPage() {
  return (
    <OfferPage
      path={PATH}
      crumb="Matematyka – liceum i technikum"
      service={tutoringServiceLd("Korepetycje z matematyki dla liceum i technikum online")}
      faq={FAQ}
      preset={{ offer: "indiv" }}
      hero={{
        slug: "klo",
        image: "/images/matura-hero.webp",
        kicker: "Liceum i technikum · 1-na-1 online",
        title: "Korepetycje z matematyki dla",
        accent: "liceum i technikum",
        lead: "Poziom podstawowy i rozszerzony. Bieżący materiał, zaległości i spokojne przygotowanie do matury.",
        points: ["Lekcje 1-na-1", "Podstawa i rozszerzenie", "Online na Teams", "Płatność co miesiąc"],
      }}
      help={{
        slug: "klo",
        kicker: "Szkoła średnia",
        title: "Z czym pomagamy w liceum",
        accent: ["liceum"],
        lead: "Pracujemy z tym, co jest teraz w szkole, i z tym, co będzie na maturze.",
        items: [
          { art: "kor-test", title: "Sprawdziany", text: "Funkcje, ciągi, trygonometria, geometria – przed klasówką." },
          { art: "confidence", title: "Poziom rozszerzony", text: "Trudniejsze zadania i dowody krok po kroku." },
          { art: "grades", title: "Zaległości", text: "Uzupełniamy luki z wcześniejszych klas." },
          { art: "exam", title: "Matura", text: "Zadania maturalne CKE na poziomie podstawowym i rozszerzonym." },
        ],
      }}
      article={{
        title: "Korepetycje z matematyki w liceum i technikum",
        body: (
          <>
            <p>
              W szkole średniej matematyka zmienia się z liczenia w myślenie: funkcje, ciągi, trygonometria, planimetria i stereometria,
              rachunek prawdopodobieństwa, a na poziomie rozszerzonym także dowody i pochodne. Kto nie nadąża w pierwszej klasie, ten
              w drugiej i trzeciej ma coraz trudniej – a matura z matematyki jest obowiązkowa.
            </p>
            <h3>Poziom podstawowy czy rozszerzony</h3>
            <p>
              Uczymy na obu poziomach. Na podstawowym skupiamy się na zrozumieniu i pewnym rozwiązywaniu typowych zadań. Na rozszerzonym
              ćwiczymy trudniejsze zadania, strategie i zapis rozwiązań tak, jak oczekuje egzaminator. Lekcja na poziomie podstawowym kosztuje
              <strong> 110 zł</strong>, na rozszerzonym <strong>125 zł</strong> za 60 minut.
            </p>
            <h3>Jak wygląda współpraca</h3>
            <ol>
              <li>Po zgłoszeniu oddzwaniamy na bezpłatną 15-minutową rozmowę z korepetytorem: sprawdzamy, co uczeń umie, i układamy plan na najbliższe tygodnie.</li>
              <li>Spotykamy się regularnie na Microsoft Teams i pracujemy na wirtualnej tablicy.</li>
              <li>Rozliczamy się po każdym miesiącu; pakiet 10 lekcji jest tańszy o 10%.</li>
              <li>Jeśli korepetytor nie pasuje uczniowi, bezpłatnie zmieniamy go na innego.</li>
            </ol>
            <p>
              Jeśli uczeń jest w klasie maturalnej, zajrzyj na stronę <A href="/korepetycje-matematyka-matura">korepetycji do matury z matematyki</A>.
              Wolisz zajęcia w grupie? Mamy też <A href="/kurs-maturalny">kurs maturalny</A>.
            </p>
          </>
        ),
      }}
    />
  );
}

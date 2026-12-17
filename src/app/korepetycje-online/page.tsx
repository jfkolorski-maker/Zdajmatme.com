import type { Metadata } from "next";
import { A } from "@/components/seo/SeoArticle";
import { OfferPage } from "@/components/seo/OfferPage";
import { pageMeta, tutoringServiceLd } from "@/lib/seo";

const PATH = "/korepetycje-online";

/** SEO page for "korepetycje online" (all subjects we teach: maths first, physics, chemistry, biology). */
export const metadata: Metadata = pageMeta(
  PATH,
  "Korepetycje online 1-na-1 – matematyka, fizyka, chemia, biologia | ZdajMatme.com",
  "Korepetycje online 1-na-1 na Microsoft Teams: matematyka, fizyka, chemia i biologia – szkoła podstawowa, liceum, egzamin ósmoklasisty i matura. 110 zł za 60 minut.",
);

const FAQ = [
  { q: "Ile kosztują korepetycje online?", a: "Lekcja 1-na-1 trwa 60 minut i kosztuje 110 zł, na poziomie rozszerzonym 125 zł. Pakiet 10 lekcji jest tańszy o 10%. Za lekcje indywidualne rozliczamy się po każdym miesiącu." },
  { q: "Jakich przedmiotów uczycie?", a: "Przede wszystkim matematyki – od szkoły podstawowej po maturę rozszerzoną. Prowadzimy też korepetycje online z fizyki, chemii i biologii, w tej samej cenie." },
  { q: "Czego potrzebuję do lekcji online?", a: "Komputera lub tabletu z internetem i mikrofonem. Zajęcia odbywają się na Microsoft Teams – link dostajesz przed lekcją, nie trzeba nic kupować." },
  { q: "Czy korepetycje online są tak samo skuteczne jak na żywo?", a: "Pracujemy na wirtualnej tablicy, na której uczeń i nauczyciel piszą jednocześnie – jak przy jednym biurku. Odpada dojazd, więc łatwiej o regularne lekcje." },
  { q: "Co jeśli muszę odwołać lekcję?", a: "Daj znać najpóźniej 24 godziny wcześniej – przełożymy lekcję bezpłatnie na inny termin." },
];

export default function KorepetycjeOnlinePage() {
  return (
    <OfferPage
      path={PATH}
      crumb="Korepetycje online"
      service={tutoringServiceLd("Korepetycje online 1-na-1", "Korepetycje")}
      faq={FAQ}
      hero={{
        slug: "kon",
        image: "/images/kor-hero.webp",
        kicker: "Lekcje 1-na-1 · Microsoft Teams",
        title: "Korepetycje",
        accent: "online",
        lead: "Matematyka od szkoły podstawowej po maturę rozszerzoną. Uczymy też fizyki, chemii i biologii.",
        points: ["Lekcje 1-na-1", "Bez dojazdów", "Wirtualna tablica", "Płatność co miesiąc"],
      }}
      help={{
        slug: "kon",
        kicker: "Z czym pomagamy",
        title: "Korepetycje online na każdym etapie",
        accent: ["każdym", "etapie"],
        lead: "Na bezpłatnej 15-minutowej rozmowie sprawdzamy, co uczeń już umie, i ustalamy plan.",
        items: [
          { art: "math", title: "Matematyka", text: "Szkoła podstawowa, liceum, technikum, matura podstawowa i rozszerzona." },
          { art: "exam", title: "Egzaminy", text: "Egzamin ósmoklasisty i matura – zadania w stylu CKE." },
          { art: "science", title: "Fizyka, chemia, biologia", text: "Korepetycje 1-na-1 online w tej samej cenie." },
          { art: "grades", title: "Zaległości", text: "Spokojnie uzupełniamy luki z wcześniejszych klas." },
        ],
      }}
      article={{
        title: "Jak wyglądają korepetycje online w ZdajMatme",
        body: (
          <>
            <p>
              Korepetycje online to lekcje 1-na-1 przez internet: uczeń i nauczyciel widzą się i słyszą, a zadania rozwiązują razem na
              wirtualnej tablicy. W ZdajMatme lekcje odbywają się na <strong>Microsoft Teams</strong> i trwają <strong>60 minut</strong>.
              Uczeń nie traci czasu na dojazdy, a rodzic nie musi organizować popołudnia wokół korepetycji.
            </p>
            <h3>Dla kogo są nasze korepetycje online</h3>
            <ul>
              <li>dla uczniów szkoły podstawowej (klasy 4–8), którym matematyka zaczyna sprawiać kłopot – <A href="/korepetycje-matematyka-szkola-podstawowa">matematyka w szkole podstawowej</A>,</li>
              <li>dla ósmoklasistów przed egzaminem – <A href="/korepetycje-matematyka-egzamin-osmoklasisty">korepetycje do egzaminu ósmoklasisty</A>,</li>
              <li>dla uczniów liceum i technikum, na poziomie podstawowym i rozszerzonym – <A href="/korepetycje-matematyka-liceum">matematyka w liceum</A>,</li>
              <li>dla maturzystów – <A href="/korepetycje-matematyka-matura">korepetycje do matury z matematyki</A>,</li>
              <li>dla uczniów, którzy potrzebują pomocy z fizyki, chemii lub biologii.</li>
            </ul>
            <h3>Jak zacząć</h3>
            <ol>
              <li>Wypełniasz krótki formularz poniżej albo dzwonisz.</li>
              <li>Oddzwaniamy na bezpłatną 15-minutową rozmowę z korepetytorem: sprawdzamy, co uczeń już umie, i planujemy zajęcia.</li>
              <li>Ustalamy termin lekcji. Jeśli korepetytor nie pasuje, bezpłatnie zmieniamy go na innego.</li>
              <li>Po każdej serii zajęć rodzic dostaje krótkie podsumowanie postępów.</li>
            </ol>
            <h3>Ile kosztują korepetycje online</h3>
            <p>
              Lekcja 1-na-1 kosztuje <strong>110 zł za 60 minut</strong>, a na poziomie rozszerzonym <strong>125 zł</strong>. Pakiet 10 lekcji jest tańszy o
              10%. Za lekcje indywidualne rozliczamy się po każdym miesiącu. Wszystkie ceny, także kursów w grupie, są w <A href="/cennik">cenniku</A>.
            </p>
            <h3>Online w całej Polsce</h3>
            <p>
              Firma ma siedzibę w Warszawie, ale uczymy online, więc miejsce zamieszkania nie ma znaczenia. Liczy się stabilny internet
              i spokojne miejsce do nauki.
            </p>
          </>
        ),
      }}
    />
  );
}

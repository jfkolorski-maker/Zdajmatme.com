import type { Metadata } from "next";
import { GuideShell } from "@/components/poradnik/GuideShell";
import { A } from "@/components/seo/SeoArticle";
import { PRICES } from "@/config/brand";
import { guideBySlug } from "@/data/poradnik";
import { pageMeta } from "@/lib/seo";

const G = guideBySlug("ile-kosztuja-korepetycje-z-matematyki");
/** Market prices: e-korepetycje.net report, data of 17.07.2026, licence CC BY 4.0 (checked 25.12.2026). Asking prices, not transactions. */
const REPORT = "https://www.e-korepetycje.net/raport-z-cen-korepetycji";

export const metadata: Metadata = { ...pageMeta(`/poradnik/${G.slug}`, `${G.title} | ZdajMatme`, G.description), openGraph: { ...pageMeta(`/poradnik/${G.slug}`, G.title, G.description).openGraph, type: "article" } };

const FAQ = [
  { q: "Ile kosztuje godzina korepetycji z matematyki?", a: "Średnia z ogłoszeń w Polsce to 66,59 zł za 60 minut, a połowa ofert mieści się między 50 a 80 zł (raport e-korepetycje.net, lipiec 2026)." },
  { q: "Ile kosztują korepetycje z matematyki w ZdajMatme?", a: `${PRICES.basic} zł za ${PRICES.minutes} minut 1-na-1 online, a na poziomie rozszerzonym ${PRICES.extended} zł. Pakiet 10 lekcji kosztuje ${PRICES.pack10.basic} zł lub ${PRICES.pack10.extended} zł na rozszerzeniu.` },
  { q: "Czy korepetycje online są tańsze niż stacjonarne?", a: "Niekoniecznie. W ogłoszeniach korepetytorzy uczący tylko online podają średnio 61,89 zł, a uczący tylko stacjonarnie 59,83 zł. Online odpada za to dojazd." },
];

export default function CenyKorepetycjiPage() {
  return (
    <GuideShell
      guide={G}
      faq={FAQ}
      cta={{
        href: "/cennik",
        title: "Zobacz nasz pełny cennik",
        text: `Lekcja 1-na-1 online: ${PRICES.basic} zł za ${PRICES.minutes} minut, rozszerzenie ${PRICES.extended} zł. Zaczynamy od bezpłatnej, 15-minutowej rozmowy.`,
        label: "Cennik ZdajMatme",
      }}
    >
      <p>
        Korepetycje z matematyki kosztują w Polsce średnio <strong>66,59 zł za 60 minut</strong>, a połowa ogłoszeń mieści się między 50 a 80 zł. To
        ceny z ogłoszeń korepetytorów z lipca 2026. Szkoły korepetycji, takie jak nasza, są często droższe: u nas lekcja kosztuje {PRICES.basic} zł, a na
        poziomie rozszerzonym {PRICES.extended} zł. Poniżej wyjaśniamy, skąd biorą się różnice i jak policzyć koszt miesiąca.
      </p>

      <h2 className="t-h3">Średnie ceny według poziomu i formy</h2>
      <table>
        <thead>
          <tr><th scope="col">Rodzaj lekcji (60 min)</th><th scope="col">Średnia cena</th></tr>
        </thead>
        <tbody>
          <tr><td>Szkoła podstawowa i egzamin ósmoklasisty</td><td>53 zł</td></tr>
          <tr><td>Liceum i matura</td><td>66 zł</td></tr>
          <tr><td>Studia</td><td>91 zł</td></tr>
          <tr><td>Tylko online (wszystkie poziomy)</td><td>61,89 zł</td></tr>
          <tr><td>Tylko stacjonarnie (wszystkie poziomy)</td><td>59,83 zł</td></tr>
          <tr><td>Warszawa (wszystkie poziomy)</td><td>76,36 zł</td></tr>
        </tbody>
      </table>
      <p>
        Źródło: <a href={REPORT} rel="noopener">raport cen korepetycji 2026, e-korepetycje.net</a> (35 297 ogłoszeń z matematyki, stan na 17 lipca 2026, licencja CC
        BY 4.0). To ceny podawane w ogłoszeniach, a nie kwoty faktycznie zapłacone.
      </p>

      <h2 className="t-h3">Skąd różnice w cenie</h2>
      <ul>
        <li><strong>Kto uczy.</strong> Student zwykle bierze mniej niż nauczyciel z doświadczeniem albo egzaminator.</li>
        <li><strong>Poziom.</strong> Matura rozszerzona i studia są droższe niż bieżący materiał ze szkoły podstawowej.</li>
        <li><strong>Prywatnie czy przez szkołę.</strong> Szkoła dobiera korepetytora do ucznia i zmienia go, gdy nie pasuje. Ta obsługa jest wliczona w cenę.</li>
        <li><strong>Długość lekcji.</strong> Część ofert to 45, 50 albo 55 minut. Zawsze przelicz cenę na 60 minut.</li>
      </ul>

      <h2 className="t-h3">Ile to wychodzi miesięcznie</h2>
      <p>Przy jednej lekcji w tygodniu, czyli około 4 lekcjach w miesiącu:</p>
      <table>
        <thead>
          <tr><th scope="col">Cena lekcji</th><th scope="col">4 lekcje</th><th scope="col">8 lekcji</th></tr>
        </thead>
        <tbody>
          <tr><td>50 zł</td><td>200 zł</td><td>400 zł</td></tr>
          <tr><td>80 zł</td><td>320 zł</td><td>640 zł</td></tr>
          <tr><td>{PRICES.basic} zł (ZdajMatme, poziom podstawowy)</td><td>{PRICES.basic * 4} zł</td><td>{PRICES.basic * 8} zł</td></tr>
          <tr><td>{PRICES.extended} zł (ZdajMatme, poziom rozszerzony)</td><td>{PRICES.extended * 4} zł</td><td>{PRICES.extended * 8} zł</td></tr>
        </tbody>
      </table>

      <h2 className="t-h3">Co jest w cenie w ZdajMatme</h2>
      <ul>
        <li>pełne 60 minut, jeden uczeń i jeden korepetytor, na wspólnej tablicy w Microsoft Teams,</li>
        <li>bezpłatna, 15-minutowa rozmowa z korepetytorem przed pierwszą lekcją,</li>
        <li>zadania do utrwalenia po lekcji i informacje o postępach dla rodzica,</li>
        <li>bezpłatna zmiana korepetytora i bezpłatne przełożenie lekcji zgłoszone 24 godziny wcześniej,</li>
        <li>płatność za lekcje indywidualne po każdym miesiącu nauki.</li>
      </ul>
      <p>
        Jeśli szukasz najniższej ceny, taniej będzie u prywatnego korepetytora z ogłoszenia albo na{" "}
        <A href="/kurs-maturalny">kursie w grupie</A>. Szkoła ma sens wtedy, gdy zależy Ci na doborze osoby, stałych zasadach i zmianie korepetytora
        bez szukania od nowa.
      </p>

      <h2 className="t-h3">7 pytań, zanim wybierzesz korepetytora</h2>
      <ol>
        <li>Ile minut trwa lekcja i ile kosztuje w przeliczeniu na godzinę?</li>
        <li>Kto dokładnie będzie uczył i czy będzie to stale ta sama osoba?</li>
        <li>Co się dzieje, gdy korepetytor nie pasuje uczniowi?</li>
        <li>Jak odwołać lekcję i czy to kosztuje?</li>
        <li>Czy trzeba płacić z góry albo podpisać umowę na dłużej?</li>
        <li>Skąd rodzic dowie się o postępach?</li>
        <li>Czy można zobaczyć, jak wygląda lekcja? U nas służą do tego <A href="/jak-wyglada-lekcja">nagrania z prawdziwych lekcji</A>.</li>
      </ol>
    </GuideShell>
  );
}

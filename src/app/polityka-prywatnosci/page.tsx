import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CookieSettingsButton } from "@/components/ads/CookieSettingsButton";
import { CompanyCard, H, LegalShell, SITE_HOST, Table } from "@/components/legal/LegalShell";
import { BRAND, LEGAL } from "@/config/brand";

export const metadata: Metadata = pageMeta("/polityka-prywatnosci", "Polityka prywatności i cookies | ZdajMatme.com", "Kto administruje danymi w serwisie ZdajMatme.com, w jakim celu je przetwarzamy, jakie masz prawa i jak działają pliki cookies.");

const mail = <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>;

/** Wersja do weryfikacji prawnej. Dane spółki: src/config/brand.ts (LEGAL). */
export default function PrivacyPage() {
  return (
    <LegalShell title="Polityka prywatności i cookies" updated={LEGAL.effectiveFrom}>
      <p className="mt-8">
        Ta polityka wyjaśnia, jak przetwarzamy dane osobowe osób korzystających z serwisu {SITE_HOST} oraz jak używamy plików cookies. Stosujemy
        rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz ustawę z dnia 12 lipca 2024 r. – Prawo komunikacji elektronicznej.
      </p>

      <H n={1}>Administrator danych</H>
      <p>Administratorem Twoich danych osobowych jest:</p>
      <CompanyCard />
      <p className="mt-3">
        {BRAND.name} to marka, pod którą {LEGAL.shortName} prowadzi zajęcia z matematyki. Nie wyznaczyliśmy inspektora ochrony danych – we wszystkich
        sprawach dotyczących danych napisz na {mail} albo listownie na adres siedziby.
      </p>

      <H n={2}>Jakie dane przetwarzamy, w jakim celu i na jakiej podstawie</H>
      <ul>
        <li>
          <strong>Zgłoszenie na pierwszą lekcję lub kurs (quiz i formularz)</strong> – imię, numer telefonu, opcjonalnie e-mail, preferowany termin i godziny
          kontaktu, treść wiadomości oraz odpowiedzi z quizu (rodzaj zajęć, klasa lub etap nauki, poziom, cel). Cel: kontakt zwrotny, dobór zajęć i
          przygotowanie oferty. Podstawa: działania na Twoje żądanie przed zawarciem umowy (art. 6 ust. 1 lit. b RODO).
        </li>
        <li id="asystent">
          <strong>Czat z asystentką AI Aleksandrą</strong> – treść rozmowy i dane, które w niej podasz (np. imię, numer telefonu, klasa ucznia). Odpowiedzi
          generuje automatycznie model sztucznej inteligencji – rozmawiasz z programem, nie z człowiekiem. Gdy podasz numer, zapisujemy go razem z
          podsumowaniem i zapisem rozmowy jako zgłoszenie, żeby oddzwonić. Cel: odpowiedzi na pytania o zajęcia i kontakt zwrotny. Podstawa: działania na
          Twoje żądanie przed zawarciem umowy (art. 6 ust. 1 lit. b RODO), a w zakresie samej rozmowy – nasz prawnie uzasadniony interes, czyli obsługa
          zapytań (art. 6 ust. 1 lit. f RODO). Asystentka nie podejmuje decyzji wywołujących skutki prawne. Uczniów poniżej 16 lat prosimy, by numer podał rodzic
          lub opiekun. Rozmowa jest przechowywana tylko w Twojej przeglądarce do zamknięcia karty, a zapisane zgłoszenie – tak jak inne zgłoszenia (punkt 7).
        </li>
        <li>
          <strong>Kontakt telefoniczny i e-mailowy</strong> – dane, które podasz, dzwoniąc lub pisząc do nas. Cel: odpowiedź na wiadomość. Podstawa: nasz
          prawnie uzasadniony interes, czyli prowadzenie korespondencji (art. 6 ust. 1 lit. f RODO).
        </li>
        <li>
          <strong>Zajęcia</strong> – dane rodzica lub opiekuna i ucznia potrzebne do zawarcia i wykonania umowy (np. imię i nazwisko, kontakt, klasa, termin
          zajęć, rozliczenia). Podstawa: umowa (art. 6 ust. 1 lit. b RODO), a dla dokumentów księgowych i podatkowych – obowiązek prawny (art. 6 ust. 1 lit.
          c RODO).
        </li>
        <li>
          <strong>Informacje o ofercie (e-mail, SMS)</strong> – tylko jeśli zaznaczysz dobrowolną zgodę marketingową w formularzu. Podstawa: zgoda (art. 6 ust.
          1 lit. a RODO) oraz zgoda na kontakt elektroniczny i telefoniczny wymagana przez Prawo komunikacji elektronicznej.
        </li>
        <li>
          <strong>Źródło zgłoszenia</strong> – parametry kampanii z adresu strony (UTM, identyfikatory kliknięć reklam, np. GCLID) dołączane do zgłoszenia,
          żebyśmy wiedzieli, która reklama zadziałała. Podstawa: prawnie uzasadniony interes – ocena skuteczności działań marketingowych (art. 6 ust. 1 lit.
          f RODO).
        </li>
        <li>
          <strong>Statystyki i reklamy (cookies)</strong> – opisane w punkcie 9. Pliki cookies analityczne i marketingowe – tylko po wyrażeniu zgody (art. 6 ust. 1
          lit. a RODO). Anonimowe sygnały bez plików cookies wysyłane do Google przed decyzją w banerze (tryb zgody Google) – prawnie uzasadniony interes:
          podstawowy pomiar skuteczności reklam (art. 6 ust. 1 lit. f RODO).
        </li>
        <li>
          <strong>Nagrania sesji i mapy kliknięć (Microsoft Clarity)</strong> – tylko po zgodzie na cookies analityczne (art. 6 ust. 1 lit. a RODO). Widzimy,
          jak przewijasz i klikasz stronę, żeby poprawiać jej czytelność i formularze. Treść wpisywana w formularze i w czat jest maskowana – nie trafia do
          Clarity. Szczegóły w punkcie 9.
        </li>
        <li>
          <strong>Roszczenia</strong> – w razie sporu możemy przetwarzać dane w celu ustalenia, dochodzenia lub obrony roszczeń (art. 6 ust. 1 lit. f RODO).
        </li>
      </ul>

      <H n={3}>Dane uczniów niepełnoletnich</H>
      <p>
        Jeżeli uczeń jest niepełnoletni, zgłoszenie wysyła i umowę zawiera rodzic lub opiekun prawny. Prosimy, aby osoby poniżej 16 lat nie wysyłały
        formularza samodzielnie. Odpowiedzi z quizu nie są przekazywane do narzędzi analitycznych ani reklamowych.
      </p>

      <H n={4}>Czy musisz podać dane</H>
      <p>
        Podanie danych jest dobrowolne, ale bez imienia i numeru telefonu nie oddzwonimy w sprawie zgłoszenia, a bez danych potrzebnych do umowy nie
        poprowadzimy zajęć. Nie podejmujemy decyzji w sposób zautomatyzowany i nie profilujemy Cię w sposób wywołujący skutki prawne.
      </p>

      <H n={5}>Komu przekazujemy dane</H>
      <p>Dane powierzamy wyłącznie podmiotom, które pomagają nam prowadzić działalność, na podstawie umów powierzenia lub ich warunków ochrony danych:</p>
      <ul>
        <li>hosting serwisu – Vercel Inc.,</li>
        <li>poczta e-mail i ewidencja zgłoszeń – Google (Gmail, Arkusze Google),</li>
        <li>czat z asystentką AI – Anthropic (dostawca modelu językowego Claude), który przetwarza treść rozmowy, by wygenerować odpowiedź,</li>
        <li>zajęcia online – Microsoft (Microsoft Teams),</li>
        <li>biuro rachunkowe, które prowadzi naszą księgowość,</li>
        <li>Google Ireland Ltd. (Google Tag Manager, Google Analytics, Google Ads) – bez zgody wyłącznie anonimowe sygnały bez plików cookies, po zgodzie także dane z plików cookies,</li>
        <li>po wyrażeniu zgody na cookies analityczne – Microsoft Ireland Operations Ltd. (Microsoft Clarity – nagrania sesji i mapy kliknięć),</li>
        <li>po wyrażeniu zgody na cookies marketingowe – Meta Platforms Ireland Ltd. (Facebook, Instagram),</li>
        <li>po kliknięciu „odtwórz” przy filmie „Przykładowa lekcja” – Google (YouTube, tryb youtube-nocookie.com).</li>
      </ul>
      <p className="mt-3">Dane mogą też otrzymać organy publiczne, jeśli wymagają tego przepisy. Nie sprzedajemy danych.</p>

      <H n={6}>Przekazywanie danych poza Europejski Obszar Gospodarczy</H>
      <p>
        Niektórzy dostawcy (Vercel, Google, Meta, Microsoft, Anthropic) mogą przetwarzać dane w Stanach Zjednoczonych. Odbywa się to na podstawie decyzji Komisji
        Europejskiej w sprawie EU-US Data Privacy Framework (wobec certyfikowanych firm) lub standardowych klauzul umownych zatwierdzonych przez Komisję
        Europejską. Kopię zabezpieczeń możesz otrzymać, pisząc na {mail}.
      </p>

      <H n={7}>Jak długo przechowujemy dane</H>
      <ul>
        <li>zgłoszenie, które nie zakończyło się umową – do 12 miesięcy od ostatniego kontaktu,</li>
        <li>dane z umowy – przez czas jej trwania, a potem do upływu terminów przedawnienia roszczeń,</li>
        <li>dokumenty księgowe – 5 lat od końca roku, w którym upłynął termin płatności podatku,</li>
        <li>dane przetwarzane na podstawie zgody – do jej wycofania,</li>
        <li>dane przetwarzane na podstawie prawnie uzasadnionego interesu – do skutecznego sprzeciwu.</li>
      </ul>

      <H n={8}>Twoje prawa</H>
      <p>
        Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu wobec
        przetwarzania opartego na prawnie uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili, bez wpływu na zgodność z prawem przetwarzania przed
        jej wycofaniem. Wystarczy napisać na {mail}. Masz też prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193
        Warszawa, uodo.gov.pl).
      </p>

      <H n={9}>Pliki cookies</H>
      <p>
        Cookies to małe pliki zapisywane w przeglądarce. Podobnie działa pamięć przeglądarki (localStorage, sessionStorage), dlatego opisujemy je razem.
        Przy pierwszej wizycie pytamy o zgodę w banerze. Korzystamy z trybu zgody Google (Consent Mode v2): skrypt Google Tag Manager ładuje się przy
        wejściu na stronę, ale dopóki nie wyrazisz zgody, narzędzia Google nie zapisują ani nie odczytują żadnych plików cookies – wysyłają jedynie anonimowe
        sygnały bez identyfikatorów (np. że nastąpiła wizyta lub zgłoszenie), z których Google szacuje skuteczność reklam. Pliki cookies analityczne
        i marketingowe zapisujemy dopiero po Twojej zgodzie. Skrypt Meta (Facebook, Instagram) ładujemy wyłącznie po zgodzie na cookies marketingowe.
        Skrypt Microsoft Clarity ładujemy wyłącznie po zgodzie na cookies analityczne. Clarity rejestruje ruchy myszy, przewijanie i kliknięcia, z których
        powstają nagrania sesji i mapy kliknięć. Pola formularzy i okno czatu są maskowane, więc wpisane imię, numer telefonu czy treść wiadomości nie są
        rejestrowane. Nagrania przechowujemy w Clarity maksymalnie 30 dni (oznaczone przez nas – do 13 miesięcy), a zbiorcze dane do 13 miesięcy.
      </p>
      <Table
        head={["Rodzaj", "Do czego służy", "Narzędzie / nazwa", "Jak długo"]}
        rows={[
          [<strong key="n">Niezbędne</strong>, "Zapamiętanie Twojego wyboru w banerze cookies", "ZdajMatme – zdajmatme.consent (localStorage)", "do zmiany wyboru lub wyczyszczenia przeglądarki"],
          ["", "Postęp quizu i źródło wejścia (kampania) w bieżącej wizycie", "ZdajMatme – sessionStorage", "do zamknięcia karty"],
          [<strong key="a">Analityczne</strong>, "Statystyki odwiedzin: ile osób odwiedza stronę i które podstrony", "Google Analytics – _ga, _ga_*", "do 2 lat"],
          ["", "Nagrania sesji i mapy kliknięć (jak korzystasz ze strony)", "Microsoft Clarity – _clck, _clsk; w domenie clarity.ms/bing.com: CLID, MUID, MR, SM, ANONCHK", "_clck do 1 roku, _clsk 1 dzień, pozostałe do 13 miesięcy"],
          [<strong key="m">Marketingowe</strong>, "Pomiar konwersji i dopasowanie reklam Google", "Google Ads – _gcl_au i podobne", "do 90 dni"],
          ["", "Pomiar konwersji i dopasowanie reklam na Facebooku i Instagramie", "Meta Pixel – _fbp, _fbc", "do 90 dni"],
          ["", "Odtworzenie filmu „Przykładowa lekcja” (dopiero po kliknięciu)", "YouTube (youtube-nocookie.com)", "wg zasad Google"],
        ]}
      />
      <p className="mt-4">
        Zgodę możesz w każdej chwili zmienić lub wycofać: <CookieSettingsButton className="cursor-pointer font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2" />{" "}
        (link jest też w stopce każdej strony). Po wycofaniu zgody usuwamy pliki cookies Google, Microsoft Clarity i Meta zapisane w domenie serwisu. Cookies możesz też usunąć
        lub zablokować w ustawieniach przeglądarki – zablokowanie niezbędnych może utrudnić korzystanie ze strony.
      </p>
      <p className="mt-3">
        Więcej o tym, jak dane przetwarzają Google, Microsoft i Meta:{" "}
        <a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer">
          polityka prywatności Google
        </a>
        ,{" "}
        <a href="https://www.microsoft.com/pl-pl/privacy/privacystatement" target="_blank" rel="noopener noreferrer">
          oświadczenie o ochronie prywatności Microsoft
        </a>
        ,{" "}
        <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">
          polityka prywatności Meta
        </a>
        .
      </p>

      <H n={10}>Zmiany polityki</H>
      <p>
        Politykę aktualizujemy, gdy zmieniają się przepisy lub sposób działania serwisu. Aktualna wersja jest zawsze dostępna na tej stronie, z datą, od
        której obowiązuje.
      </p>
    </LegalShell>
  );
}

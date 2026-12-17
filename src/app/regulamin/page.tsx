import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CompanyCard, H, LegalShell, SITE_HOST } from "@/components/legal/LegalShell";
import { BRAND, LEGAL, PRICES } from "@/config/brand";

export const metadata: Metadata = pageMeta("/regulamin", "Regulamin serwisu | ZdajMatme.com", "Zasady korzystania z serwisu ZdajMatme.com, formularza zgłoszeniowego i informacje o zawieraniu umowy o zajęcia.");

const mail = <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>;

/** Regulamin świadczenia usług drogą elektroniczną (art. 8 ustawy o ŚUDE). Wersja do weryfikacji prawnej. */
export default function TermsPage() {
  return (
    <LegalShell title="Regulamin serwisu" updated={LEGAL.effectiveFrom}>
      <H n={1}>Postanowienia ogólne</H>
      <ol>
        <li>
          Regulamin określa zasady korzystania z serwisu internetowego {SITE_HOST} (dalej: Serwis) i jest regulaminem, o którym mowa w art. 8 ustawy z dnia
          18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.
        </li>
        <li>Serwis prowadzi i usługi w nim świadczy (dalej: Usługodawca):</li>
      </ol>
      <CompanyCard />
      <ol start={3}>
        <li>{BRAND.name} jest marką, pod którą Usługodawca prowadzi korepetycje i kursy z matematyki (oraz fizyki, chemii i biologii) online.</li>
        <li>Użytkownikiem jest każda osoba korzystająca z Serwisu. Korzystanie z Serwisu jest bezpłatne.</li>
      </ol>

      <H n={2}>Usługi w Serwisie</H>
      <p>Usługodawca świadczy w Serwisie drogą elektroniczną następujące usługi:</p>
      <ul>
        <li>udostępnianie informacji o ofercie: korepetycjach indywidualnych online, kursie do egzaminu ósmoklasisty i kursie maturalnym,</li>
        <li>formularz „Oddzwońcie do mnie”, przez który można poprosić o kontakt w sprawie pierwszej lekcji lub zapisu na kurs,</li>
        <li>odtwarzanie przykładowej lekcji wideo.</li>
      </ul>
      <p className="mt-3">
        Umowa o świadczenie tych usług zawierana jest z chwilą rozpoczęcia korzystania z Serwisu (dla formularza – z chwilą jego wysłania) i rozwiązuje się z
        chwilą opuszczenia Serwisu. Użytkownik może w każdej chwili zrezygnować z usług, opuszczając Serwis.
      </p>

      <H n={3}>Wymagania techniczne</H>
      <ul>
        <li>urządzenie z dostępem do internetu i aktualna przeglądarka (np. Chrome, Safari, Firefox, Edge) z włączoną obsługą JavaScript,</li>
        <li>do udziału w zajęciach – aplikacja lub przeglądarkowa wersja Microsoft Teams, mikrofon i głośniki lub słuchawki.</li>
      </ul>
      <p className="mt-3">
        Korzystanie z internetu wiąże się z typowymi zagrożeniami (np. złośliwe oprogramowanie, phishing). Zalecamy aktualne oprogramowanie i program
        antywirusowy.
      </p>

      <H n={4}>Zasady korzystania</H>
      <ul>
        <li>Użytkownik podaje w formularzu prawdziwe dane i nie wprowadza treści o charakterze bezprawnym.</li>
        <li>Zgłoszenie dotyczące ucznia niepełnoletniego wysyła rodzic lub opiekun prawny.</li>
        <li>
          Treści Serwisu (teksty, zdjęcia, filmy, logo) są chronione prawem autorskim. Ich kopiowanie w celach innych niż własny użytek wymaga zgody
          Usługodawcy.
        </li>
      </ul>

      <H n={5}>Zgłoszenie i umowa o zajęcia</H>
      <ol>
        <li>Wysłanie zgłoszenia jest bezpłatne i nie oznacza zawarcia umowy o zajęcia. Po zgłoszeniu oddzwaniamy, aby omówić potrzeby i termin.</li>
        <li>Odpowiedzi z formularza służą do przygotowania rozmowy i doboru zajęć. Nie są diagnozą edukacyjną.</li>
        <li>
          Ceny podane w Serwisie są cenami brutto (cena referencyjna lekcji indywidualnej online: {PRICES.basic} zł / {PRICES.minutes} min, poziom rozszerzony {PRICES.extended} zł / {PRICES.minutes}
          min) i mają charakter informacyjny. Nie stanowią oferty w rozumieniu Kodeksu cywilnego. Ostateczne warunki (zakres, terminy, cena, sposób płatności)
          ustalamy indywidualnie i potwierdzamy e-mailem lub SMS-em.
        </li>
        <li>Lekcje indywidualne rozliczane są po każdym miesiącu nauki, kursy grupowe – jednorazowo lub w ratach.</li>
        <li>Lekcję indywidualną można bezpłatnie przełożyć, odwołując ją najpóźniej 24 godziny przed terminem.</li>
        <li>
          Konsument, który zawarł umowę na odległość, może od niej odstąpić w terminie 14 dni bez podawania przyczyny, wysyłając oświadczenie na {mail}. Jeśli
          na wyraźną prośbę konsumenta zajęcia rozpoczną się przed upływem tego terminu, konsument płaci za zajęcia przeprowadzone do chwili odstąpienia, a po
          pełnym wykonaniu usługi prawo odstąpienia wygasa. Te same uprawnienia przysługują osobie fizycznej prowadzącej działalność gospodarczą, jeśli umowa
          nie ma dla niej charakteru zawodowego.
        </li>
      </ol>

      <H n={6}>Reklamacje</H>
      <ol>
        <li>
          Reklamacje dotyczące Serwisu lub zajęć można zgłaszać e-mailem na {mail} lub telefonicznie pod numerem {BRAND.phone}. Prosimy o opis problemu i
          dane kontaktowe.
        </li>
        <li>Odpowiadamy w ciągu 14 dni od otrzymania reklamacji, w ten sam sposób, w jaki ją złożono, chyba że poprosisz o inny.</li>
        <li>
          Konsument może skorzystać z pozasądowych sposobów rozwiązywania sporów, np. pomocy miejskiego lub powiatowego rzecznika konsumentów albo
          Wojewódzkiego Inspektoratu Inspekcji Handlowej. Informacje są dostępne na stronie{" "}
          <a href="https://prawakonsumenta.uokik.gov.pl" target="_blank" rel="noopener noreferrer">
            prawakonsumenta.uokik.gov.pl
          </a>
          .
        </li>
      </ol>

      <H n={7}>Dane osobowe i cookies</H>
      <p>
        Zasady przetwarzania danych osobowych i używania plików cookies opisuje <Link href="/polityka-prywatnosci">polityka prywatności i cookies</Link>.
      </p>

      <H n={8}>Postanowienia końcowe</H>
      <ol>
        <li>Regulamin jest dostępny bezpłatnie na tej stronie i można go zapisać lub wydrukować.</li>
        <li>
          Usługodawca może zmienić Regulamin z ważnych przyczyn (np. zmiana przepisów, zmiana usług). Zmiany obowiązują od dnia publikacji nowej wersji i
          nie dotyczą umów zawartych wcześniej.
        </li>
        <li>W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego i ustawy o prawach konsumenta.</li>
        <li>Regulamin obowiązuje od {LEGAL.effectiveFrom}</li>
      </ol>
    </LegalShell>
  );
}

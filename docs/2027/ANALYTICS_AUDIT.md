# Audyt analityki – GA4, GTM, Google Ads, Consent Mode (18.12.2026)

Metoda: kod źródłowy, opublikowany kontener `gtm.js?id=GTM-KTRQV4NG` (wersja 5), prawdziwe żądania sieciowe z Chrome właściciela na zdajmatme.com, panele GA4 / GTM / Ads / Search Console w trybie **tylko do odczytu** (konto Google Oliwii). Niczego nie zmieniałem w kontach.

## Odpowiedzi na 10 pytań

| # | Pytanie | Odpowiedź | Dowód |
|---|---|---|---|
| 1 | Czy istnieje właściwa usługa GA4? | **Tak.** Konto `383400639`, usługa `523329808`, strumień „Zdaj Matme”, ID `G-VHR08GB2JW` | panel GA4, żądanie `g/collect?tid=G-VHR08GB2JW` |
| 2 | Czy ID pomiarowy jest poprawny? | **Tak**, ten sam w kontenerze i w danych GA4 | jw. |
| 3 | Czy dane trafiają do właściwego konta? | **Tak**: 54 aktywnych użytkowników / 7 dni, 1 osoba w czasie rzeczywistym w trakcie testu | GA4 → Strona główna |
| 4 | Czy zdarzenia rejestrują się po zmianie podstrony? | **Tak.** Przejście matura → cennik (bez przeładowania) wysłało `page_view` z `dl=/cennik`, `dr=/korepetycje-matematyka-matura` (pomiar zaawansowany: zmiany historii przeglądarki) | żądanie GA4 #2, `gtm.historyChange-v2` w dataLayer |
| 5 | Czy GA4 nie jest zainstalowany podwójnie? | **Nie jest.** Jeden `page_view` na odsłonę; strona nie ładuje gtag.js bezpośrednio, gdy jest GTM (kod `AdsScripts.tsx`) | sieć: 1 × `g/collect` na odsłonę |
| 6 | Czy GTM działa? | **Tak**, kontener `GTM-KTRQV4NG` wersja 5, ładuje tag Google `AW-17585956958` z celem GA4 | `google_tag_manager` w oknie, `gtag/js?id=AW-17585956958` |
| 7 | Czy zgody są respektowane? | **Tak.** Domyślnie wszystko `denied`, po „Tylko niezbędne” żądania mają `gcs=G100`, `npa=1`, brak ciasteczek reklamowych; Clarity i Meta Pixel nie ładują się | sieć: `gcs=G100`, `pscdl=denied` |
| 8 | Czy ruch z Ads jest identyfikowany? | **Tak**: GA4 pokazuje `google / cpc` 51 sesji na 57 (7 dni); konto Ads `321-908-4805` jest połączone z GA4 | GA4 → Pozyskanie, Administracja → Połączenia z Google Ads |
| 9 | Czy UTM / gclid są zachowywane? | **Częściowo.** Strona zapisuje gclid / gbraid / wbraid / UTM w `sessionStorage` i wysyła je z leadem. **Ale arkusz leadów nie ma kolumn na źródło ani gclid** – Apps Script ich nie zapisuje | `attribution.ts`, `deliver.ts`, nagłówki arkusza „Formularze” |
| 10 | Czy konwersje można powiązać ze sprzedażą? | **Nie, jeszcze nie.** Brak gclid w arkuszu, brak statusów sprzedaży, brak importu offline | jw. |

## Kontener GTM v5 – inwentarz
| Tag | Typ | Wyzwalacz | Uwagi |
|---|---|---|---|
| Google Tag AW-17585956958 | tag Google (z celem GA4) | wszystkie strony | OK |
| Conversion Linker | łącznik konwersji | wszystkie strony | OK |
| TechSol – Formularz 37278 | Ads konwersja `GBnxCMmCgLkbEN7Q0cFB` (główna) | zdarzenie `lead_submit` | ma `transaction_id` (deduplikacja) i `user_data` (automatyczne zbieranie e-maila; formularz nie ma e-maila, więc nic nie zbiera) |
| TechSol – Telefon 83293 | Ads konwersja `jQomCMfah7kbEN7Q0cFB` (główna od 16.12) | klik w link `tel:` | to **kliknięcie**, nie połączenie |
| TechSol – Mail 72751 | Ads konwersja `m6bcCLjgh7kbEN7Q0cFB` | klik w `mailto:` | dodatkowa |
| GA4 – formularz / telefon / email | zdarzenia GA4 `formularz`, `telefon`, `email` | jw. | **bez parametrów** (placement, level) |

Zdarzenia strony **bez tagów w GTM**: `cta_click`, `lead_form_start`, `form_step_complete`, `video_play`, `calculator_use`, `phone_click` (ten ostatni dubluje się z wyzwalaczem kliknięcia linku – zostawić jeden).

## Wykryte problemy

| P | Problem | Skutek | Naprawa | Kto |
|---|---|---|---|---|
| **P0** | Zdarzenia `formularz` i `telefon` **nie są kluczowymi zdarzeniami** w GA4 (kluczowe są tylko nieużywane `purchase`, `qualify_lead`, `close_convert_lead`) | GA4 pokazuje 0 konwersji, nie da się ocenić landingów | GA4 → Administracja → Zdarzenia → gwiazdka przy `formularz` i `telefon` | Juliusz (zgoda) lub ja po zgodzie |
| **P0** | Arkusz leadów nie zapisuje źródła, gclid, strony i placementu (kolumny: Data…ID leada, bez atrybucji) | nie wiemy, który lead przyszedł z której kampanii; import offline niemożliwy | dodać w Apps Script kolumny: Źródło, gclid, gbraid, wbraid, utm_*, Strona wejścia, Placement (gotowy kod: `CONVERSION_TRACKING_PLAN.md` §4) | Juliusz/Oliwia (właściciel skryptu) |
| **P0** | Test formularza na produkcji nie przeprowadzony (zgłoszenie TEST) | nie wiemy, czy `lead_submit` dochodzi do Ads | zgłoszenie „TEST” z telefonu z akceptacją cookies, potem sprawdzę Ads i arkusz | Juliusz |
| P1 | Konwersja „Telefon” = kliknięcie numeru. 98% ruchu to telefony – kliknięcie nie znaczy, że ktoś zadzwonił | Ads optymalizuje na kliknięcia numeru | numery przekierowujące Google (dostępne w Polsce) dla połączeń ze strony, z progiem długości rozmowy 60 s; kliknięcie zostaje jako dodatkowa | Juliusz (zgoda), konfiguracja Ads |
| P1 | Zdarzenia GA4 bez parametrów; brak lejka formularza | nie widać, na którym kroku ludzie odpadają | dodać tagi GA4 dla 5 zdarzeń + parametry `placement`, `level`, `lead_type` | GTM (po zgodzie) |
| P1 | Search Console nie jest połączone z GA4 | brak raportu zapytań organicznych w GA4 | GA4 → Połączenia z Search Console (1 min) | Juliusz |
| P2 | Atrybucja w `sessionStorage` – zamknięcie karty kasuje gclid | lead z powrotu dzień później nie ma gclid | decyzja prawna: przechowywanie 90 dni w `localStorage` tylko po zgodzie marketingowej | decyzja |
| P2 | Konto GA4 połączone przez zewnętrzną agencję (`analytics@the-first.pl`) | dostęp osób trzecich do danych | przegląd uprawnień w GA4, GTM i Ads | Juliusz |
| P2 | Google Ads pokazuje alert „Chroń konto przed nieuprawnionymi działaniami” | ryzyko przejęcia konta | włączyć weryfikację dwuetapową / sprawdzić alert | Oliwia |
| P3 | `form_start` z pomiaru zaawansowanego GA4 liczy się obok naszego `lead_form_start` | dwa podobne zdarzenia | po dodaniu `lead_form_start` wyłączyć interakcje z formularzami w pomiarze zaawansowanym | GTM/GA4 |

## Consent Mode v2 – szczegóły
- Tryb zaawansowany: GTM ładuje się od razu, z domyślnym `denied` dla `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` i `wait_for_update: 500`. Wybór z banera (lub zapamiętany) aktualizuje zgodę przed załadowaniem kontenera.
- `ads_data_redaction: true` – przy braku zgody identyfikatory reklam są usuwane z żądań.
- Clarity i Meta Pixel: twarda blokada do zgody (Clarity – analityczna, Pixel – marketingowa).
- Brak danych osobowych w dataLayer i adresach URL (zweryfikowane w kodzie `track.ts` i w dataLayer w Chrome).

## Enhanced Conversions for Leads – rekomendacja
Na start **nie włączać** wysyłania zahaszowanego telefonu z przeglądarki. Powody: formularz zbiera numer rodzica lub ucznia (możliwie niepełnoletniego), a sama strona nie zbiera e-maila. Prostsza i bezpieczniejsza droga to **import konwersji offline po gclid** (gclid już jest w zgłoszeniu) przez Google Ads Data Manager z arkusza Google. Enhanced conversions for leads rozważyć po aktualizacji polityki prywatności i tylko dla numerów osób dorosłych (pole „Jestem rodzicem / opiekunem”). Od 15.06.2026 importy offline idą przez Data Manager API (Google: https://support.google.com/google-ads/answer/15713840).

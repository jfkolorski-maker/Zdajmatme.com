# Plan pomiaru całego lejka – od kliknięcia do przychodu (18.12.2026)

Zasada: **kliknięcie numeru to nie klient, formularz to nie sprzedaż.** Google Ads optymalizuje na tym, co mu wyślemy, więc docelowo wysyłamy mu „płacący uczeń” z CRM. Do tego czasu główną konwersją jest prawidłowo wysłany formularz i połączenie ≥ 60 s.

## 1. Zdarzenia (16 etapów)

Legenda źródła: **WEB** = strona (dataLayer → GTM → GA4/Ads), **CALL** = Google Ads (numer przekierowujący), **CRM** = arkusz leadów (status ustawiany ręcznie), **IMPORT** = import offline do Ads (Data Manager, po gclid).
Status w Ads: **G** = główna (uczy stawki), **D** = dodatkowa (tylko obserwacja), **—** = nie wysyłamy do Ads.

| # | Etap | Nazwa techniczna | Moment wywołania | Źródło | Parametry (bez danych osobowych) | Test | Znaczenie biznesowe | Ads |
|---|---|---|---|---|---|---|---|---|
| 1 | Wejście na landing | `page_view` | każda odsłona, też bez przeładowania | WEB (GA4 auto) | page_location, page_referrer | GA4 Czas rzeczywisty | ruch per landing | — |
| 2 | Klik głównego CTA | `cta_click` | klik „Umów rozmowę” | WEB (jest w kodzie) | placement, label | GTM Preview | czy oferta przekonuje | — |
| 3 | Klik numeru | `phone_click` | klik `tel:` | WEB (jest) | placement | GTM Preview na telefonie | intencja kontaktu, **nie** połączenie | D |
| 3a | Połączenie ze strony ≥ 60 s | `Połączenia ze strony (GFN)` | rozmowa trwała ≥ 60 s | CALL | czas, numer kierunkowy (Google) | zadzwonić z telefonu po kliknięciu reklamy | realny kontakt | **G** |
| 3b | Połączenie z reklamy ≥ 60 s | `Połączenia z reklam` | jw. z rozszerzenia połączeń | CALL | jw. | jw. | realny kontakt | **G** |
| 4 | Rozpoczęcie formularza | `lead_form_start` | pierwsza interakcja z formularzem | WEB (jest) | placement | GTM Preview | tarcie formularza | — |
| 5 | Wysłany formularz | `lead_submit` | **dopiero po potwierdzeniu zapisu w arkuszu** (odpowiedź `ok:true`). Błąd wysyłki = brak zdarzenia | WEB (jest) | transactionId (= ID leada, deduplikacja), lead_type, level, placement | zgłoszenie TEST → Ads „Ostatnia konwersja”, arkusz | lead | **G** (do czasu importu) |
| 5a | Uzupełnione 3 pytania | `form_step_complete` | krok 2 zapisany | WEB (jest) | step, placement | jw. | jakość leada | — |
| 6 | Start dopasowania | `crm_matching_started` | status CRM „Dobór korepetytora” | CRM | lead_id | wpis w arkuszu | obsługa | — |
| 7 | Umówiona konsultacja | `crm_call_booked` | status „Rozmowa umówiona” | CRM | lead_id | jw. | kontakt nawiązany | — |
| 8 | Odbyta konsultacja | `crm_call_done` | status „Kontakt nawiązany” | CRM | lead_id | jw. | skuteczność kontaktu | — |
| 9 | Lead zakwalifikowany | `qualified_lead` | status „Zakwalifikowany” (ma budżet, termin, poziom w ofercie) | CRM → IMPORT | gclid, czas konwersji | import testowy | jakość ruchu | D (potem G przy małym wolumenie płacących) |
| 10 | Umówiona 1. płatna lekcja | `first_lesson_booked` | status „1. lekcja umówiona” | CRM | lead_id | jw. | skuteczność sprzedaży | — |
| 11 | 1. lekcja odbyta i opłacona | `first_lesson_paid` | status „1. lekcja odbyta i opłacona” | CRM → IMPORT | gclid, wartość 110/125 zł | import testowy | pierwszy przychód | D |
| 12 | Nowy uczeń | `new_student` | = 11 + deklaracja kontynuacji | CRM → IMPORT | gclid, wartość = przewidywana marża 3 mies. | import | **cel główny** | **G** (docelowo, gdy ≥ 15–30 importów / 30 dni) |
| 13 | Zakup pakietu | `package_purchase` | opłata pakietu 990/1125 zł | CRM → IMPORT | gclid, wartość | import | przychód z góry | D (korekta wartości) |
| 14 | 4 płatne lekcje | `student_4_lessons` | 4. lekcja opłacona | CRM | lead_id | arkusz | retencja | — (raport) |
| 15 | Aktywny po 30 dniach | `student_active_30d` | 30 dni od 1. lekcji i ≥ 1 lekcja w ostatnich 14 dniach | CRM | lead_id | arkusz | retencja | — (raport) |
| 16 | Przychód z klienta | `revenue_to_date` | koniec każdego miesiąca | CRM | lead_id, kwota | arkusz | LTV | korekta wartości (opcjonalnie) |

## 2. Deduplikacja i ochrona danych
- `lead_submit` ma `transaction_id` = ID leada. Ponowne wysłanie (odświeżenie, dwuklik) nie liczy drugiej konwersji. Serwer odrzuca duplikaty po `submissionId:stage`.
- Krok 2 formularza to **ten sam lead** (`form_step_complete`, nie `lead_submit`).
- Połączenie i formularz od tej samej osoby: w CRM łączymy po numerze telefonu (ręcznie), w Ads nie da się ich zdeduplikować – dlatego docelowo główną konwersją jest import „nowy uczeń”, a nie suma kontaktów.
- Do GA4 / Ads **nigdy** nie trafia: telefon, imię, wiadomość, wiek, klasa jako tekst wolny. Import offline zawiera tylko gclid, nazwę konwersji, czas i wartość.
- Dane niepełnoletnich: formularz pyta, czy wypełnia rodzic/opiekun; nie zbieramy daty urodzenia; nie budujemy list remarketingowych z uczniów (Customer Match – nie).
- Podstawa: kontakt na prośbę osoby (art. 6 ust. 1 lit. b RODO), zgody marketingowej nie zbieramy. Import offline po gclid wolno robić **tylko dla leadów z `Zgoda reklamowa = granted`** (Google wymaga zgody na `ad_user_data` dla użytkowników z EOG). Strona zapisuje gclid z adresu niezależnie od zgody, więc filtr w zakładce „Import Ads” jest obowiązkowy.

## 3. Pomiar połączeń (rekomendacja)
1. Google Ads → Cele → Konwersje → Nowa → **Połączenia telefoniczne → Połączenia z numerem telefonu w witrynie** (numer przekierowujący Google, Polska jest na liście krajów: https://support.google.com/google-ads/answer/2382961). Minimalny czas: **60 s**. Wartość: jak formularz.
2. Na stronie: fragment kodu „website call conversion” w GTM (tag „Google Ads – Konfiguracja połączeń”), który podmienia 730 170 804 na numer Google **tylko u osób z reklamy**. Ruch organiczny widzi prawdziwy numer.
3. Rozszerzenie połączeń w reklamach: konwersja „Połączenia z reklam” ≥ 60 s (raportowanie połączeń jest już włączone).
4. Kliknięcie `tel:` zostaje jako **dodatkowa**.
Ryzyko: numer przekierowujący ma inny numer na ekranie – rodzic może zapisać nie ten numer. Dlatego pokazujemy go tylko w sesji z reklamy (standard Google).

## 4. Zmiana w Apps Script arkusza (P0)
Strona już wysyła w zgłoszeniu: `source`, `website.attribution` (gclid, gbraid, wbraid, fbclid, utm_*, landing_page, referrer), `website.page_url`, `website.placement`, `website.lead_id`. Arkusz tego nie zapisuje. Do funkcji `doPost` dopisać zapis 8 kolumn **na końcu** wiersza (istniejące kolumny bez zmian):

```js
// ZdajMatme – atrybucja leada (dodaj w doPost po odczytaniu payloadu `data`)
function zmAttributionColumns(data) {
  var w = data.website || {}, a = w.attribution || {};
  return [
    data.source || '',                               // Źródło: google_ads / website / utm:…
    a.gclid || a.gbraid || a.wbraid || '',           // Identyfikator kliknięcia (do importu offline)
    [a.utm_source, a.utm_medium, a.utm_campaign].filter(String).join(' / '),
    a.utm_term || '',                                // słowo kluczowe (gdy URL ma {keyword})
    a.landing_page || w.page_url || '',              // Strona wejścia
    w.placement || '',                               // Miejsce formularza
    a.first_seen || '',                              // Czas kliknięcia (dla importu)
    a.ad_consent || 'denied'                         // Zgoda marketingowa z banera: importujemy tylko 'granted'
  ];
}
// przykład: sheet.appendRow(istniejacyWiersz.concat(zmAttributionColumns(data)));
```
Nagłówki nowych kolumn: `Źródło | Click ID | UTM | Słowo kluczowe | Strona wejścia | Placement | Czas kliknięcia | Zgoda reklamowa`. Pole `ad_consent` strona wysyła od tej gałęzi (zmiana w `LeadForm.tsx`).
W Google Ads ustawić szablon śledzenia na poziomie konta: `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}` (automatyczne tagowanie gclid zostaje włączone).

## 5. Import offline (od tygodnia 2 stycznia)
1. Google Ads → Cele → Konwersje → Nowa → **Import → CRM, pliki lub inne źródła → Śledź konwersje z kliknięć**. Utworzyć: `ZM – Lead zakwalifikowany` (D), `ZM – Nowy uczeń` (D na start, potem G), `ZM – Pakiet` (D).
2. Źródło: zakładka arkusza „Import Ads” (formuła wybiera wiersze ze statusem 4 lub 6, niepustym Click ID i `Zgoda reklamowa = granted`): kolumny `Google Click ID`, `Conversion Name`, `Conversion Time` (format `yyyy-MM-dd HH:mm:ss+0100`), `Conversion Value`, `Conversion Currency` (PLN).
3. Harmonogram: Data Manager / zaplanowany import z Arkuszy Google codziennie o 6:00.
4. Okno: konwersję importujemy do 90 dni od kliknięcia; im szybciej, tym lepiej dla stawek (cel: ≤ 7 dni od zmiany statusu).
5. Przełączenie celu głównego z `lead_submit` na `Nowy uczeń` dopiero przy ≥ 15 importach / 30 dni (inaczej algorytm nie ma z czego się uczyć).

## 6. Testy przed startem budżetu (Etap A)
| Test | Jak | Oczekiwany wynik |
|---|---|---|
| Formularz z reklamy | wejście z `?gclid=TEST_ZM_<data>`, akceptacja cookies, zgłoszenie „TEST – nie oddzwaniać” | wiersz w arkuszu z Click ID; GTM Preview: tag „TechSol – Formularz” uruchomiony raz; Ads → konwersja „Lead – formularz” w ciągu 24 h (Diagnostyka) |
| Błąd wysyłki | wyłączony internet po wpisaniu numeru | komunikat z numerem telefonu, **brak** `lead_submit` |
| Dwuklik | szybkie podwójne wysłanie | 1 wiersz, 1 konwersja |
| Telefon | klik numeru na iPhonie | `phone_click` w GTM Preview, konwersja D |
| Połączenie GFN | wejście z reklamy, rozmowa 70 s | konwersja „Połączenia ze strony” następnego dnia |
| Brak zgody | „Tylko niezbędne” | `gcs=G100`, brak ciasteczek `_gcl`, Clarity się nie ładuje |
| Import | 1 testowy wiersz w „Import Ads” z prawdziwym gclid testu | Ads → Uploads: „Udane” |

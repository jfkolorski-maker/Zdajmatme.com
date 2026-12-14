# Plan wzrostu ZdajMatme.com – 2027

Etap 2 briefu: architektura landingów, gotowość Google Ads, plan pomiaru, ekonomika, plan 30/60/90.
Wszystko poniżej to **[REKOMENDACJA]** lub **[HIPOTEZA]**, dopóki właściciel nie potwierdzi. Żadnych zmian cen, oferty ani wydatków bez zgody.

## 1. Cel i miary

Cel nadrzędny: **liczba regularnie płacących uczniów przy dodatnim zysku na uczniu**, a nie ruch.

| Poziom lejka | Miara | Skąd |
|---|---|---|
| Ruch | sesje z Google (organic / Ads) | GA4 |
| Mikro | `quiz_start`, `quiz_complete`, `phone_click` | GTM → GA4 |
| Lead | `lead_submit` (pełne zgłoszenie) | GTM → GA4 + Google Ads |
| Kontakt | lead → rozmowa odbyta | arkusz (status) |
| Aktywacja | pierwsza lekcja odbyta | arkusz → import offline do Ads |
| Przychód | stały uczeń / kupiony pakiet / zapis na kurs | arkusz → import offline z wartością |
| Retencja | miesiące aktywności, przychód na ucznia | arkusz / przyszły CRM |

Kluczowe wskaźniki: koszt leada (CPL), % lead→pierwsza lekcja, % pierwsza lekcja→płacący, **CAC** (koszt pozyskania płacącego ucznia), **LTV** (marża z ucznia w czasie).

## 2. Ekonomika (do uzupełnienia przez właściciela)

- Korepetycje 1:1 [HIPOTEZA – przykład]: 4 lekcje × 110 zł = 440 zł/mies. Przy średnio 5 miesiącach = 2 200 zł przychodu. **Zysk zależy od stawki korepetytora** – jeśli korepetytor dostaje np. 60 zł/h, marża to 50 zł/lekcję → 1 000 zł na ucznia → rozsądny górny CAC ok. 300–400 zł. Bez stawki korepetytora i średniej długości współpracy nie da się ustalić limitu CPA.
- Kurs maturalny: 10 osób × 1 780 zł = 17 800 zł przychodu za edycję (44 h prowadzenia). Kurs E8: 10 × 890 zł = 8 900 zł (22 h). Kursy mają lepszą marżę na godzinę pracy, ale sprzedają się sezonowo i tylko przy pełnych grupach.
- Rozdzielić rentowność 1:1 i kursów – osobne kampanie i osobne konwersje w Ads.

## 3. Architektura landingów

Zasada: **jedna intencja = jedna strona = jedna grupa reklam**, nagłówek powtarza frazę z reklamy, quiz startuje od właściwej odpowiedzi (już obsługiwane przez parametr karty oferty).

| Adres (propozycja) | Intencja | Stan | Priorytet |
|---|---|---|---|
| `/korepetycje-indywidualne` | korepetycje z matematyki online (ogólne) | istnieje | – |
| `/korepetycje-matematyka-matura` | matura 2027 – podstawa i rozszerzenie, 1:1, plan do maja | **brak** | P1 (sezon) |
| `/korepetycje-matematyka-egzamin-osmoklasisty` | egzamin ósmoklasisty 2027, 1:1 | **brak** | P1 (sezon) |
| `/korepetycje-matematyka-liceum` | bieżąca nauka, zaległości, poziom rozszerzony | brak | P2 |
| `/korepetycje-matematyka-szkola-podstawowa` | klasy 4–8 | brak | P2 |
| `/kurs-maturalny`, `/kurs-osmoklasisty` | kursy grupowe | istnieją (2027/2028) | po decyzji R1 |
| `/korepetycje-fizyka-chemia-biologia` | inne przedmioty | brak | **tylko jeśli jest kadra** |
| `/opinie`, `/kto-uczy` | zaufanie (SEO + remarketing) | brak | P2 |
| `/matura-2027/...` (hub treści) | frazy informacyjne, AI-search | brak | P3 |

Strony miast („korepetycje matematyka Warszawa” itp.) – **nie** jako masowe kopie (ryzyko thin content); ewentualnie 1 strona „online w całej Polsce” + reklamy z kierowaniem geograficznym. Dobór fraz – z wątku o konkurencji i słowach kluczowych.

## 4. Gotowość Google Ads

| Warunek | Stan |
|---|---|
| Konwersja główna `lead_submit` w Ads | **[NIEZWERYFIKOWANA]** – w kontenerze GTM |
| Konwersja dodatkowa `phone_click` (lub połączenia z reklamy) | **[NIEZWERYFIKOWANA]** |
| Consent Mode v2 | **[POTWIERDZONA]** w kodzie (tryb zaawansowany) |
| gclid/gbraid/wbraid zapisywane z leadem | **[POTWIERDZONA]** |
| Landing dopasowany do intencji | częściowo (3 strony) |
| Oferta na bieżący sezon | **brak decyzji** (R1) |
| Szybkie oddzwanianie | **[NIEZWERYFIKOWANA]** |
| Wykluczenia (praca, darmowe, pdf, korepetytor szuka pracy…) | do przygotowania razem z listą fraz |

Werdykt: **jeszcze nie skalować**. Po P0 można ruszyć z małą kampanią Search (frazy ścisłe, harmonogram 7–21, urządzenia z naciskiem na mobile), osobno 1:1 i kursy. Budżet ustala właściciel.

## 5. Plan pomiaru (GTM / GA4 / Ads)

| Zdarzenie (dataLayer) | GA4 | Google Ads | Uwagi |
|---|---|---|---|
| `lead_submit` (+`transactionId`) | `generate_lead` (kluczowe) | **Główna**, deduplikacja po `transaction_id` | dodać enhanced conversions (tel./e-mail, po zgodzie) |
| `phone_click` | `phone_click` | Dodatkowa (nie do optymalizacji na start) | rozważyć numer z przekierowaniem Google |
| `quiz_complete` | `quiz_complete` | Obserwacja | sygnał intencji |
| `quiz_start`, `quiz_step` | lejek quizu | – | gdzie odpadają |
| `cta_click` | `cta_click` | – | które miejsce działa |
| Import offline: „Pierwsza lekcja” | – | Dodatkowa → po 30+ zdarzeniach główna | z arkusza (`gclid`, data) |
| Import offline: „Płacący” + wartość | – | Wartość konwersji | docelowo optymalizacja na wartość |

Arkusz leadów – dodać kolumny: status (Nowy / Kontakt / Pierwsza lekcja / Płacący / Odrzucony + powód), data zmiany, wartość. To zamyka pętlę „reklama → pieniądze”.

## 6. Plan 30 / 60 / 90 dni

**Dni 1–30 (fundament + sezon matury)**
- P0 z audytu (oferta, GTM, test leada, proces oddzwaniania, Search Console).
- Landingi matura 2027 i egzamin ósmoklasisty 2027 (1:1) – po potwierdzeniu oferty i zrzutach do akceptacji.
- Mniejszy baner cookies na mobile, `og:image` na podstronach, sekret webhooka, e-mail w domenie.
- Statusy w arkuszu; start małej kampanii Search, jeśli P0 zamknięte.

**Dni 31–60 (dowody i optymalizacja)**
- Enhanced conversions + import offline „Pierwsza lekcja”.
- Strona „Kto uczy” i zbieranie opinii Google; opinie z oceną na landingach.
- Pierwsze testy A/B (nagłówek hero, kolejność sekcji, długość quizu) – tylko przy wystarczającym ruchu.
- 4–6 treści poradnikowych pod maturę/E8 2027.

**Dni 61–90 (skala)**
- Decyzja o kursach 2027/2028 i kampanii zapisów (wiosna–lato).
- Optymalizacja kampanii na wartość, rozbudowa fraz, remarketing (po zgodzie).
- Program poleceń i proces retencji (przedłużenia pakietów).
- Ocena potrzeby własnego CRM / rezerwacji.

## 7. Pytania do właściciela

1. Czy w sezonie 2026/2027 (matura i egzamin ósmoklasisty w maju 2027) jest jakaś oferta poza 1:1? Czy kursy 2027/2028 są aktualne?
2. Kto prowadzi kursy w poniedziałki o 18:00 – E8 i matura podstawa w tym samym czasie?
3. Ilu jest dziś korepetytorów matematyki i ilu uczniów 1:1 każdy może jeszcze przyjąć (wolne godziny tygodniowo)?
4. Czy fizyka, chemia i biologia są faktycznie dostępne? Kto uczy i ile godzin?
5. Ile płacicie korepetytorowi za godzinę (lub jaki jest koszt godziny)? Jak długo średnio uczeń zostaje?
6. Zasady płatności i odwołań (rozliczenie miesięczne, przełożenie ≥ 24 h, raty za kursy) – aktualne?
7. Czy jest dostęp do GTM, GA4, Google Ads, Search Console? Kto ma uprawnienia administratora?
8. Czy mogę wysłać jeden lead testowy „TEST” przez formularz na produkcji (trafi do arkusza i na e-mail Oliwii)?
9. Kto i jak szybko oddzwania do leadów? Czy są godziny poza 9–18?
10. Czy można założyć e-mail w domenie zdajmatme.com i Profil Firmy w Google?
11. Czy opinie na stronie (zrzuty wiadomości) mają zgodę autorów na publikację?
12. Jaki miesięczny budżet na Ads jest akceptowalny na start i jaki maksymalny koszt pozyskania ucznia?

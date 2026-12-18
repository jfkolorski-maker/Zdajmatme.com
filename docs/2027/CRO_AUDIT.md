# Audyt UI/UX i CRO – produkcja zdajmatme.com (18.12.2026)

Zakres: 21 stron + 404, iPhone 13 (390 px), 320 px, desktop 1440 px (Playwright na buildzie tego samego commitu co produkcja), produkcja w Chrome (sieć, tagi), Lighthouse mobile. Perspektywy: rodzic klasy 4–8, maturzysta, rodzic sceptyczny, osoba po kliknięciu reklamy. Zaakceptowanego designu nie zmieniam.

## Co działa (zostawić)
- H1 każdego landingu powtarza frazę z grupy reklam (message match), cena w pierwszym ekranie (kafelki 110 / 125 / 0 zł).
- Formularz 2 pola (etap + telefon), sukces dopiero po zapisie w arkuszu, przy błędzie numer telefonu.
- Pasek mobilny „Zadzwoń / Umów rozmowę 15 min” zawsze pod kciukiem; chowa się przy formularzu.
- Prawdziwe nagrania lekcji na tablicy, Oliwia z imienia i nazwiska, jasne zasady (odwołanie 24 h, zmiana korepetytora, rozliczenie po miesiącu).
- Licznik dni do egzaminu (konkret, data CKE).
- Wydajność: Lighthouse (mobile, sym. 4G, lab): wydajność 85–95, dostępność 100, dobre praktyki 100, CLS ≤ 0,03, TBT 60–180 ms. LCP 2,8–4,0 s lab (obraz Oliwii w hero); na produkcji CDN Vercel serwuje go z cache.

## Priorytety

### P0 – blokuje skalowanie reklam
| # | Problem | Dlaczego | Rozwiązanie | Status |
|---|---|---|---|---|
| P0-1 | Nie wiadomo, czy lead z reklamy jest liczony (0 konwersji z ok. 300 kliknięć w XII) | bez pomiaru każda złotówka jest w ciemno | test TEST + GTM Preview (`CONVERSION_TRACKING_PLAN.md` §6) | czeka na Juliusza |
| P0-2 | Lead w arkuszu nie ma źródła ani gclid | nie da się policzyć CAC per kampania | zmiana Apps Script (§4 planu pomiaru) | czeka na zgodę |

Strona sama w sobie **nie ma błędu blokującego** płatny ruch: wszystkie ścieżki (telefon, formularz w hero, formularz na dole, menu) działają na 320/390/1440 px, 0 błędów JS, 0 zepsutych linków.

### P1 – duży wpływ na sprzedaż
| # | Problem | Perspektywa | Rozwiązanie | Kto |
|---|---|---|---|---|
| P1-1 | Jedyna twarz to Oliwia; rodzic nie wie, **kto będzie uczył** jego dziecko | sceptyczny rodzic | 3–6 profili korepetytorów (imię, wykształcenie, zdjęcie – za zgodą); sekcja jest przygotowana w kodzie i ukryta | dane od właściciela |
| P1-2 | Opinie to zrzuty wiadomości bez potwierdzonej zgody | wiarygodność + ryzyko prawne | zgody rodziców, zamazane imiona dzieci; docelowo opinie Google | właściciel |
| P1-3 | Brak opinii Google / Profilu Firmy | rodzic sprawdza w Google przed telefonem | Profil Firmy (Warszawa, obszar usług), prośba o opinię po 4. lekcji | właściciel |
| P1-4 | Konkurenci w aukcji (BUKI, GoStudent, Tutore) dają darmową lekcję próbną; my – rozmowę 15 min | porównujący rodzic | **bez lekcji próbnej** (decyzja 17.12). Mocniej eksponować: „płacisz tylko za odbyte lekcje”, „zmiana korepetytora gratis”, „rozliczenie po miesiącu” – są na stronie, warto je mieć w RSA (zrobione w CSV) | — |
| P1-5 | Strona na telefonie ma ok. 13 000 px (ok. 30 ekranów) | osoba z reklamy | nie skracać sekcji; formularz w hero jest (landingi). Mierzyć w Clarity głębokość przewinięcia przed zmianą | obserwacja |
| P1-6 | Terminy kursów grupowych „potwierdzamy telefonicznie” | rodzic E8/maturzysta | podać daty startu albo ukryć kursy z menu do czasu ich ustalenia | właściciel |

### P2 – wartościowe optymalizacje
| # | Problem | Rozwiązanie |
|---|---|---|
| P2-1 | Na iPhonie hero zaczyna się dużym zdjęciem; H1 i cena częściowo pod paskiem | test A/B: niższe zdjęcie na landingach Ads (AB_TEST_BACKLOG #1) – po zebraniu 2 tygodni danych |
| P2-2 | Zdarzenia lejka (`cta_click`, `lead_form_start`) nie trafiają do GA4 | tagi w GTM (ANALYTICS_AUDIT) |
| P2-3 | Brak wyboru godziny rozmowy w formularzu | test kalendarza (AB #2) przy dużej liczbie nieodebranych |
| P2-4 | Render-blocking CSS ok. 0,6 s w labie na landingu matury | zostawić; poprawa marginalna wobec ryzyka zmian stylu |

### P3 – drobne
| # | Problem | Status |
|---|---|---|
| P3-1 | Strona 404 miała canonical „/” | **naprawione** w gałęzi |
| P3-2 | Daty `lastmod` w sitemapie sprzed wdrożenia | **naprawione** |
| P3-3 | Część tytułów > 60 znaków (matura 80, E8 81, poradnik E8 81) – Google utnie końcówkę „| ZdajMatme” | zostawić (fraza na początku) |
| P3-4 | Duplikaty dokumentów `COMPETITOR_RESEARCH.md` i `CUSTOMER_RESEARCH.md` w `docs/2027/` i `docs/2027/research/` | porządki przy okazji |

## Ścieżki konwersji – wynik testu
| Ścieżka | 320 | 390 | 1440 | Uwagi |
|---|---|---|---|---|
| Reklama → landing → „Zadzwoń” (pasek) | OK | OK | OK | `tel:+48730170804`, `phone_click` |
| Landing → formularz w hero → numer → wysłane | OK | OK | OK | demo lokalnie; produkcja czeka na TEST |
| Landing → „Umów rozmowę 15 min” → formularz na dole | OK | OK | OK | |
| Formularz: pusty numer | OK | OK | OK | „Podaj numer telefonu.”, fokus na polu |
| Strona główna → menu → etap nauki | OK | OK | OK | |
| Stary adres .php | OK | | | 301 → nowy adres |
| Nieistniejący adres | OK | OK | OK | 404 z etapami nauki i telefonem |

## Odpowiedzi na obiekcje rodziców – pokrycie na stronie
| Obiekcja | Odpowiedź na stronie | Ocena |
|---|---|---|
| Ile to kosztuje? | hero + cennik + kalkulator | dobrze |
| Kto będzie uczył? | tylko Oliwia | **luka (P1-1)** |
| Czy online działa? | nagrania lekcji, /jak-wyglada-lekcja | dobrze |
| A jak nie będzie pasować? | zmiana korepetytora gratis | dobrze |
| Czy muszę kupić pakiet? | FAQ „Czy muszę od razu kupić pakiet?” | dobrze |
| Czy to sprawdzona firma? | dane spółki w stopce; brak opinii Google | **luka (P1-3)** |
| Czy zdążymy do egzaminu? | plan tydzień po tygodniu, licznik dni | dobrze |

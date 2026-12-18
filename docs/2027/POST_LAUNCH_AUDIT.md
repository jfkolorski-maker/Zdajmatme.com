# Audyt powdrożeniowy ZdajMatme.com – podsumowanie zarządcze (18.12.2026)

Zakres: produkcja zdajmatme.com po wdrożeniu nowej strony (PR 17–20, 15), konta Google (GA4, GTM, Ads, Search Console – tylko odczyt), Planer słów kluczowych, Google Trends, kod źródłowy. Szczegóły w plikach obok (lista na dole).

## Odpowiedzi w skrócie

**Co działa?** Domena, SSL, przekierowania, indeksowanie, sitemap (GSC: Sukces, 21 stron), 21 stron bez błędów na telefonie i desktopie. GTM i GA4 zbierają dane z poszanowaniem zgód (Consent Mode v2), ruch z Ads jest rozpoznawany (`google / cpc`). Formularz liczy konwersję dopiero po zapisie w arkuszu. Reklamy mają CTR 11,6% i CPC 1,47 zł.

**Co nie działa?**
1. **Nie mamy dowodu, że lead z reklamy jest liczony** – 0 konwersji z ok. 300 kliknięć w grudniu, test produkcyjny nie odbył się.
2. **Arkusz leadów nie zapisuje źródła ani gclid** – strona je wysyła, Apps Script je gubi. Nie da się policzyć kosztu pozyskania ucznia per kampania ani zaimportować sprzedaży do Ads.
3. **GA4 nie ma kluczowych zdarzeń** (`formularz`, `telefon` nieoznaczone) – raporty pokazują 0 konwersji.
4. Konwersja „telefon” to **kliknięcie** numeru, nie rozmowa.
5. 60% budżetu idzie na hasła, których Google nie pokazuje; widoczne hasła to w dużej części miejscowości i pytania o cenę.

**Jakie błędy wykryłem?** Powyższe 5 + kanibalizacja `/` i `/korepetycje-indywidualne`, canonical strony 404 na „/”, stare daty w sitemapie, brak tagów GA4 dla 5 zdarzeń lejka, GSC niepołączone z GA4, alert bezpieczeństwa w Ads, dostęp agencji zewnętrznej do GA4.

**Co naprawiłem (gałąź, PR do zatwierdzenia)?** 404 bez canonical; daty `lastmod` w sitemapie; zgłoszenie z formularza zawiera stan zgody reklamowej (`ad_consent`), bez którego importu offline nie wolno robić. Plus komplet dokumentów i plików do Ads Editor. Na produkcji i w kontach **nic nie zmieniałem**.

**Jakich dostępów potrzebuję?** Patrz lista niżej (5 pozycji, wszystko przez Twoją przeglądarkę – bez haseł).

**Co musimy skonfigurować?** (kolejność) 1) test TEST, 2) Apps Script z atrybucją, 3) GA4 kluczowe zdarzenia + połączenie z GSC, 4) numer przekierowujący Google dla połączeń, 5) tagi GA4 lejka w GTM, 6) import kampanii jako wstrzymane, 7) import offline od 2. tygodnia stycznia.

**Ile na etap testowy?** Etap A (do 3.01): obecne 50 zł/d. Etap B (4–17.01): **150 zł/d ≈ 2 100 zł**. Cały styczeń maksymalnie 6–11 tys. zł i tylko po spełnieniu bramek.

**Warunki przed skalowaniem:** pomiar potwierdzony testem; arkusz zapisuje źródło i Click ID; ≥ 10 płacących z Ads przy CAC ≤ 240 zł; wolne godziny korepetytorów ≥ 2× planu; Twoja zgoda.

**Czy strona jest gotowa na płatny ruch?** **Strona – tak. Pomiar – jeszcze nie.** Można utrzymać obecne 50 zł/d, ale nie zwiększać budżetu, dopóki nie przejdzie test leada i atrybucja w arkuszu.

**Czy 300 uczniów w styczniu jest realne?** **Nie z Google Search.** Planer: „korepetycje matematyka” 8 100 wyszukiwań/mies., wszystkie frazy z intencją zakupu razem ok. 15–20 tys.; w aukcjach mamy 23% udziału. Podaż to ok. 4 500–9 000 kliknięć w styczniu. Model bazowy: **ok. 100 uczniów przy ok. 24 tys. zł**; więcej pieniędzy nie kupi więcej kliknięć. Realny cel: 60–120 uczniów, a do tego potrzeba ok. 10 korepetytorów z wolnymi godzinami (300 uczniów = ok. 28).

## Brakujące dostępy i dane – jedna lista
| # | Co | Po co | Jak udostępnić |
|---|---|---|---|
| 1 | Zgłoszenie TEST z telefonu | dowód pomiaru | otwórz `https://zdajmatme.com/korepetycje-matematyka-matura?gclid=TEST_ZM_1812`, zaakceptuj cookies, wyślij numer firmowy z dopiskiem TEST w kroku 2, napisz mi godzinę |
| 2 | Edycja Apps Script arkusza leadów | atrybucja | arkusz → Rozszerzenia → Apps Script; albo zgoda, żebym wkleił kod przez Twoją przeglądarkę (konto Oliwii) |
| 3 | Zgoda na zmiany w GA4/GTM/Ads (bez wydatków) | kluczowe zdarzenia, tagi lejka, konwersja połączeń, import kampanii wstrzymanych | jedna decyzja „tak” na karcie – robię w Browser 1 |
| 4 | Eksport Planera z miesięcznymi wolumenami (CSV) | sezonowość per fraza | Planer → plan „Plan od gru 18, 2026” → Pobierz → CSV (albo zgoda na pobranie przeze mnie) |
| 5 | Dane od właściciela (model) | prognoza zamiast symulacji | `FINANCIAL_MODEL.md` §6: korepetytorzy i wolne godziny, close rate, retencja, pakiety, koszty stałe, kto dzwoni |

## Dokumenty
`DOMAIN_MIGRATION_AUDIT.md` · `ANALYTICS_AUDIT.md` · `CONVERSION_TRACKING_PLAN.md` · `GOOGLE_SEARCH_CONSOLE_AUDIT.md` · `GOOGLE_ADS_STRATEGY.md` · `KEYWORD_RESEARCH.csv` · `NEGATIVE_KEYWORDS.csv` · `GOOGLE_ADS_CAMPAIGNS.csv` · `LANDING_PAGE_MAP.md` · `SEO_AUDIT.md` · `SEO_12_MONTH_ROADMAP.md` · `CRO_AUDIT.md` · `FINANCIAL_MODEL.md` (+ `model/scenarios.py`) · `SALES_OPERATIONS.md` · `JANUARY_2027_GROWTH_PLAN.md` · `LAUNCH_CHECKLIST.md`

Research konkurencji z 14–17.12 (`COMPETITOR_RESEARCH.md`) jest aktualny; nowe fakty z konta (analiza aukcji) są w `GOOGLE_ADS_STRATEGY.md` §2.

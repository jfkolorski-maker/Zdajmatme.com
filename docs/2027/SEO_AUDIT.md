# Audyt SEO nowej strony (18.12.2026)

Narzędzia: crawl Playwright 23 adresów (tytuły, opisy, canonical, robots, H1/H2, JSON-LD, linki), Lighthouse SEO, Search Console, Planer słów kluczowych (wolumeny), Google Trends. Brak dostępu do Ahrefs/Semrush/Senuto – profil linków i widoczność konkurencji oznaczone jako niezweryfikowane.

## 1. Technical SEO – wynik
| Element | Stan |
|---|---|
| Indeksowalność | produkcja `index, follow`; `robots.txt` OK; sitemap 21 URL „Sukces” |
| Canonical | samoodwołujące na 21 stronach; 404 bez canonical (poprawione) |
| Przekierowania | 301 starych `.php` (1 skok), `www` → apex 308, HTTP → HTTPS |
| Kody | 21 × 200, 404 dla nieistniejących |
| Mobile | 0 przewijania w poziomie 320/390 px, Lighthouse dostępność 100 |
| Wydajność (lab) | Lighthouse mobile 85–95; CLS ≤ 0,03; LCP 2,8–4,0 s (lab, lokalnie) |
| CWV (dane z pola) | brak – za mały ruch (CrUX). Obserwować w GSC od ok. 1 000 wizyt/mies. |
| Dane strukturalne | Organization/EducationalOrganization, Service, FAQPage, BreadcrumbList, Course (kursy), Article (poradniki); brak AggregateRating (słusznie – brak zweryfikowanych ocen) |
| Nagłówki | dokładnie 1 H1 na każdej stronie; H1 zawiera frazę główną |
| Meta | opisy 112–158 znaków; tytuły 27–81 znaków (5 tytułów > 70 – utną się końcówki „| ZdajMatme”, fraza zostaje) |
| Linkowanie wewnętrzne | menu „Dla kogo”, stopka ze wszystkimi etapami, „Zobacz też” na stronach SEO; 0 zepsutych linków |
| Podglądy Vercel | noindex + `X-Robots-Tag` + pusta sitemap – nie konkurują z produkcją |

## 2. On-page – mapa fraza → strona → optymalizacja
| Fraza (wolumen PL/mies.) | Intencja | Aktualna strona | Rekomendacja | Priorytet |
|---|---|---|---|---|
| korepetycje z matematyki online (720), korepetycje matematyka online (1 000) | transakcyjna | / i /korepetycje-indywidualne (**kanibalizacja**: oba tytuły „Korepetycje z matematyki online 1:1 …”) | / zostaje na „korepetycje z matematyki online”; /korepetycje-indywidualne przesunąć na „korepetycje indywidualne z matematyki / korepetytor matematyki” (tytuł + H1 + akapit) | P1 |
| korepetycje online (1 300) | wiele przedmiotów | /korepetycje-online | OK (matematyka + fizyka/chemia/biologia) | — |
| ile kosztują korepetycje z matematyki (390) | cena | /cennik | dopisać krótką sekcję „od czego zależy cena” + porównanie modeli (marketplace vs szkoła) bez nazw firm | P2 |
| przygotowanie do matury z matematyki (480) | mieszana | /korepetycje-matematyka-matura | OK; dodać FAQ „ile lekcji przed maturą” | P2 |
| matura podstawowa / rozszerzona matematyka (6 600 / 18 100) | informacyjna | /poradnik/matura-2027-matematyka | rozbudować: wymagania CKE, struktura arkusza, plan 16 tygodni; osobny poradnik dla rozszerzenia | P1 (treść) |
| egzamin ósmoklasisty matematyka (22 200) | informacyjna | /poradnik/egzamin-osmoklasisty-2027-matematyka | rozbudować: struktura arkusza, działy, plan do 11.05 | P1 (treść) |
| próbna matura matematyka (390, +247% / 3 mies.) | informacyjna, sezonowa | brak | nowy poradnik „Wynik próbnej matury – co dalej?” do 4.01 | P1 |
| zaległości z matematyki | problemowa | /zaleglosci-z-matematyki | OK | — |
| korepetycje z matematyki warszawa (140) | lokalna | /korepetycje-matematyka-warszawa | uczciwie online; wesprzeć Profilem Firmy w Google (obszar usług) | P2 |
| kurs maturalny matematyka (720) | kurs | /kurs-maturalny | uzupełnić daty startu (bez nich strona słabo konwertuje i nie dostanie rich results Course) | P2 (czeka na właściciela) |

## 3. Off-page i autorytet
- Profil linków: **brak danych** (Ahrefs/Semrush niedostępne). Obserwacja: domena była na starym hostingu PHP; GSC → Linki pokaże dane po kilku dniach.
- Konkurencja organiczna (obserwacja SERP 17.12, `research/KEYWORD_RESEARCH.md` §2): frazy ogólne zajmują marketplace’y (e-korepetycje, BUKI, Superprof, OLX, GoStudent). Szansa jest w long tail (klasa, egzamin, problem) i w treściach egzaminacyjnych.
- Działania (bez sztucznych linków): Profil Firmy w Google, wpisy w katalogach szkół/korepetycji z NAP zgodnym ze stopką, współpraca z 2–3 nauczycielami/blogami edukacyjnymi (gościnne materiały z zadaniami), lokalne media (komentarz ekspercki przed maturą), opinie rodziców.

## 4. Jakość treści
- Treści ofertowe: konkretne, bez obietnic wyników, z ceną i zasadami – zgodne z wytycznymi „helpful content”.
- Poradniki: daty CKE ze źródłem (bip.cke.gov.pl), poprawne. Za krótkie wobec konkurencji (640–680 słów) przy frazach 5–22 tys./mies.
- Zasada dalszej pracy: każdy materiał matematyczny sprawdza osoba z wykształceniem matematycznym (Oliwia lub korepetytor) przed publikacją; żadnych masowych tekstów AI.

## 5. Ryzyka
| Ryzyko | Prawdopodobieństwo | Działanie |
|---|---|---|
| Kanibalizacja / i /korepetycje-indywidualne | średnie | rozdzielić intencje (P1 wyżej) |
| Strony SEO podobne do siebie (szablon OfferPage/LandingPage) uznane za mało unikalne | niskie–średnie | każda strona ma inne H1, FAQ, przykłady zadań; dopisywać unikalne akapity |
| Brak linków zewnętrznych | wysokie | plan off-page (§3) |

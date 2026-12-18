# Audyt migracji domeny – zdajmatme.com (18.12.2026, ok. 18:30)

Źródła: Vercel API (konfiguracja domen i wdrożeń), pobranie stron produkcji przez Vercel (`web_fetch_vercel_url`), prawdziwa przeglądarka Chrome właściciela (żądania sieciowe), Search Console (konto firmowe), lokalny build tego samego commitu `de54db8` (Playwright, 23 adresy × 320/390/1440 px).

## Wynik: migracja poprawna, brak ryzyka utraty widoczności

| Obszar | Stan | Dowód |
|---|---|---|
| Wdrożenie produkcyjne | OK | Vercel: `dpl_J2tFTP1ktJZHnebDgwd4KQ3JRAce`, commit `de54db8` = `origin/main` (PR 15 Clarity), stan READY |
| DNS apex `zdajmatme.com` | OK | rekord A `216.198.79.1` (Vercel), `misconfigured: false`; serwery nazw LH.pl (`ns.lh.pl`, `ns2.lighthosting.net`) |
| DNS `www` | OK | CNAME `b8f43ad40f7b9ffd.vercel-dns-017.com` (zalecany przez Vercel) |
| `www` → apex | OK | Vercel: przekierowanie 308 `www.zdajmatme.com` → `zdajmatme.com` (jeden skok) |
| SSL / HTTPS | OK | certyfikat Vercel (HTTP-01), nagłówek `strict-transport-security: max-age=63072000` |
| HTTP → HTTPS | OK | `http://zdajmatme.com/kurs-maturalny.php` w Chrome → `https://zdajmatme.com/kurs-maturalny` |
| Stare adresy `.php` / `.html` | OK | 11 przekierowań 301 w `next.config.ts`, każde na odpowiednik (nie na stronę główną) |
| Kody odpowiedzi | OK | 21 stron z sitemapy = 200; nieistniejący adres = 404 z własną stroną (etapy nauki + telefon) |
| Linki wewnętrzne | OK | 0 zepsutych i 0 przekierowanych linków wewnętrznych na 23 stronach |
| Canonical | OK (1 poprawka) | każda strona wskazuje sama siebie (`https://zdajmatme.com/...`). Strona 404 dziedziczyła canonical „/” – **poprawione** w gałęzi |
| `robots.txt` | OK | `Allow: /`, `Disallow: /api/`, link do sitemapy |
| `meta robots` / `X-Robots-Tag` | OK | produkcja: `index, follow`, brak `X-Robots-Tag`. Blokada `noindex` działa tylko na podglądach (VERCEL_ENV ≠ production) – sprawdzone w kodzie i w nagłówkach produkcji |
| Pozostałości makiety | OK | na produkcji brak paska „Wersja demonstracyjna”, formularz w trybie live (LEAD_WEBHOOK_URL ustawiony) |
| `sitemap.xml` | OK (1 poprawka) | 21 adresów, Search Console: „Sukces”, odczyt 18.12.2026, wykryto 21 stron. Daty `lastmod` były sprzed wdrożenia 18.12 – **poprawione** na 2026-12-18 |
| Błędy konsoli | OK | 0 błędów JS na 21 stronach × 3 szerokości (jedyny błąd to oczekiwane 404 na stronie 404) |
| Mobile | OK | 0 przewijania w poziomie przy 320, 390 i 1440 px |
| Nagłówki bezpieczeństwa | OK | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` |

## Porównanie z poprzednią stroną
- Strona 2026 (Next.js, do 17.12) miała **te same adresy**, nowa dodała 4 (`/korepetycje-matematyka-matura-rozszerzona`, `/zaleglosci-z-matematyki`, `/jak-wyglada-lekcja`, szkic `/program-polecen` z noindex). Żaden adres nie zniknął (porównanie drzewa `src/app` commitów `2f7aebd` i `de54db8`).
- Strona PHP (do 2.12.2026): znane adresy `.php`/`.html` mają 301. Archiwum Wayback jest zablokowane z kontenera, więc pełnej listy starych adresów PHP nie da się potwierdzić. Raport „Strony” w Search Console jest w trakcie przetwarzania („sprawdź jutro”).
- **Widoczność przed migracją praktycznie nie istniała:** Search Console (usługa domenowa od 16.12) pokazuje 28 wyświetleń, 0 kliknięć, śr. pozycja 4,3, wyłącznie zapytania brandowe („zdaj mature”, „matme”). Nie ma czego stracić – ryzyko utraty ruchu organicznego jest pomijalne.

## Mapa przekierowań 301 (stan aktualny)
| Stary adres | Nowy adres |
|---|---|
| /index.php, /index.html | / |
| /korepetycje-indywidualne.php | /korepetycje-indywidualne |
| /kurs-osmoklasisty.php | /kurs-osmoklasisty |
| /kurs-maturalny.php | /kurs-maturalny |
| /o-nas.php | /o-nas |
| /kontakt.php | /kontakt |
| /polityka-prywatnosci.php, .html | /polityka-prywatnosci |
| /regulamin.php, .html | /regulamin |

Jeśli raport „Strony → Nie znaleziono (404)” w Search Console pokaże inne stare adresy, dopisujemy je do tej listy z odpowiednikiem tematycznym (nie na stronę główną).

## Uwagi drobne
- Vercel oznacza IP apex jako „optional-change” (rekomenduje 216.150.1.1 / 216.150.16.1). Obecny adres działa; zmiana w LH.pl jest opcjonalna, bez pilności.
- Podglądy Vercel mają osobny `noindex` + pustą sitemapę – dobrze, bo nie konkurują z produkcją.

# Audyt Google Search Console (18.12.2026)

Usługa: **domenowa `sc-domain:zdajmatme.com`**, zweryfikowana przez DNS w LH.pl 16.12.2026 (konto Google Oliwii). Odczyt tylko do podglądu.

## Stan
| Raport | Wynik | Uwagi |
|---|---|---|
| Skuteczność (16 mies.) | dane tylko z 15–16.12: **0 kliknięć, 28 wyświetleń, CTR 0%, śr. pozycja 4,3** | usługa ma 2 dni; opóźnienie raportu ok. 2 dni |
| Zapytania | „zdaj mature” (4), „zdajmature” (4), „zdaj maturę” (3), „"nauka online"” (3), „matme”, „"korepetycje"”, „matmę” | wyłącznie brand i przypadkowe; **brak widoczności na frazy ofertowe** |
| Mapy witryn | `https://zdajmatme.com/sitemap.xml` – **Sukces**, przesłana i odczytana 18.12, wykryto 21 stron | OK |
| Indeksowanie stron | „Przetwarzamy dane – sprawdź ponownie jutro” | nowa usługa |
| Ręczne działania | **Nie wykryto problemów** | OK |
| Core Web Vitals | brak danych (za mały ruch na dane z Chrome UX Report) | mierzyć w labie + GA4 |
| Połączenie z GA4 | **brak** (GA4 sam to proponuje) | P1: połączyć |

## Przed i po migracji
Porównanie jest niemożliwe w Search Console, bo przed 16.12 nie było usługi. Pośrednio: przed migracją 2.12 i 18.12 strona była zindeksowana praktycznie tylko na stronę główną (pamięć projektu 16.12), a zapytania to brand. **Migracja nie zabrała ruchu, bo ruchu organicznego nie było.** To dobra wiadomość dla bezpieczeństwa migracji i zła dla pozycji wyjściowej: SEO startuje od zera.

## Strony wymagające uwagi
1. `/korepetycje-matematyka-matura`, `/korepetycje-matematyka-egzamin-osmoklasisty`, `/korepetycje-online`, `/cennik` – główne strony ofertowe: zgłosić do indeksowania (URL Inspection → „Poproś o zindeksowanie”), jeśli po 7 dniach nadal „Wykryto – obecnie nie zindeksowano”.
2. Nowe adresy z 18.12: `/korepetycje-matematyka-matura-rozszerzona`, `/zaleglosci-z-matematyki`, `/jak-wyglada-lekcja` – jw.
3. `/poradnik/*` – strony informacyjne z największym potencjałem ruchu (frazy 5–22 tys./mies.).

## Plan monitorowania – pierwsze 30 dni
| Kiedy | Co sprawdzić | Próg alarmu | Działanie |
|---|---|---|---|
| 19–20.12 | Indeksowanie stron: lista „Nie zindeksowano” i powody | jakakolwiek strona z sitemapy z „noindex” lub „błąd przekierowania” | sprawdzić nagłówki, poprawić |
| 19.12 | Połączyć GSC z GA4 | — | Administracja GA4 → Połączenia z Search Console |
| 22.12 | URL Inspection 4 stron ofertowych | „Wykryto – nie zindeksowano” | Poproś o zindeksowanie |
| co tydzień (pon.) | Skuteczność → Strony / Zapytania (28 dni) | spadek wyświetleń brandu | sprawdzić indeks strony głównej |
| co tydzień | Indeksowanie → 404 | stare adresy PHP | dopisać 301 w `next.config.ts` |
| 5.01 | Zapytania z wyświetleniami > 50 i pozycją 8–20 | — | dopisać sekcję/FAQ na właściwej stronie |
| 15.01 | Mapy witryn: liczba zindeksowanych / przesłanych | < 15 z 21 | analiza jakości treści stron niezindeksowanych |
| 18.01 | Podsumowanie 30 dni | — | raport do `SEO_AUDIT.md` |

## Instrukcja (gdyby trzeba było założyć od nowa)
Usługa jest gotowa. Dla porządku: Search Console → Dodaj usługę → **Domena** → `zdajmatme.com` → rekord TXT `google-site-verification=…` w LH.pl (Serwery → serwer → Strony WWW zdajmatme.com → Edytuj DNS) → Zweryfikuj. Dodać Juliusza jako właściciela (Ustawienia → Użytkownicy i uprawnienia), żeby dostęp nie zależał od jednego konta.

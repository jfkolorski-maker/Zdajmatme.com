# Plan startu, migracji i gotowość produkcyjna

## Migracja (gałąź `redesign-2027` → `main`)
1. Właściciel ogląda zrzuty i podgląd (Vercel preview, noindex, formularz demo).
2. Właściciel odpowiada na pytania z `VERIFIED_BUSINESS_DATA.md` (min.: zgody na opinie, zdjęcia, abonament).
3. Test na podglądzie z `LEAD_DELIVERY=live` (zmienna tylko dla preview): 3 leady testowe do arkusza, sprawdzenie e-maila i kolumn.
4. Zgoda właściciela na merge (repo CLAUDE.md). Merge = publikacja na zdajmatme.com.
5. Po publikacji: GTM Preview (lead_submit, phone_click), test konwersji w Ads, Search Console – zgłoszenie sitemap, sprawdzenie 301 ze starych .php.
6. Plan wycofania: „Instant Rollback” w Vercel do poprzedniego deploymentu (1 klik).
7. Data obowiązywania polityki prywatności do zmiany w dniu publikacji (treść formularza zmieniona).

## Harmonogram (propozycja)
| Data | Krok |
|---|---|
| 18–20.12 | przegląd właściciela, odpowiedzi na pytania |
| 21–23.12 | poprawki, test webhooka na podglądzie |
| 27–29.12 | publikacja (po zgodzie), pomiar – etap A Ads |
| 28–30.12 | nowe kampanie wgrane wstrzymane, weryfikacja reklam |
| 2–3.01 | start kampanii (po zgodzie na budżet) |
| 4–15.01 | okno „po próbnej”, etap B → C |

## Gotowość produkcyjna (5 statusów)
Statusy: **GOTOWE** · **GOTOWE NA DEMO** (działa, ale bez produkcyjnych danych/integracji) · **CZEKA NA WŁAŚCICIELA** · **CZEKA NA ZGODĘ** · **NIE ZROBIONE**

| Element | Status |
|---|---|
| Strona: 22 podstrony, mobile, desktop | GOTOWE |
| Formularz 2-krokowy + walidacja + idempotencja | GOTOWE NA DEMO |
| Wysyłka leadów do arkusza (webhook) | CZEKA NA ZGODĘ (kod bez zmian w kontrakcie, test na preview z LEAD_DELIVERY=live) |
| Tryb demo (noindex, brak tagów, brak wysyłki) | GOTOWE |
| GTM: lead_submit, phone_click | GOTOWE (nazwy zachowane) |
| GTM: nowe zdarzenia GA4 | NIE ZROBIONE |
| Opinie (zrzuty) | CZEKA NA WŁAŚCICIELA (zgody, imiona dzieci) |
| Zdjęcia Oliwii | CZEKA NA WŁAŚCICIELA (potwierdzenie) |
| Kursy grupowe – daty startu | CZEKA NA WŁAŚCICIELA |
| Program poleceń | CZEKA NA WŁAŚCICIELA (szkic noindex) |
| Polityka prywatności – nowa data | CZEKA NA ZGODĘ (przy publikacji) |
| Kampanie Ads (struktura, RSA, wykluczenia) | CZEKA NA ZGODĘ (budżet) |
| Model finansowy | GOTOWE NA DEMO (założenia do podmiany) |
| Publikacja na zdajmatme.com | CZEKA NA ZGODĘ |
| Test na iPhone / Lighthouse | NIE ZROBIONE |

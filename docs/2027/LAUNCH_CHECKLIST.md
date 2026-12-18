# Checklista przed skalowaniem płatnego ruchu (stan 18.12.2026)

Statusy: ✅ zrobione i sprawdzone · ⏳ czeka na właściciela · 🔒 czeka na zgodę · ☐ do zrobienia

## Strona i domena
- ✅ Produkcja = `main` (`de54db8`), Vercel READY, rollback możliwy (poprzednie wdrożenia oznaczone jako kandydaci)
- ✅ DNS apex + www, SSL, HSTS, www → apex 308, HTTP → HTTPS
- ✅ 301 starych adresów `.php`/`.html`
- ✅ `index, follow` na produkcji, noindex tylko na podglądach
- ✅ sitemap 21 URL „Sukces” w GSC, robots.txt
- ✅ 0 błędów JS, 0 zepsutych linków, 0 przewijania w bok (320/390/1440)
- 🔒 Poprawki z tej gałęzi: 404 bez canonical, daty sitemapy, zgoda reklamowa w zgłoszeniu (PR do zatwierdzenia)
- ⏳ Test na prawdziwym iPhonie (Safari) – 10 min

## Formularz i leady
- ✅ Kod: `lead_submit` tylko po zapisie w arkuszu; błąd = numer telefonu; deduplikacja `transaction_id`
- ⏳ Zgłoszenie TEST z telefonu (z akceptacją cookies, z adresu z `?gclid=TEST_ZM_1812`) → sprawdzam arkusz, logi Vercel, Ads
- 🔒 Apps Script: 8 kolumn atrybucji (`CONVERSION_TRACKING_PLAN.md` §4)
- ☐ Kolumny CRM: Korepetytor, Data 1. lekcji, Opłacone lekcje, Przychód, Powód utraty; lista statusów 1–10

## Analityka
- ✅ GTM `GTM-KTRQV4NG` v5 działa; GA4 `G-VHR08GB2JW` zbiera dane; Consent Mode v2 (denied domyślnie) respektowany
- ✅ SPA: `page_view` przy zmianie podstrony; brak podwójnego GA4
- ✅ Ads ↔ GA4 połączone; ruch `google / cpc` rozpoznawany
- 🔒 GA4: `formularz` i `telefon` jako kluczowe zdarzenia
- 🔒 GTM: tagi GA4 dla `cta_click`, `lead_form_start`, `form_step_complete`, `video_play`, `calculator_use` + parametry; publikacja v6
- 🔒 GA4 ↔ Search Console
- 🔒 Ads: konwersja „Połączenia ze strony” (numer przekierowujący, ≥ 60 s) jako główna; kliknięcie `tel:` jako dodatkowa
- ☐ Ads: szablon śledzenia z UTM na poziomie konta
- ☐ Import offline (od tygodnia 2 stycznia): akcje „Lead zakwalifikowany”, „Nowy uczeń”, „Pakiet” + zakładka „Import Ads”

## Google Ads
- ✅ Struktura 4 kampanii, 10 grup, 46 fraz, 10 RSA, 57 wykluczeń przygotowana (`GOOGLE_ADS_CAMPAIGNS.csv`)
- 🔒 Import w Ads Editor jako **wstrzymane**
- 🔒 Budżet etapu B (150 zł/d) – decyzja właściciela
- ⏳ Alert „Chroń konto przed nieuprawnionymi działaniami” – sprawdzić (weryfikacja dwuetapowa)
- ⏳ Przegląd dostępu osób trzecich (agencja `the-first.pl` w GA4)

## Operacje
- ⏳ Liczba korepetytorów i ich wolne godziny w styczniu
- ⏳ Kto prowadzi rozmowy 15 min i ile dziennie
- ⏳ Standard: oddzwonienie ≤ 15 min (9–20)
- ⏳ Daty startu kursów grupowych / decyzja o ukryciu
- ⏳ Zgody na zrzuty opinii; profile korepetytorów; Profil Firmy w Google

## Warunki przed skalowaniem (wszystkie)
1. Pomiar potwierdzony testem (lead i połączenie) – w Ads i w arkuszu.
2. Arkusz zapisuje źródło i Click ID.
3. ≥ 10 płacących uczniów z Ads i CAC ≤ 240 zł.
4. Wolne godziny korepetytorów ≥ 2× planowanych nowych uczniów.
5. Zgoda Juliusza na budżet.

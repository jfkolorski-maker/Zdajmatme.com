# Plan pomiaru

Na podglądach (preview) nie ładuje się żaden tag. Na produkcji: GTM `GTM-KTRQV4NG` + Consent Mode v2 (bez zgody tylko sygnały bez cookies).

## Zdarzenia (dataLayer → GTM)
| Zdarzenie | Kiedy | Parametry | GTM / Ads |
|---|---|---|---|
| `lead_submit` | serwer potwierdził krok 1 | transactionId (lead_id), leadType, level, placement | **konwersja Ads** (istniejący tag) + GA4 key event |
| `phone_click` | klik w numer | placement | konwersja dodatkowa |
| `cta_click` | klik w „Umów rozmowę” | placement, label | GA4 |
| `lead_form_start` | pierwsza interakcja z formularzem | placement | GA4 (lejek) |
| `form_step_complete` | krok 2 wysłany | step, placement | GA4 |
| `video_play` | odtworzenie nagrania lekcji | video | GA4 |
| `calculator_use` | zmiana w kalkulatorze | placement | GA4 |

Bez danych osobowych w analityce: telefon, imię i wiadomość nigdy nie trafiają do dataLayer ani URL-a (sprawdzone testem formularza: dataLayer zawiera tylko powyższe pola).

## Do zrobienia w GTM (po zgodzie, przed publikacją)
Dodać tagi GA4 dla nowych zdarzeń (lead_form_start, form_step_complete, video_play, calculator_use, cta_click). Istniejące wyzwalacze `lead_submit` i `phone_click` działają bez zmian.

## Centrum dowodzenia (widoki ról)
| Rola | Co widzi codziennie | Źródło |
|---|---|---|
| Właściciel | wydatki, zgłoszenia, płacący uczniowie, CAC, wolne godziny | Ads + arkusz CRM |
| Sprzedaż | nowe leady, czas do pierwszego telefonu, statusy 1–4 | arkusz CRM |
| Marketing | koszt zgłoszenia per kampania/landing, wyszukiwane hasła | Ads + GA4 |
| Koordynacja | uczniowie bez korepetytora, obłożenie korepetytorów | arkusz CRM |

Dashboard nie został zbudowany na prawdziwych danych (brak dostępu do konta Ads/GA4/arkusza w tej sesji). Każdy demo-dashboard musi być oznaczony jako symulacja.

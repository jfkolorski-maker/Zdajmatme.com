# Raport QA (17.12.2026, lokalny build produkcyjny `next build` + `next start`, Chrome przez Playwright)

## Wyniki automatyczne
| Test | Wynik |
|---|---|
| `npm run typecheck` | OK, 0 błędów |
| `npm run lint` | OK, 0 błędów i ostrzeżeń |
| `npm test` (schemat leadów, 16 testów + consent) | OK |
| `npm run build` | OK, 30 tras statycznych + /api/leads |
| 22 strony × 320 / 390 / 1440 px | 0 przewijania w bok, 0 błędów konsoli, 0 niezaładowanych obrazów |

## Test formularza end-to-end (390 px, landing E8, ?gclid=TEST123)
1. Puste wysłanie → komunikat „Podaj numer telefonu.”, etap nauki wstępnie zaznaczony (E8) – OK.
2. Numer 730 170 804 → POST /api/leads `stage=callback`, gclid w atrybucji, placement `lp_e8` – OK.
3. Odpowiedź serwera `demo:true` → krok 2 z nagłówkiem „Wersja demonstracyjna…” (nie udaje prawdziwego przyjęcia) – OK.
4. Krok 2 → POST `stage=details` z tym samym submissionId – OK; ekran końcowy demo – OK.
5. dataLayer: brak jakichkolwiek danych osobowych; na podglądzie brak GTM – OK.

## Znalezione i naprawione w trakcie
| Problem | Poprawka |
|---|---|
| Przewijanie w bok na telefonie (nagłówek z podkreśleniem `nowrap`) | podkreślenie zawija się z tekstem |
| Program kursu na desktopie rozlany na 22 kolumny | układ 2 × 11 |
| Nagłówek H1 na desktopie wchodził na zdjęcie | j.w. |
| Pasek mobilny zasłaniał przycisk w hero | chowa się przy CTA hero, formularzu i stopce |
| Krok 2 formularza: jasny tekst na białym tle | kolory formularza w zielonej sekcji |
| Po wysłaniu strona „uciekała” do stopki | przewinięcie do karty + fokus na nagłówku |
| Komunikat „Zgłoszenie przyjęte” w wersji demo | osobny komunikat demo |
| Kremowy pas pod stopką na telefonie | stopka pokrywa miejsce paska |
| To samo zdjęcie dwa razy na stronie (DNA-09) | usunięty awatar w sekcji założycielki |
| Niezweryfikowane twierdzenia („rozmowa z korepetytorem”, „dzwonisz pod jej numer”) | usunięte |

## Nie sprawdzone (do zrobienia)
- Prawdziwy iPhone 13 / Safari (test był w Chrome z emulacją mobile).
- Lighthouse / PageSpeed na adresie Vercel (podgląd nie wdrożony).
- Czytnik ekranu (NVDA/VoiceOver) – sprawdzone tylko etykiety i fokus w kodzie.
- Wysyłka na prawdziwy webhook (celowo wyłączona w demo).
- Tagi GTM na produkcji po zmianach.

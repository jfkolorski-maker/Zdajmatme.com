# Strategia Google Ads – styczeń 2027

**Nic tu nie zostało uruchomione.** Każda zmiana budżetu, uruchomienie kampanii i wydatek wymaga zgody właściciela.

## Stan wyjściowy (audyt 14.12.2026)
50 zł/dzień, 190 kliknięć za 308,75 zł (CPC ≈ 1,62 zł), **0 konwersji**, 100% ruchu na jedną stronę. Wniosek: najpierw pomiar, potem budżet.

## Struktura konta
5 kampanii Search (sieć reklamowa i partnerzy wyłączeni): 01 Brand, 02 Matura, 03 E8, 04 Ogólne + Liceum (+ cenowe), 05 SP + Zaległości. Mapa: `KEYWORD_MAP.md`. RSA (15 nagłówków, 4 opisy na grupę): research §5. Dopasowania: do wyrażenia i ścisłe; przybliżone dopiero przy ≥30 konwersjach w 30 dni.

## Ochrona budżetu: etapy A–D z bramkami
| Etap | Budżet dzienny | Strategia stawek | Bramka przejścia (wszystkie warunki) | Stop / cofnięcie |
|---|---|---|---|---|
| **A. Pomiar** (28.12–3.01) | obecne 50 zł | Max kliknięć, limit CPC 3–4 zł | test konwersji `lead_submit` widoczny w Ads i w arkuszu leadów; 3 testowe leady z gclid przeszły do arkusza | brak konwersji w Ads po teście = nie zwiększamy budżetu |
| **B. Walidacja** (4–10.01) | 150–250 zł | Max kliknięć | ≥ 25 zgłoszeń; konwersja strony ≥ 4%; ≥ 30% zgłoszeń zakończonych rozmową w 24 h; koszt zgłoszenia ≤ 60 zł | koszt zgłoszenia > 100 zł przez 3 dni = wracamy do A, przegląd fraz |
| **C. Skala** (11–22.01) | 500–1 500 zł | Max konwersji | ≥ 30 konwersji / 30 dni; CAC ucznia ≤ granicy z modelu (≈ 287 zł przy założeniach); wolne godziny korepetytorów na kolejnych uczniów | brak wolnych korepetytorów = budżet w dół natychmiast; CAC > granicy przez 5 dni = cofnięcie do B |
| **D. Optymalizacja** (od 23.01) | wg CAC | docelowy CPA na „płacący uczeń” (import offline z gclid) | stabilny CPA 2–3 tygodnie | |

Budżet stycznia przy celu 300 uczniów: ok. 36 tys. zł (model bazowy). To decyzja właściciela; bez potwierdzonej pojemności (≈30 korepetytorów) rekomendacja to cel pośredni 100–150 uczniów.

## Pomiar konwersji
- Główna: `lead_submit` (dopiero po odpowiedzi serwera ok). Tag „TechSol – Formularz” (AW-17585956958) już na tym zdarzeniu w GTM – nazwa zachowana.
- Dodatkowa: `phone_click`.
- Docelowo offline: status CRM „Płacący uczeń” + gclid → import do Ads (tydzień 2–3).

## Rytm pracy
Codziennie w styczniu: wydatki vs bramki, wyszukiwane hasła, nowe wykluczenia. Co tydzień: CAC z CRM, przesunięcia między kampaniami (matura/E8 przed ogólnymi w oknie 4–15.01).

# Design system 2027

Kierunek: **B „Rozmowa”** (ciepły, rodzic najpierw, Oliwia jako twarz marki) + sygnatura z kierunku A (prawdziwa tablica z lekcji jako dowód) + kalkulator z kierunku C (koszt miesiąca do egzaminu). Porównanie trzech kierunków: `DECISION_LOG.md` D-01.

## Tokeny (src/app/globals.css)
| Token | Wartość | Użycie |
|---|---|---|
| --cream | #fbf7f1 | tło bazowe |
| --sand | #f3ece1 | sekcje naprzemienne |
| --green | #17352f | kolor akcji (przyciski, sekcja lekcji, formularz) |
| --orange | #ee8a2e | akcent: podkreślenie markerem, kickery |
| --ink | #17352f | tekst |
| Font | Plus Jakarta Sans (variable, self-hosted) | jeden krój, wagi 400–800 |

## Komponenty
Header (sticky, menu pełnoekranowe na telefonie, Escape), MobileBar, Hero (zdjęcie + licznik dni lub podpis), Facts, LevelGrid, Problems, Approach, LessonProof (tablica + przebieg lekcji), StartSteps, Pricing (tabela + PlanCalculator), Rules, Founder (wideo), Opinions (rail), ExamDates, FaqSection, LeadSection (LeadForm 2-krokowy), Footer, Breadcrumbs, DemoBanner.

## Zasady (FORTUNAT)
Sekcje naprzemienne (DNA-11), kafle symetryczne (DNA-10), bez pustych ramek (DNA-08), zdjęcia kolorowe i nieprzycięte twarze (DNA-05), animacje tylko transform/opacity, bez animacji przewijania na telefonie (B-06, V-14; wyjątek: jednorazowe rysowanie podkreślenia przez background-size), prefers-reduced-motion respektowane, kontrast AA, cele dotykowe ≥ 44 px.

# Model finansowy ZdajMatme 2027

Plik z formułami: `FINANCIAL_MODEL.xlsx` (arkusze: Zalozenia, Scenariusze, Wrazliwosc, Kohorty, Pojemnosc). Zmieniasz tylko pomarańczowe komórki w „Zalozenia”, reszta się przelicza.

**Status danych:** ceny są potwierdzone. Stawka korepetytora, retencja, udział rozszerzenia, koszty stałe i konwersje to ZAŁOŻENIA. Dopóki właściciel ich nie poda, każdy wynik poniżej jest symulacją, nie prognozą.

## Założenia bazowe (symulacja)
| Zmienna | Wartość | Status |
|---|---|---|
| Cena lekcji 60 min | 110 zł / 125 zł | potwierdzone |
| Udział rozszerzenia | 25% | założenie |
| Lekcje na ucznia miesięcznie | 4 | założenie (ilustracja z briefu) |
| Stawka korepetytora | 60 zł/h | **brak danych** |
| CPC | 2,50 zł | szacunek (audyt 14.12: 1,62 zł; styczeń droższy) |
| Kliknięcie → zgłoszenie | 6% | szacunek |
| Zgłoszenie → płacący uczeń | 35% | szacunek |
| Średni czas nauki | 4 mies. | założenie |

## Wyniki bazowe
- Średnia cena lekcji 113,75 zł, przychód z ucznia 455 zł/mies., marża brutto 215 zł/mies. (przy 60 zł dla korepetytora).
- LTV marży: 860 zł. CAC: ok. 119 zł. LTV:CAC ≈ 7. Granica opłacalności (LTV:CAC = 3): CAC 287 zł.

## Scenariusze (jeden miesiąc pozyskania)
| Nowi uczniowie | Kliknięcia | Budżet Ads | Zgłoszenia / rozmowy | Godziny lekcji / mies. | Korepetytorzy (40 h) | Przychód / mies. |
|---|---|---|---|---|---|---|
| 100 | ~4 760 | ~11 900 zł | ~286 | 400 | 10 | 45 500 zł |
| 200 | ~9 520 | ~23 800 zł | ~571 | 800 | 20 | 91 000 zł |
| **300** | **~14 290** | **~35 700 zł** | **~857** | **1 200** | **30** | **136 500 zł** |
| 500 | ~23 810 | ~59 500 zł | ~1 429 | 2 000 | 50 | 227 500 zł |
| 1000 | ~47 620 | ~119 000 zł | ~2 857 | 4 000 | 100 | 455 000 zł |

## Co z tego wynika
1. **Obecny budżet nie wystarczy do celu.** 50 zł/dzień to ok. 1 550 zł/mies., czyli rząd wielkości 13 uczniów przy założeniach bazowych. 300 uczniów to ok. 36 tys. zł w styczniu i ok. 14 tys. kliknięć. Fraz z wysokim popytem w styczniu może nie wystarczyć (do sprawdzenia w Keyword Planner).
2. **Wąskim gardłem jest obsługa, nie reklama.** 300 uczniów to ok. 857 rozmów w miesiącu (ok. 40 dziennie w dni robocze) i 1 200 godzin lekcji, czyli ok. 30 korepetytorów po 40 h. Bez potwierdzenia tej pojemności nie wolno skalować budżetu.
3. **Najsilniejsze dźwignie:** konwersja strony i skuteczność rozmowy. Przy CPC 4 zł i konwersji 3% CAC przekracza granicę opłacalności; przy 8% jest bezpiecznie (arkusz Wrazliwosc).
4. **Sezon:** matura i E8 kończą się w maju. Kohorta stycznia przy 4 miesiącach nauki wygasa w maju. Retencja letnia i wrzesień to osobna kampania.

## Pojemność (brief: 1 200 i 2 400 godzin)
- 1 200 h = 300 uczniów × 4 lekcje = 30 korepetytorów po 40 h, ok. 857 rozmów wstępnych (ok. 214 h rozmów).
- 2 400 h = 600 uczniów = 60 korepetytorów, ok. 1 714 rozmów.

## Dane, które właściciel musi podać, żeby model był prognozą
Stawka korepetytora, liczba korepetytorów i ich wolne godziny, średnia liczba lekcji tygodniowo, średni czas nauki (retencja), koszty stałe, udział rozszerzenia, rzeczywisty close rate z ostatnich rozmów.

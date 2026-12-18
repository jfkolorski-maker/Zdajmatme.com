# Model finansowy – budżet pod 300 uczniów (aktualizacja 18.12.2026)

Arkusz z formułami: `FINANCIAL_MODEL.xlsx` (założenia z 17.12). Ten dokument zastępuje wyniki z 17.12 nowymi danymi z konta i Planera. Skrypt modelu: `docs/2027/model/scenarios.py` (zmień założenia i uruchom `python3 docs/2027/model/scenarios.py`).

## 1. Dane: co jest faktem, co rynkiem, co założeniem

| Wielkość | Wartość | Typ | Źródło |
|---|---|---|---|
| Cena lekcji 60 min | 110 zł podstawa / 125 zł rozszerzenie (pakiet 10: 990 / 1 125 zł) | FAKT | strona produkcyjna 18.12 (zweryfikowane w HTML) |
| Koszt korepetytora | 55 zł/h podstawa, 65 zł/h rozszerzenie | FAKT (właściciel 14.12) | pamięć projektu |
| Marża brutto na lekcji | 55 zł (50%) / 60 zł (48%); średnio 56,25 zł przy 25% rozszerzenia | wyliczenie | |
| CPC grudzień | 1,47–1,62 zł (Max kliknięć, limit 4 zł, IS 23%) | HISTORIA konta | Ads 15–17.12 i 8–14.12 |
| CPC rynkowe fraz transakcyjnych | góra strony 1,7–19,6 zł (np. „korepetycje matematyka online” 5,81–19,64 zł) | RYNEK (Planer) | Planer 18.12 |
| Popyt: „korepetycje matematyka” | 8 100 / mies.; „korepetycje z matematyki” 2 400; warianty „online” ok. 1 700 | RYNEK | Planer 18.12 |
| Sezonowość | styczeń = ok. 1,15 × średniej rocznej; wrzesień 1,8 ×; czerwiec 0,5 × | RYNEK | Google Trends, PL, 5 lat, „korepetycje matematyka” |
| Podaż kliknięć w styczniu (Search, nasze frazy) | 4 500 / 6 500 / 9 000 (kons./baz./opt.) | ZAŁOŻENIE z IS 23% → ok. 160 klik./dzień przy 100% IS + nowe grupy | |
| Konwersja strony (klik → lead) | 3% / 5% / 8% | ZAŁOŻENIE (brak własnych danych: 0 konwersji z ok. 300 kliknięć w XII, pomiar niepotwierdzony) | |
| Lead → płacący uczeń | 20% / 30% / 40% (kontakt 85% × kwalifikacja 70% × 1. płatna lekcja 50% w bazie) | ZAŁOŻENIE | |
| Lekcje / uczeń / mies. | 3 / 4 / 5 | ZAŁOŻENIE | |
| Czas nauki (retencja) | 2,5 / 4 / 5 mies. (kohorta styczniowa kończy się z egzaminami w maju) | ZAŁOŻENIE | |
| Koszty operacyjne i sprzedaży | 10% przychodu (telefon, koordynacja, płatności) | ZAŁOŻENIE | |

Krzywa kosztu: pierwsze 30% dostępnych kliknięć po bazowym CPC, kolejne 30% po 1,6×, ostatnie 40% po 2,6× (wyższe pozycje i droższe frazy). Powyżej podaży budżet **nie da się wydać** w Search.

## 2. Scenariusze (jeden miesiąc pozyskania, tylko Google Search)

**Wariant konserwatywny**

| Budżet / mies. | Realnie wydane | Kliknięcia | Śr. CPC | Leady | CPL | Płacący uczniowie | CAC | LTV marży / ucznia | LTV:CAC | Przychód 1. mies. | Wynik kohorty (marża LTV − Ads) | Godz. lekcji / tydz. | Korepetytorzy (10 h/tydz.) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 000 zł | 5 000 zł | 1 708 | 2,93 zł | 51 | 98 zł | **10** | 488 zł | 337 zł | 0,7 | 3 497 zł | -1 551 zł | 7 | 1 |
| 10 000 zł | 10 000 zł | 2 829 | 3,53 zł | 85 | 118 zł | **17** | 589 zł | 337 zł | 0,6 | 5 793 zł | -4 287 zł | 12 | 1 |
| 20 000 zł | 20 000 zł | 4 309 | 4,64 zł | 129 | 155 zł | **26** | 774 zł | 337 zł | 0,4 | 8 822 zł | -11 299 zł | 18 | 2 |
| 30 000 zł | 21 294 zł | 4 500 | 4,73 zł | 135 | 158 zł | **27** | 789 zł | 337 zł | 0,4 | 9 214 zł | -12 207 zł | 19 | 2 |
| 50 000 zł | 21 294 zł | 4 500 | 4,73 zł | 135 | 158 zł | **27** | 789 zł | 337 zł | 0,4 | 9 214 zł | -12 207 zł | 19 | 2 |
| 75 000 zł | 21 294 zł | 4 500 | 4,73 zł | 135 | 158 zł | **27** | 789 zł | 337 zł | 0,4 | 9 214 zł | -12 207 zł | 19 | 2 |
| 100 000 zł | 21 294 zł | 4 500 | 4,73 zł | 135 | 158 zł | **27** | 789 zł | 337 zł | 0,4 | 9 214 zł | -12 207 zł | 19 | 2 |

**Wariant bazowy**

| Budżet / mies. | Realnie wydane | Kliknięcia | Śr. CPC | Leady | CPL | Płacący uczniowie | CAC | LTV marży / ucznia | LTV:CAC | Przychód 1. mies. | Wynik kohorty (marża LTV − Ads) | Godz. lekcji / tydz. | Korepetytorzy (10 h/tydz.) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 000 zł | 5 000 zł | 2 294 | 2,18 zł | 115 | 44 zł | **34** | 145 zł | 718 zł | 4,9 | 15 655 zł | 19 704 zł | 32 | 3 |
| 10 000 zł | 10 000 zł | 3 856 | 2,59 zł | 193 | 52 zł | **58** | 173 zł | 718 zł | 4,2 | 26 319 zł | 31 532 zł | 53 | 5 |
| 20 000 zł | 20 000 zł | 5 796 | 3,45 zł | 290 | 69 zł | **87** | 230 zł | 718 zł | 3,1 | 39 559 zł | 42 425 zł | 80 | 8 |
| 30 000 zł | 23 660 zł | 6 500 | 3,64 zł | 325 | 73 zł | **98** | 243 zł | 718 zł | 3,0 | 44 362 zł | 46 345 zł | 90 | 9 |
| 50 000 zł | 23 660 zł | 6 500 | 3,64 zł | 325 | 73 zł | **98** | 243 zł | 718 zł | 3,0 | 44 362 zł | 46 345 zł | 90 | 9 |
| 75 000 zł | 23 660 zł | 6 500 | 3,64 zł | 325 | 73 zł | **98** | 243 zł | 718 zł | 3,0 | 44 362 zł | 46 345 zł | 90 | 9 |
| 100 000 zł | 23 660 zł | 6 500 | 3,64 zł | 325 | 73 zł | **98** | 243 zł | 718 zł | 3,0 | 44 362 zł | 46 345 zł | 90 | 9 |

**Wariant optymistyczny**

| Budżet / mies. | Realnie wydane | Kliknięcia | Śr. CPC | Leady | CPL | Płacący uczniowie | CAC | LTV marży / ucznia | LTV:CAC | Przychód 1. mies. | Wynik kohorty (marża LTV − Ads) | Godz. lekcji / tydz. | Korepetytorzy (10 h/tydz.) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 000 zł | 5 000 zł | 2 851 | 1,75 zł | 228 | 22 zł | **91** | 55 zł | 1122 zł | 20,5 | 51 883 zł | 97 341 zł | 105 | 11 |
| 10 000 zł | 10 000 zł | 4 689 | 2,13 zł | 375 | 27 zł | **150** | 67 zł | 1122 zł | 16,8 | 85 339 zł | 158 334 zł | 173 | 17 |
| 20 000 zł | 20 000 zł | 7 225 | 2,77 zł | 578 | 35 zł | **231** | 87 zł | 1122 zł | 13,0 | 131 493 zł | 239 373 zł | 267 | 27 |
| 30 000 zł | 27 846 zł | 9 000 | 3,09 zł | 720 | 39 zł | **288** | 97 zł | 1122 zł | 11,6 | 163 800 zł | 295 254 zł | 333 | 33 |
| 50 000 zł | 27 846 zł | 9 000 | 3,09 zł | 720 | 39 zł | **288** | 97 zł | 1122 zł | 11,6 | 163 800 zł | 295 254 zł | 333 | 33 |
| 75 000 zł | 27 846 zł | 9 000 | 3,09 zł | 720 | 39 zł | **288** | 97 zł | 1122 zł | 11,6 | 163 800 zł | 295 254 zł | 333 | 33 |
| 100 000 zł | 27 846 zł | 9 000 | 3,09 zł | 720 | 39 zł | **288** | 97 zł | 1122 zł | 11,6 | 163 800 zł | 295 254 zł | 333 | 33 |
„Wynik kohorty” = marża z całego czasu nauki pozyskanych uczniów minus wydatek na Ads (bez kosztów stałych firmy).

## 3. Czy 300 płacących uczniów w styczniu jest realne?
**Nie z samego Google Search.** Potrzebne kliknięcia przy założeniach: 50 000 (kons.), 20 000 (baz.), 9 375 (opt.). Podaż kliknięć na frazach z intencją zakupu w styczniu to rząd 4 500–9 000. Nawet wariant optymistyczny kończy się na ok. 290 uczniach przy wyczerpaniu rynku, a bazowy na ok. **100 uczniach przy ok. 24 000 zł**. Budżety 30–100 tys. zł nie kupią więcej kliknięć w Search – zostaną niewydane albo pójdą w PMax/Display z gorszą jakością.

Realny cel stycznia: **60–120 nowych płacących uczniów** (baza), pod warunkiem że konwersja strony ≥ 5% i ≥ 30% leadów kończy się płatną lekcją. 300 wymaga dodatkowo: poleceń, SEO (efekt od wiosny), Microsoft Ads, Meta/YouTube z nagraniami lekcji, partnerstw ze szkołami – i ok. **30 korepetytorów** z wolnymi godzinami.

## 4. Rekomendowany budżet
| Etap | Okres | Budżet | Cel |
|---|---|---|---|
| A – pomiar | 19.12–3.01 | obecne 50 zł/d (ok. 800 zł) | test konwersji działa w Ads i w arkuszu (z gclid) |
| B – test | 4–17.01 | 150 zł/d (ok. 2 100 zł) | ≥ 25 leadów, CR strony ≥ 4%, CPL ≤ 70 zł, ≥ 5 płacących |
| C – skala warunkowa | 18–31.01 | 300–600 zł/d (4 200–8 400 zł) | CAC ≤ 240 zł i wolni korepetytorzy |
| **Razem styczeń** | | **ok. 6 000–11 000 zł** (max, tylko po spełnieniu bramek) | 40–100 płacących uczniów |

Próg opłacalności: przy bazowym LTV marży 718 zł i wymaganym LTV:CAC ≥ 3 → **maksymalny CAC 240 zł**; CPL ≤ 72 zł przy 30% domknięć. Zwrot kosztu pozyskania: CAC 240 zł / marża ok. 180 zł miesięcznie → **ok. 1,3 miesiąca**. W wariancie konserwatywnym (LTV 337 zł) CAC przekracza LTV – dlatego bramki etapu B są obowiązkowe.

## 5. Pojemność operacyjna
| Nowi uczniowie | Godz. lekcji / tydz. (4 lekcje/mies.) | Korepetytorzy po 10 h/tydz. | Rozmowy wstępne / mies. (30% domknięć) | Osoby na telefonie (15–20 rozmów/dzień) |
|---|---|---|---|---|
| 50 | 46 | 5 | 167 | 1 |
| 100 | 92 | 9–10 | 333 | 1 |
| 200 | 185 | 18–19 | 667 | 2 |
| 300 | 277 | 28 | 1 000 | 2–3 |

## 6. Dane, które musi podać właściciel (jedno zestawienie)
1. Liczba korepetytorów dziś i ich **wolne godziny tygodniowo** w styczniu (osobno podstawa / rozszerzenie, klasy 4–8 / liceum).
2. Ilu uczniów kupiło pakiet 10 lekcji vs płaci po miesiącu (ostatnie 3 miesiące).
3. Ile lekcji tygodniowo ma średnio uczeń i jak długo zostaje (retencja: ilu uczniów z września uczy się nadal?).
4. Z ostatnich 20 rozmów: ile zakończyło się pierwszą płatną lekcją (close rate).
5. Koszty stałe miesięcznie (osoba na telefonie, narzędzia, księgowość).
6. Kto prowadzi rozmowy 15 min i ile może ich zrobić dziennie.

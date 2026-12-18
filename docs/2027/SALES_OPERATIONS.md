# Proces sprzedaży i CRM (aktualizacja 18.12.2026)

Zgłoszenie z formularza trafia (tylko produkcja) przez webhook do Google Apps Script → arkusz „ZdajMatme – leady” (zakładka „Formularze”) + e-mail. Każde zgłoszenie ma `ID leada`; krok 2 to osobny wiersz z tym samym ID.

## 1. Statusy (kolumna „Status”, lista rozwijana)
| # | Status | Kto | Termin | Następny krok | Import do Ads |
|---|---|---|---|---|---|
| 1 | Nowy lead | system | — | telefon | — |
| 2 | Próba kontaktu (1/2/3 – w „Uwagach”) | sprzedaż | 1. próba ≤ 15 min (9–20), 2. tego samego dnia, 3. następnego ranka + SMS | | — |
| 3 | Kontakt nawiązany (rozmowa 15 min odbyta) | sprzedaż | | dobór korepetytora ≤ 24 h | — |
| 4 | Lead zakwalifikowany (poziom w ofercie, akceptuje cenę, ma realne godziny) | sprzedaż | | termin 1. lekcji | `ZM – Lead zakwalifikowany` |
| 5 | Pierwsza lekcja umówiona | koordynacja | | przypomnienie dzień wcześniej | — |
| 6 | Pierwsza lekcja odbyta i opłacona | korepetytor + księgowość | | telefon do rodzica po lekcji | `ZM – Nowy uczeń` (wartość 450 zł) |
| 7 | Regularne zajęcia | koordynacja | | | — |
| 8 | Cztery odbyte lekcje | koordynacja | | prośba o opinię (za zgodą) | — |
| 9 | Uczeń aktywny po 30 dniach | koordynacja | | polecenie | — |
| 10 | Rezygnacja / utracony lead (powód z listy) | sprzedaż | | analiza co tydzień | — |

Powody utraty (lista): brak kontaktu · cena · termin / brak korepetytora · wybrał inną firmę · chce stacjonarnie · poziom poza ofertą · „tylko pytał” · spam/test. Każdy powód co tydzień zliczamy per kampania (kolumna Źródło – po zmianie Apps Script, `CONVERSION_TRACKING_PLAN.md` §4).

Nowe kolumny w arkuszu (poza tymi z Apps Script): `Korepetytor`, `Data 1. lekcji`, `Opłacone lekcje (liczba)`, `Przychód do dziś`, `Powód utraty`, `Data ostatniej zmiany statusu`.

## 2. Obsługa zapytań – standard
- Czas pierwszego telefonu: **≤ 15 minut** w godzinach 9–20; poza godzinami – pierwsze 30 minut następnego dnia. Szybkość to najważniejszy czynnik domknięcia (lead stygnie w godzinach).
- Brak odbioru: SMS „Dzień dobry, tu ZdajMatme – dzwoniliśmy w sprawie lekcji matematyki. Kiedy możemy oddzwonić? 730 170 804”.
- Każda rozmowa kończy się **konkretnym terminem pierwszej lekcji** albo statusem 10 z powodem.

## 3. Skrypt rozmowy 15 min (rodzic)
1. **Sytuacja:** kto się uczy, klasa, jaki egzamin i kiedy (matura pp 5.05, pr 11.05, E8 11.05.2027).
2. **Problem:** co teraz najtrudniejsze – ocena, zaległości, wynik próbnej, stres.
3. **Czas:** które dni i godziny są realne; 1 czy 2 lekcje w tygodniu.
4. **Propozycja:** korepetytor (imię, doświadczenie), rytm, cena 110/125 zł za 60 min, rozliczenie po miesiącu, odwołanie do 24 h bez opłat, bezpłatna zmiana korepetytora.
5. **Zamknięcie:** „Mam wolny termin w czwartek o 17:00 albo w sobotę o 10:00 – który pasuje?” Termin wpisujemy od razu.

Obiekcje (pełna mapa: `research/CUSTOMER_RESEARCH.md`):
- „Drogo” → koszt miesiąca przy 1 lekcji/tydz. (440 zł), płacisz za odbyte lekcje, bez umowy rocznej (do potwierdzenia przez właściciela – nie mówić, dopóki niepotwierdzone).
- „Online nie działa” → /jak-wyglada-lekcja, prawdziwe nagrania z tablicy.
- „Dziecko nie będzie chciało” → pierwsza lekcja z rodzicem obok, zmiana korepetytora gratis.
- „Inni dają lekcję próbną za darmo” → **nie oferujemy lekcji próbnej** (decyzja 17.12). Odpowiedź: bezpłatna rozmowa 15 min + płacisz tylko za odbyte lekcje + zmiana korepetytora gratis.

## 4. Przekazanie korepetytorowi
Karta ucznia (bez danych wrażliwych): imię, klasa, cel, termin egzaminu, słabe działy, preferowane godziny, kontakt do rodzica przez koordynatora. Korepetytor po 1. lekcji wpisuje: odbyła się / nie, plan na 4 lekcje. Koordynator dzwoni do rodzica po 1. lekcji („czy pasuje?”) – to moment ratowania ucznia przed rezygnacją.

## 5. Follow-up
| Kiedy | Kto | Co |
|---|---|---|
| Brak kontaktu po 3 próbach | sprzedaż | SMS + status 10 „brak kontaktu” po 48 h |
| „Nie teraz” | sprzedaż | data powrotu w „Termin follow up” (np. po feriach) |
| Po 1. lekcji | koordynacja | telefon do rodzica w 24 h |
| Po 4 lekcjach | koordynacja | pytanie o opinię (za zgodą), propozycja pakietu |
| Rezygnacja | sprzedaż | 1 pytanie „dlaczego?” → powód z listy |

## 6. Analiza rezygnacji (co tydzień, 20 min)
Tabela: kampania × powód utraty. Reguły: > 30% „cena” w kampanii → przekaz ceny w reklamie (filtruje); > 30% „brak kontaktu” → problem szybkości oddzwaniania, nie reklamy; > 20% „poziom poza ofertą” → wykluczenia.

## 7. Wykorzystanie danych sprzedażowych w Ads
Status 4 i 6 z Click ID i zgodą reklamową → zakładka „Import Ads” → Data Manager (codziennie). Po ≥ 15 importach „Nowy uczeń” / 30 dni – zmiana celu kampanii na „Nowy uczeń”.

## 8. Pojemność przy 300 uczniach
300 uczniów × 4 lekcje/mies. = 1 200 h/mies. ≈ 277 h/tydz. → **ok. 28 korepetytorów po 10 h/tydz.** (albo 14 po 20 h). Rozmowy: ok. 1 000 leadów/mies. przy 30% domknięć ≈ 45 rozmów dziennie w dni robocze → 2–3 osoby na telefonie. Bez tej pojemności budżet Ads nie rośnie (procedura „Brak korepetytorów” w `JANUARY_2027_GROWTH_PLAN.md`).

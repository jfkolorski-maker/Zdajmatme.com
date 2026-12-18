# Proces sprzedaży i CRM

Zgłoszenie z formularza trafia (tylko na produkcji) przez webhook do Google Apps Script → arkusz + e-mail. Każde zgłoszenie ma `lead_id`; uzupełnienie z kroku 2 przychodzi jako osobny wiersz z tym samym `lead_id`.

## 12 statusów CRM
| # | Status | Kto | Termin | Następny krok |
|---|---|---|---|---|
| 1 | Nowy lead | system | — | telefon |
| 2 | Próba kontaktu 1 | sprzedaż | ≤ 15 min w godz. 9–20 | SMS „dzwoniliśmy” |
| 3 | Próba kontaktu 2–3 | sprzedaż | ten sam dzień wieczorem, następny rano | |
| 4 | Brak kontaktu (zamknięty) | sprzedaż | po 3 próbach / 48 h | |
| 5 | Rozmowa odbyta | sprzedaż | | dobór korepetytora |
| 6 | Dobór korepetytora | koordynacja | ≤ 24 h | propozycja terminu |
| 7 | Pierwsza lekcja umówiona | koordynacja | | przypomnienie dzień przed |
| 8 | Pierwsza lekcja odbyta | korepetytor | | telefon/SMS do rodzica po lekcji |
| 9 | Płacący uczeń | sprzedaż | | import konwersji offline (gclid) |
| 10 | Nie teraz (wróć w dacie) | sprzedaż | data powrotu | |
| 11 | Utracony (powód) | sprzedaż | | powód: cena / termin / wybrał innych / inne |
| 12 | Zakończył naukę | koordynacja | | prośba o opinię za zgodą, polecenie |

## Skrypt rozmowy 15 min (dla rodzica)
1. Kto się uczy, która klasa, jaki egzamin i kiedy (data z EXAMS).
2. Co jest teraz najtrudniejsze (oceny, zaległości, stres, wynik).
3. Jak uczeń lubi się uczyć, które dni i godziny są realne.
4. Propozycja: korepetytor, rytm (1 lub 2 lekcje w tygodniu), cena 110/125 zł, rozliczenie po miesiącu, odwołanie do 24 h bez opłat, bezpłatna zmiana korepetytora.
5. Konkretny termin pierwszej lekcji teraz, w trakcie rozmowy.

Obiekcje (pełna mapa: `research/CUSTOMER_RESEARCH.md`): „drogo” → koszt miesiąca przy 1 lekcji tygodniowo i brak opłat wpisowych; „online nie działa” → link do /jak-wyglada-lekcja; „dziecko nie będzie chciało” → pierwsza lekcja z rodzicem, zmiana korepetytora gratis.

## Wydajność potrzebna przy 300 uczniach
ok. 857 zgłoszeń / 30 dni ≈ 40 rozmów dziennie w dni robocze. Jedna osoba odbywa realnie 15–20 rozmów dziennie (z próbami kontaktu), więc potrzeba 2–3 osób na telefonie w szczycie (SZACUNEK).

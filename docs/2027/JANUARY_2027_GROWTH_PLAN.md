# Plan wzrostu – styczeń 2027 (18.12.2026)

**Cel właściciela:** 300 nowych płacących uczniów w styczniu. **Ocena:** nieosiągalny z Google Search (podaż ok. 4 500–9 000 kliknięć na frazach z intencją zakupu, model: `FINANCIAL_MODEL.md` §3). **Cel rekomendowany:** 60–120 płacących uczniów ze wszystkich kanałów, przy CAC ≤ 240 zł, bez przekraczania wolnych godzin korepetytorów.

## 1. Etapy i bramki

| Etap | Termin (orientacyjny) | Budżet Ads | Co robimy | Bramka przejścia (wszystkie warunki) |
|---|---|---|---|---|
| **A. Walidacja techniczna i analityczna** | 19.12–3.01 | obecne 50 zł/d, bez zmian | test TEST, Apps Script z atrybucją, GA4 kluczowe zdarzenia, GTM Preview, import nowych kampanii jako wstrzymane, numer przekierowujący Google | 1) testowy lead widoczny w arkuszu z Click ID i w Ads (Diagnostyka konwersji); 2) połączenie testowe ≥ 60 s zaliczone; 3) GA4 pokazuje `formularz` jako kluczowe; 4) właściciel podał liczbę wolnych godzin korepetytorów |
| **B. Ograniczony test** | 4–17.01 (okno „po próbnej”) | 150 zł/d (ok. 2 100 zł) | nowe 4 kampanie aktywne, stara wstrzymana; codzienny przegląd haseł | po min. 400 kliknięciach: CR strony ≥ 4%; CPL ≤ 70 zł; ≥ 70% leadów z kontaktem w 24 h; 0 krytycznych błędów pomiaru |
| **C. Analiza zapytań i jakości leadów** | równolegle z B, decyzja 18.01 | bez zmian | raport haseł, powody utraty per kampania, Clarity (nagrania) | ≥ 50% leadów zakwalifikowanych (status ≥ 4); udział „poza ofertą” < 20% |
| **D. Pomiar płacących** | 11–24.01 (opóźnienie 7–14 dni lead → 1. płatna lekcja) | bez zmian lub ±20% | statusy 5–6 w CRM, pierwsze importy offline | ≥ 10 płacących; CAC (Ads / płacący) ≤ 240 zł |
| **E. Optymalizacja** | od 18.01 | przesunięcia między kampaniami | wyłączanie słabych fraz, test RSA, test landingu (AB #1), skrypt rozmowy | CAC stabilny lub malejący 7 dni |
| **F. Skalowanie** | od 25.01 (najwcześniej) | +20–30% co 3–4 dni do 300–600 zł/d | Max konwersji, potem docelowy CPA na „Nowy uczeń” | CAC ≤ 240 zł przez 7 dni **i** wolne godziny korepetytorów ≥ 2× planowanych nowych uczniów na tydzień |

Opóźnienie konwersji: lead → 1. płatna lekcja zwykle 3–14 dni. Decyzje o skalowaniu podejmujemy na kohortach z ≥ 7-dniowym „dojrzewaniem”, nie na wczorajszych leadach.

## 2. Procedury reagowania
| Sygnał | Próg | Diagnoza | Działanie |
|---|---|---|---|
| Wysoki CPC | śr. CPC > 4 zł przez 3 dni | aukcja (Analiza aukcji), frazy ogólne | limit CPC 4 zł; przesunąć budżet do long tail (klasy, egzamin); nie podnosić stawek „na ślepo” |
| Niski CTR | < 5% na grupie (dziś 11,6%) | hasła nietrafione, słabe RSA | raport haseł → wykluczenia; nowe nagłówki z ceną/datą egzaminu |
| Niska konwersja strony | < 3% po 300 kliknięciach | landing, szybkość, formularz | Clarity (nagrania), test pomiaru, AB #1 (formularz wyżej) |
| Dużo niekwalifikowanych | > 40% status 10 „poza ofertą / tylko pytał” | intencja fraz | wykluczenia, cena w reklamie (filtr), wyłączenie fraz „matematyka online” |
| Niska skuteczność sprzedaży | < 20% leadów → płacący | szybkość oddzwaniania, skrypt | pomiar czasu do 1. telefonu (cel ≤ 15 min), odsłuch 5 rozmów, poprawa skryptu; **nie zwiększać budżetu** |
| Wzrost CAC | > 240 zł przez 5 dni | wszystko powyżej | cofnięcie do etapu B (150 zł/d) |
| Problem z pomiarem | konwersje w Ads ≠ wiersze w arkuszu (± 20%) lub 0 konwersji przy ≥ 5 leadach w arkuszu | tagi, zgody, Apps Script | wstrzymać zmiany stawek; GTM Preview; Diagnostyka konwersji |
| Brak korepetytorów | wolne godziny < nowi uczniowie × 1 h/tydz. × 2 | pojemność | **natychmiast** budżet −50%; grupy, na które brak korepetytorów (np. rozszerzenie) – wstrzymać; komunikat „terminy od …” |

## 3. Kanały poza Google Search (żeby zbliżyć się do celu)
| Kanał | Potencjał w styczniu | Koszt | Warunek |
|---|---|---|---|
| Polecenia obecnych rodziców | wysoki jakościowo | lekcja gratis (program – **czeka na potwierdzenie**) | decyzja właściciela |
| Microsoft Ads | +5–10% wolumenu Search, tańsze CPC | 20–40 zł/d | import kampanii z Google po etapie B |
| Meta/Instagram (nagrania lekcji) | popyt uśpiony, rodzice | test 30 zł/d | po etapie D; tylko rodzice (bez kierowania na nieletnich) |
| SEO (poradniki „po próbnej”) | mały w styczniu, rośnie od III | czas | — |
| Profil Firmy w Google | lokalne zapytania Warszawa | 0 zł | właściciel zakłada |

## 4. Dashboard zarządczy – projekt
**Technologia:** Google Sheets (zakładka „Panel” w arkuszu leadów) + Looker Studio (bezpłatne). Źródła: Google Ads (konektor natywny lub istniejący skrypt „Panel Ads do arkusza leadów” – tylko odczyt, scriptId 12889703, dziś nieuruchomiony), GA4 (konektor natywny), arkusz leadów (statusy, przychód), arkusz „Korepetytorzy” (wolne godziny – do założenia).

| Widok | Wskaźnik | Źródło | Częstotliwość | Alarm |
|---|---|---|---|---|
| Codzienny | Wydatki, CPC, CTR | Ads | dziennie | CPC > 4 zł; wydatek > 110% planu |
| | Konwersja strony (leady / kliknięcia) | Ads + arkusz | dziennie | < 3% (7 dni) |
| | Leady, CPL | arkusz (wiersze stage=callback) | dziennie | CPL > 100 zł (3 dni) |
| | Czas do 1. telefonu | arkusz (Data kontaktu − Data) | dziennie | > 60 min |
| Tygodniowy | Zakwalifikowane leady (% ≥ status 4) | arkusz | pon. | < 50% |
| | Płacący uczniowie (status 6), CAC | arkusz + Ads | pon. | CAC > 240 zł |
| | Przychód, marża (lekcje × (cena − stawka)) | arkusz | pon. | |
| | Retencja: 4 lekcje, aktywni po 30 dniach | arkusz | pon. | < 60% po 30 dniach |
| | Kampanie / słowa kluczowe / landingi: kliknięcia → leady → płacący | Ads + arkusz (Źródło, UTM, Strona wejścia) | pon. | kampania z 0 płacących przy ≥ 20 leadach |
| | Dostępność korepetytorów (wolne h vs nowi uczniowie) | arkusz „Korepetytorzy” | pon. | wolne h < 2× potrzeb |

Zasada: dashboard pokazuje tylko dane rzeczywiste; pola bez danych mają „brak danych”, nie wartości przykładowe. Integracja dopiero po zmianie Apps Script (bez kolumn Źródło/Click ID panel nie policzy CAC per kampania).

## 5. Harmonogram tygodniowy (styczeń)
- **Codziennie 9:30 (15 min):** wydatki vs plan, nowe leady, czas oddzwaniania, raport haseł (wykluczenia).
- **Poniedziałek (45 min):** CAC per kampania, statusy CRM, powody utraty, wolne godziny korepetytorów → decyzja budżetowa na tydzień.
- **Decyzje budżetowe:** tylko Juliusz, na podstawie bramek z §1.

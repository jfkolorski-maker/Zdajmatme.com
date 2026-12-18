# Strategia Google Ads – styczeń 2027 (aktualizacja 18.12.2026)

**Nic tu nie zostało uruchomione ani zmienione w koncie.** Kampanie z `GOOGLE_ADS_CAMPAIGNS.csv` są w stanie „Wstrzymana”. Każda zmiana budżetu, uruchomienie i wydatek wymaga zgody Juliusza.

## 1. Stan konta (dane z konta, odczyt 18.12.2026)
| Miara | 15–17.12.2026 | Źródło |
|---|---|---|
| Kampania aktywna | „[OPT] Sieć Wyszukiwania”, 50 zł/dzień, Maks. liczba kliknięć (limit CPC 4 zł) | Ads → Kampanie |
| PMax „Korepetycje z matematyki” | wstrzymana (0 wyśw.) | jw. |
| Wyświetlenia / kliknięcia / koszt | 964 / 112 / 165,11 zł | jw. |
| CTR / śr. CPC | 11,6% / 1,47 zł | jw. |
| Konwersje | **0** | jw. |
| Udział w wyświetleniach (IS) | **23,3%** | Analiza aukcji |
| Hasła ukryte („inne wyszukiwane słowa”) | 99,57 zł z 165,11 zł (60%) | Wyszukiwane hasła |

Wniosek: kampania wydaje cały budżet przy 23% udziału – popyt jest ok. 4× większy niż obecny budżet. Ale 0 konwersji przy 112 kliknięciach i niepotwierdzonym pomiarze oznacza, że **dziś nie wiemy, czy ruch sprzedaje**. Najpierw pomiar (Etap A), potem pieniądze.

## 2. Konkurencja w naszych aukcjach (Analiza aukcji, dane z konta)
| Domena | IS | Wyżej niż my | Góra strony |
|---|---|---|---|
| buki.org.pl | 60,2% | 59,8% | 90,6% |
| mathema.me | 46,7% | 59,0% | 91,0% |
| gostudent.org | 41,0% | 54,8% | 88,6% |
| olx.pl | 31,0% | 52,1% | 96,5% |
| tutore.eu | 25,4% | 49,5% | 79,3% |
| **ZdajMatme** | **23,3%** | — | 80,2% |
| superprof.pl | 19,7% | 52,4% | 92,1% |
| giganciprogramowania.edu.pl | 15,4% | 43,9% | 87,9% |
| preply.com | 13,7% | 47,1% | 86,2% |
| ilekcje.pl | 10,9% | 44,7% | 78,4% |
| edube.pl, e-korepetycje.net, 3side.pl, bukischool.com.pl | < 10% | | |

FAKT: to są domeny w tych samych aukcjach. Budżetów konkurencji nie znamy i nie szacujemy. Profile i oferty: `COMPETITOR_RESEARCH.md` (14–17.12.2026). Nowe w stosunku do researchu: **mathema.me** (drugi najaktywniejszy reklamodawca) – do przejrzenia ręcznie w Centrum przejrzystości reklam.

## 3. Struktura konta (proponowana, do importu w Ads Editor)
Plik: `GOOGLE_ADS_CAMPAIGNS.csv` (format Google Ads Editor: Konto → Importuj → Z pliku; przed „Opublikuj” przejrzeć zmiany; wszystkie kampanie „Paused”). 4 kampanie zamiast 8, żeby nie rozbijać danych.

| Kampania | Cel | Grupy reklam | Landing | Budżet Etap B | Budżet Etap C (warunkowo) |
|---|---|---|---|---|---|
| ZM \| Search \| Ogólne online | leady 1:1 z fraz ogólnych i cenowych | Online – ogólne, Korepetytor, Cenowe, Liceum i technikum | /korepetycje-online, /cennik, /korepetycje-matematyka-liceum | 70 zł/d | 150–250 zł/d |
| ZM \| Search \| Matura | maturzyści (okno po próbnej maturze) | Matura podstawowa, Matura rozszerzona | /korepetycje-matematyka-matura(-rozszerzona) | 45 zł/d | 100–200 zł/d |
| ZM \| Search \| E8 i SP | rodzice klas 4–8 | Egzamin ósmoklasisty, Szkoła podstawowa 4–8, Zaległości | /korepetycje-matematyka-egzamin-osmoklasisty, /…-szkola-podstawowa, /zaleglosci-z-matematyki | 30 zł/d | 60–150 zł/d |
| ZM \| Search \| Marka | ochrona marki | Marka | / | 5 zł/d | 5 zł/d |
| **Razem** | | 10 grup, 46 fraz × (ścisłe + do wyrażenia), 10 RSA | | **150 zł/d** | **315–605 zł/d** |

Ustawienia wspólne: tylko sieć wyszukiwania (bez partnerów i sieci reklamowej), Polska, język polski, harmonogram 7:00–22:00 (formularz działa całą dobę, telefon 9–20; rozszerzenie połączeń tylko 9–20), urządzenia bez korekt na start (98% kliknięć to telefony), rotacja RSA optymalizowana.
**Kursy grupowe:** brak osobnej kampanii, dopóki nie znamy dat startu (pytanie do właściciela). **Fizyka/chemia/biologia:** nie wykluczamy (decyzja 16.12); osobna grupa po potwierdzeniu dostępnych korepetytorów.
**Obecna kampania „[OPT]”:** po imporcie nowych kampanii i zgodzie – wstrzymać, nie usuwać (historia jakości).

## 4. Strategia stawek
| Faza | Strategia | Warunek przejścia |
|---|---|---|
| A–B | Maks. liczba kliknięć, limit CPC 4 zł | pomiar potwierdzony testem + ≥ 15 konwersji głównych w 30 dni |
| C | Maks. liczba konwersji (bez docelowego CPA) | ≥ 30 konwersji / 30 dni na kampanię lub portfolio |
| D | Docelowy CPA na „Nowy uczeń” (import offline) | ≥ 15–30 importów / 30 dni, stabilny CAC 2 tygodnie |

## 5. Reklamy RSA i zasoby
- 10 reklam RSA (15 nagłówków ≤ 30 znaków, 4 opisy ≤ 90 znaków, policzone skryptem) w CSV. Usunięte twierdzenia niepotwierdzone („stały nauczyciel”, „terminy popołudniami”, „bez opłat wpisowych”). Bez „najlepsi”, „gwarancja zdania”, „100%”.
- Zasoby na poziomie konta (już są: linki do podstron, objaśnienia, cena, połączenie 9–20). Dodać: linki „Matura rozszerzona”, „Zaległości”, „Jak wygląda lekcja”; objaśnienie „Rozliczenie po miesiącu”.
- Przypinanie: nie przypinać na start (siła reklamy).

## 6. Słowa kluczowe i wykluczenia
- `KEYWORD_RESEARCH.csv`: 56 fraz z **prawdziwymi wolumenami** z Planera słów kluczowych (PL, XII 2025–XI 2026) + hasła z konta.
- `NEGATIVE_KEYWORDS.csv`: 57 wykluczeń z uzasadnieniem + 3 decyzje do podjęcia (studia, miasta, fizyka/chemia/biologia).
- Dopasowanie przybliżone: dopiero przy ≥ 30 konwersjach / 30 dni i na osobnej grupie testowej.

## 7. Kiedy PMax, remarketing, Demand Gen
| Typ | Kiedy ma sens | Teraz |
|---|---|---|
| Performance Max | gdy import „Nowy uczeń” działa i ≥ 30 konwersji/mies.; PMax bez dobrego sygnału kupuje tanie, słabe leady | **Nie** (zostaje wstrzymana) |
| Remarketing (RLSA / Display) | gdy lista ma ≥ 1 000 aktywnych użytkowników ze zgodą marketingową; ostrożnie – uczniowie bywają niepełnoletni | **Nie** w styczniu; RLSA jako obserwacja tak |
| Demand Gen / YouTube | prawdziwe nagrania lekcji to dobry materiał, ale to popyt uśpiony (droższy CAC) | test w lutym przy wolnej pojemności korepetytorów |
| Microsoft Ads | ~5–10% wyszukiwań, tańsze CPC; import kampanii z Google 1:1 | test w Etapie C (niskie ryzyko) |

## 8. Ochrona budżetu
Szczegółowe bramki etapów A–F, procedury reagowania i dashboard: `JANUARY_2027_GROWTH_PLAN.md`. Model kosztów i scenariusze: `FINANCIAL_MODEL.md`.

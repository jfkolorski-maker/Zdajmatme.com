/**
 * Landing pages – one search intent = one page = one ad group (docs/2027/KEYWORD_MAP.md).
 * The H1 repeats the ad's promise (message match). No promised results, no invented numbers.
 */
import { BRAND, PRICES, type ExamId } from "@/config/brand";
import type { LevelId } from "@/data/site";

export interface Landing {
  path: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  /** H1 split so one phrase can carry the marker underline. */
  h1: [string, string, string];
  lead: string;
  level: LevelId;
  exam?: ExamId;
  /** "Z czym przychodzą do nas" – the situations parents describe (customer research). */
  problemsTitle: string;
  problems: { icon: string; title: string; text: string }[];
  /** What we do about it – concrete, process-based, no promises. */
  planTitle: string;
  plan: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  serviceName: string;
  /** shown in the price row of the hero */
  priceFocus: "basic" | "extended" | "both";
}

const P = PRICES;

export const LANDINGS: Record<string, Landing> = {
  indywidualne: {
    path: "/korepetycje-indywidualne",
    crumb: "Korepetycje z matematyki online",
    metaTitle: "Korepetycje z matematyki online 1:1 – od 110 zł za 60 min | ZdajMatme.com",
    metaDescription: `Korepetycje z matematyki online 1:1 na Microsoft Teams: klasy 4–8, liceum, technikum, egzamin ósmoklasisty i matura. ${P.basic} zł za 60 minut, rozszerzenie ${P.extended} zł. Bezpłatna rozmowa 15 min.`,
    kicker: "Korepetycje z matematyki online · 1:1",
    h1: ["Korepetycje z matematyki ", "online, 1:1", " na Microsoft Teams"],
    lead: "Od klasy 4 do matury rozszerzonej. Najpierw 15 minut bezpłatnej rozmowy, potem korepetytor dobrany do ucznia i stały rytm lekcji.",
    level: "lo",
    problemsTitle: "Z czym najczęściej przychodzą do nas rodzice i uczniowie",
    problems: [
      { icon: "trend", title: "Słabsze oceny i zaległości", text: "Materiał ucieka, a każdy kolejny dział opiera się na poprzednim." },
      { icon: "target", title: "Egzamin w maju 2027", text: "Egzamin ósmoklasisty albo matura i potrzeba planu na pozostałe tygodnie." },
      { icon: "heart", title: "Stres przed matematyką", text: "Uczeń wie, że „nie umie”, i przestaje próbować." },
      { icon: "home", title: "Brak czasu na dojazdy", text: "Popołudnia są pełne, a korepetytor w okolicy nie ma terminów." },
    ],
    planTitle: "Jak pracujemy",
    plan: [
      { title: "Zaczynamy od tego, co uczeń już umie", text: "Na rozmowie i pierwszej lekcji sprawdzamy, gdzie są luki." },
      { title: "Tempo ucznia, nie klasy", text: "Wracamy do podstaw, kiedy trzeba, i przyspieszamy, kiedy można." },
      { title: "Ten sam korepetytor co tydzień", text: "Zna ucznia, jego błędy i plan do egzaminu." },
    ],
    faq: [],
    serviceName: "Korepetycje z matematyki online 1:1",
    priceFocus: "both",
  },
  sp: {
    path: "/korepetycje-matematyka-szkola-podstawowa",
    crumb: "Szkoła podstawowa, klasy 4–8",
    metaTitle: "Korepetycje z matematyki dla klas 4–8 online 1:1 | ZdajMatme.com",
    metaDescription: `Korepetycje z matematyki dla szkoły podstawowej (klasy 4–8) online 1:1: ułamki, procenty, równania, geometria. ${P.basic} zł za 60 minut, bez dojazdów. Bezpłatna rozmowa 15 min.`,
    kicker: "Szkoła podstawowa · klasy 4–8",
    h1: ["Korepetycje z matematyki dla ", "klas 4–8", ", online i 1:1"],
    lead: "Spokojne tłumaczenie krok po kroku, na bieżącym materiale ze szkoły. Bez dojazdów, z dowolnego miejsca w Polsce.",
    level: "sp",
    problemsTitle: "Kiedy rodzice klas 4–8 do nas dzwonią",
    problems: [
      { icon: "trend", title: "Kolejna słaba ocena", text: "Ułamki, procenty albo równania i sprawdzian za tydzień." },
      { icon: "heart", title: "Dziecko mówi, że „nie umie”", text: "Matematyka zaczyna budzić stres i niechęć." },
      { icon: "users", title: "Nie umiesz pomóc w domu", text: "Szkoła tłumaczy inaczej niż Ty, a wieczory kończą się nerwami." },
      { icon: "target", title: "Za rok egzamin ósmoklasisty", text: "Lepiej uzupełnić luki teraz niż w klasie 8." },
    ],
    planTitle: "Jak uczymy dzieci w klasach 4–8",
    plan: [
      { title: "Krótkie kroki i dużo pytań", text: "Korepetytor angażuje ucznia przez całą lekcję, uczeń pisze na tablicy sam." },
      { title: "Bieżący materiał i stare luki", text: "Przygotowujemy do sprawdzianów i spokojnie wracamy do tego, co uciekło." },
      { title: "Rodzic wie, co się dzieje", text: "Regularna informacja: co przerobione i nad czym teraz pracujemy." },
    ],
    faq: [
      { q: "Czy 10-latek wysiedzi przed ekranem 60 minut?", a: "Lekcja to nie wykład. Uczeń rozwiązuje zadania na wspólnej tablicy i co chwilę coś pisze lub odpowiada. Na bezpłatnej rozmowie możecie powiedzieć, jak dziecko pracuje, a korepetytor dopasuje tempo." },
      { q: "Czy rodzic musi być obecny na lekcji?", a: "Nie musi. Przy pierwszym połączeniu przez Teams warto pomóc dziecku włączyć mikrofon i otworzyć link." },
    ],
    serviceName: "Korepetycje z matematyki dla szkoły podstawowej (klasy 4–8) online",
    priceFocus: "basic",
  },
  e8: {
    path: "/korepetycje-matematyka-egzamin-osmoklasisty",
    crumb: "Egzamin ósmoklasisty 2027",
    metaTitle: "Egzamin ósmoklasisty 2027 z matematyki – korepetycje online 1:1 | ZdajMatme.com",
    metaDescription: `Przygotowanie do egzaminu ósmoklasisty z matematyki (11 maja 2027) online 1:1: plan powtórek, zadania w stylu CKE, analiza próbnego egzaminu. ${P.basic} zł za 60 minut.`,
    kicker: "Egzamin ósmoklasisty · 11 maja 2027",
    h1: ["Matematyka na ", "egzamin ósmoklasisty 2027", ": lekcje 1:1 online"],
    lead: "Plan powtórek od dziś do 11 maja, praca na zadaniach w stylu CKE i spokojne uzupełnianie luk z wcześniejszych klas.",
    level: "e8",
    exam: "e8",
    problemsTitle: "Gdzie zwykle jest ósmoklasista w styczniu",
    problems: [
      { icon: "trend", title: "Próbny egzamin poszedł słabo", text: "Wynik pokazał luki, ale nie wiadomo, od czego zacząć." },
      { icon: "calendar", title: "Zostało kilka miesięcy", text: "Trzeba ułożyć materiał z klas 4–8 w realny plan." },
      { icon: "cap", title: "Rekrutacja do liceum", text: "Wynik z matematyki liczy się przy wyborze szkoły." },
      { icon: "heart", title: "Stres przed egzaminem", text: "Uczeń boi się zadań otwartych i braku czasu." },
    ],
    planTitle: "Jak przygotowujemy do egzaminu ósmoklasisty",
    plan: [
      { title: "Diagnoza na start", text: "Przynieś wynik próbnego egzaminu albo ostatni sprawdzian. Od tego zaczynamy." },
      { title: "Plan tydzień po tygodniu do 11 maja", text: "Działy ułożone tak, by zostało miejsce na powtórki i arkusze." },
      { title: "Zadania w stylu CKE", text: "Zamknięte i otwarte, z zapisem rozwiązania, który daje punkty." },
    ],
    faq: [
      { q: "Czy nie jest już za późno?", a: "Im wcześniej zaczniecie, tym więcej czasu na powtórki. Na bezpłatnej rozmowie ocenimy, ile da się zrobić w tygodniach, które zostały, i uczciwie powiemy, jaki rytm lekcji ma sens." },
      { q: "Kiedy jest egzamin ósmoklasisty z matematyki w 2027 roku?", a: "11 maja 2027 o 9:00, trwa 125 minut (harmonogram Centralnej Komisji Egzaminacyjnej)." },
    ],
    serviceName: "Przygotowanie do egzaminu ósmoklasisty z matematyki online 1:1",
    priceFocus: "basic",
  },
  lo: {
    path: "/korepetycje-matematyka-liceum",
    crumb: "Liceum i technikum",
    metaTitle: "Korepetycje z matematyki dla liceum i technikum online 1:1 | ZdajMatme.com",
    metaDescription: `Korepetycje z matematyki dla liceum i technikum online 1:1: funkcje, trygonometria, ciągi, poziom podstawowy i rozszerzony. ${P.basic} zł / ${P.extended} zł za 60 minut.`,
    kicker: "Liceum i technikum · poziom podstawowy i rozszerzony",
    h1: ["Korepetycje z matematyki dla ", "liceum i technikum", ", online 1:1"],
    lead: "Funkcje, trygonometria, ciągi, geometria. Bieżący materiał, zaległości z wcześniejszych klas i spokojne przygotowanie do matury.",
    level: "lo",
    problemsTitle: "Z czym przychodzą licealiści",
    problems: [
      { icon: "trend", title: "Ocena na półrocze", text: "Kilka słabych ocen i mało czasu na poprawę." },
      { icon: "book", title: "Nowy dział, stare luki", text: "Funkcje i trygonometria wymagają tego, co było wcześniej." },
      { icon: "cap", title: "Rozszerzenie jest za szybkie", text: "Tempo klasy nie pasuje do tempa ucznia." },
      { icon: "target", title: "Myśl o maturze", text: "Lepiej budować pewność teraz niż w klasie maturalnej." },
    ],
    planTitle: "Jak pracujemy z licealistami",
    plan: [
      { title: "Bieżący dział i sprawdziany", text: "Przygotowanie do tego, co jest teraz w szkole." },
      { title: "Uzupełnianie luk po drodze", text: "Wracamy do podstaw tylko tam, gdzie to potrzebne." },
      { title: "Podstawa albo rozszerzenie", text: `${P.basic} zł na poziomie podstawowym, ${P.extended} zł na rozszerzonym.` },
    ],
    faq: [],
    serviceName: "Korepetycje z matematyki dla liceum i technikum online 1:1",
    priceFocus: "both",
  },
  mp: {
    path: "/korepetycje-matematyka-matura",
    crumb: "Matura 2027, poziom podstawowy",
    metaTitle: "Matura z matematyki 2027 – korepetycje online 1:1, poziom podstawowy | ZdajMatme.com",
    metaDescription: `Przygotowanie do matury z matematyki 2027 (poziom podstawowy, 5 maja) online 1:1: plan do maja, arkusze CKE, uzupełnianie luk. ${P.basic} zł za 60 minut. Bezpłatna rozmowa 15 min.`,
    kicker: "Matura podstawowa · 5 maja 2027",
    h1: ["Przygotowanie do ", "matury z matematyki", " 2027, online 1:1"],
    lead: "Plan od dziś do 5 maja, zbudowany pod błędy ucznia, a nie pod grupę. Arkusze CKE, typowe zadania i luki z wcześniejszych klas.",
    level: "mp",
    exam: "maturaBasic",
    problemsTitle: "Gdzie zwykle jest maturzysta w styczniu",
    problems: [
      { icon: "trend", title: "Próbna matura poszła słabo", text: "Wynik bliski progu albo poniżej i pytanie, co dalej." },
      { icon: "book", title: "Luki z kilku lat", text: "Funkcje, procenty, geometria: wszystko na raz." },
      { icon: "calendar", title: "Mało czasu", text: "Zajęcia maturzystów kończą się 30 kwietnia." },
      { icon: "heart", title: "Strach przed arkuszem", text: "Zadania otwarte i liczenie się z czasem." },
    ],
    planTitle: "Jak przygotowujemy do matury podstawowej",
    plan: [
      { title: "Przynieś wynik próbnej matury", text: "Na rozmowie i pierwszej lekcji ustalamy, gdzie najwięcej punktów do zdobycia." },
      { title: "Plan tydzień po tygodniu do 5 maja", text: "Najpierw działy, które dają najwięcej punktów, potem arkusze." },
      { title: "Arkusze CKE z korepetytorem", text: "Rozwiązywanie na czas i zapis, który daje punkty." },
    ],
    faq: [
      { q: "Kiedy jest matura z matematyki w 2027 roku?", a: "Poziom podstawowy 5 maja 2027 o 9:00, poziom rozszerzony 11 maja 2027 o 9:00 (harmonogram Centralnej Komisji Egzaminacyjnej). Aby zdać, trzeba uzyskać co najmniej 30% punktów na poziomie podstawowym." },
      { q: "Kurs grupowy czy lekcje 1:1?", a: "To dwa różne produkty. Na lekcjach 1:1 cała godzina dotyczy błędów jednego ucznia i jego tempa. Nasze kursy grupowe są prowadzone na rok szkolny 2027/2028." },
    ],
    serviceName: "Przygotowanie do matury z matematyki (poziom podstawowy) online 1:1",
    priceFocus: "basic",
  },
  mr: {
    path: "/korepetycje-matematyka-matura-rozszerzona",
    crumb: "Matura 2027, poziom rozszerzony",
    metaTitle: "Matura rozszerzona z matematyki 2027 – korepetycje online 1:1 | ZdajMatme.com",
    metaDescription: `Indywidualne przygotowanie do matury rozszerzonej z matematyki (11 maja 2027) online: dowody, optymalizacja, rachunek różniczkowy, arkusze CKE. ${P.extended} zł za 60 minut.`,
    kicker: "Matura rozszerzona · 11 maja 2027",
    h1: ["", "Matura rozszerzona", " z matematyki 2027: przygotowanie 1:1 online"],
    lead: "Dla uczniów, którym zależy na punktach na studia. Dowody, parametry, optymalizacja i pełne arkusze, w tempie ucznia.",
    level: "mr",
    exam: "maturaExtended",
    problemsTitle: "Z czym przychodzą uczniowie rozszerzenia",
    problems: [
      { icon: "target", title: "Potrzeba konkretnego wyniku", text: "Kierunek studiów wymaga punktów z rozszerzenia." },
      { icon: "book", title: "Zadania, których szkoła nie zdążyła", text: "Dowody, parametry, optymalizacja, rachunek różniczkowy." },
      { icon: "trend", title: "Wynik stoi w miejscu", text: "Proste zadania wychodzą, punkty uciekają na trudnych." },
      { icon: "calendar", title: "Matura 11 maja", text: "Trzeba podzielić czas między działy i arkusze." },
    ],
    planTitle: "Jak przygotowujemy do rozszerzenia",
    plan: [
      { title: "Analiza arkuszy ucznia", text: "Gdzie traci punkty i które typy zadań dadzą najwięcej." },
      { title: "Trudne działy krok po kroku", text: "Dowody, zadania z parametrem, optymalizacja, ciągi i granice." },
      { title: "Arkusze CKE na czas", text: "Strategia kolejności zadań i zapis pełnego rozwiązania." },
    ],
    faq: [
      { q: "Ile kosztuje lekcja na poziomie rozszerzonym?", a: `${P.extended} zł za 60 minut. Pakiet 10 lekcji kosztuje ${P.pack10.extended} zł.` },
      { q: "Kiedy jest matura rozszerzona z matematyki w 2027 roku?", a: "11 maja 2027 o 9:00 (harmonogram Centralnej Komisji Egzaminacyjnej)." },
    ],
    serviceName: "Przygotowanie do matury rozszerzonej z matematyki online 1:1",
    priceFocus: "extended",
  },
  zaleglosci: {
    path: "/zaleglosci-z-matematyki",
    crumb: "Zaległości i poprawa ocen",
    metaTitle: "Zaległości z matematyki? Nadrabianie 1:1 online | ZdajMatme.com",
    metaDescription: `Nadrabianie zaległości z matematyki online 1:1: najpierw diagnoza luk, potem plan. Szkoła podstawowa i średnia. ${P.basic} zł za 60 minut. Bezpłatna rozmowa 15 min.`,
    kicker: "Zaległości · poprawa ocen",
    h1: ["Zaległości z matematyki? ", "Nadrobimy je krok po kroku", ", 1:1 online"],
    lead: "Zaczynamy od diagnozy, nie od podręcznika. Ustalamy, które luki blokują bieżący materiał, i nadrabiamy je w kolejności, która ma sens.",
    level: "sp",
    problemsTitle: "Sytuacje, które znamy",
    problems: [
      { icon: "trend", title: "Zagrożenie na półrocze", text: "Kilka jedynek i mało czasu do wystawienia ocen." },
      { icon: "book", title: "Dziurawe podstawy", text: "Bez ułamków i procentów nie da się ruszyć z równaniami." },
      { icon: "heart", title: "Zniechęcenie", text: "Uczeń przestał wierzyć, że da radę." },
      { icon: "users", title: "Zmiana szkoły lub nauczyciela", text: "Inne tempo i inny sposób tłumaczenia." },
    ],
    planTitle: "Jak nadrabiamy zaległości",
    plan: [
      { title: "Diagnoza na pierwszej lekcji", text: "Sprawdzamy, czego brakuje, zamiast powtarzać wszystko od nowa." },
      { title: "Kolejność, która odblokowuje", text: "Najpierw to, co blokuje bieżący dział i najbliższy sprawdzian." },
      { title: "Uczciwie o czasie", text: "Na rozmowie powiemy, ile lekcji ma sens. Bez obietnic ocen." },
    ],
    faq: [
      { q: "Czy zdążymy przed wystawieniem ocen?", a: "To zależy od skali zaległości i liczby tygodni. Nie obiecujemy ocen. Na bezpłatnej rozmowie powiemy uczciwie, co da się zrobić i jaki rytm lekcji ma sens." },
    ],
    serviceName: "Nadrabianie zaległości z matematyki online 1:1",
    priceFocus: "basic",
  },
};

export const CALL_HOURS = BRAND.hours;

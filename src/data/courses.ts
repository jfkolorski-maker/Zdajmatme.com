/**
 * Group courses – moved unchanged from the 2026 site (zdajmatme.com/kurs-*.php, owner's prices).
 * Start dates are NOT on the site: the owner confirms them by phone (docs/2027/VERIFIED_BUSINESS_DATA.md).
 */
export type CourseId = "e8" | "matura-basic" | "matura-extended";
export const COURSES: Record<CourseId, { name: string; day: string; time: string; length: string; lesson: string; full: string; fullWas: string; video: { id: string; poster: string } }> = {
  e8: { name: "Kurs do Egzaminu Ósmoklasisty", day: "Poniedziałki", time: "18:00", length: "22 spotkania po 60 minut", lesson: "45 zł / lekcja", full: "890 zł za cały kurs", fullWas: "990 zł", video: { id: "mLvQZZW3XYI", poster: "/video/e8-fragment-poster.webp" } },
  "matura-basic": { name: "Kurs maturalny · poziom podstawowy", day: "Poniedziałki", time: "18:00", length: "22 spotkania po 2 godziny", lesson: "45 zł / godzina", full: "1780 zł za cały kurs", fullWas: "1980 zł", video: { id: "8fBZJu4RNss", poster: "/video/lekcja-poster.webp" } },
  "matura-extended": { name: "Kurs maturalny · poziom rozszerzony", day: "Środy", time: "18:00", length: "22 spotkania po 2 godziny", lesson: "45 zł / godzina", full: "1780 zł za cały kurs", fullWas: "1980 zł", video: { id: "C1xyYJieWOE", poster: "/video/matura-r-poster.webp" } },
};

export const COURSE_COMMON = ["Online na Microsoft Teams", "Grupa do 10 osób", "Nagrania i notatki przez cały kurs", "Zadanie domowe po każdej lekcji", "Program zgodny z wymaganiami CKE"];

export const E8_TOPICS = [
  "Liczby i działania 1", "Liczby i działania 2", "Liczby i działania 3", "Liczby i działania 4", "Procenty", "Potęgi", "Pierwiastki", "Proporcje",
  "Wyrażenia algebraiczne", "Równania", "Układ współrzędnych", "Kąty i własności figur", "Trójkąty", "Czworokąty", "Graniastosłupy", "Ostrosłupy",
  "Statystyka", "Kombinatoryka i prawdopodobieństwo", "Zadania praktyczne", "Powtórzenie 1", "Powtórzenie 2", "Powtórzenie 3",
];

export const MATURA_TOPICS = [
  "Funkcja kwadratowa 1", "Funkcja kwadratowa 2", "Wielomiany i wyrażenia wymierne", "Granice", "Ciągi i szeregi", "Logarytmy", "Dowodzenie",
  "Wartość bezwzględna", "Trygonometria 1", "Trygonometria 2", "Planimetria 1", "Planimetria 2", "Geometria analityczna 1", "Geometria analityczna 2",
  "Rachunek różniczkowy", "Optymalizacja", "Kombinatoryka", "Prawdopodobieństwo", "Stereometria 1", "Stereometria 2", "Powtórzenie 1", "Powtórzenie 2",
];

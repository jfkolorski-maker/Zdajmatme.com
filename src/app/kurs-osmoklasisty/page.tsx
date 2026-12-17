import { CoursePage } from "@/components/page/CoursePage";
import { E8_TOPICS } from "@/data/courses";
import { pageMeta } from "@/lib/seo";

const PATH = "/kurs-osmoklasisty";
export const metadata = pageMeta(PATH, "Kurs do egzaminu ósmoklasisty z matematyki online | ZdajMatme.com", "Kurs online do egzaminu ósmoklasisty z matematyki: 22 spotkania po 60 minut w grupie do 10 osób, nagrania i zadania domowe. 45 zł za lekcję lub 890 zł za cały kurs.");

const FAQ = [
  { q: "Co jeśli dziecko nie może być na zajęciach na żywo?", a: "Każde spotkanie jest nagrywane. Uczeń obejrzy nagranie i dostanie notatki oraz zadanie domowe." },
  { q: "Kurs czy korepetycje 1:1?", a: "Kurs prowadzi przez cały materiał egzaminu w stałym rytmie i jest tańszy za godzinę. Korepetycje 1:1 są lepsze, gdy uczeń ma konkretne zaległości albo potrzebuje własnego tempa." },
];

export default function Page() {
  return (
    <CoursePage
      path={PATH}
      crumb="Kurs ósmoklasisty"
      kicker="Kurs w małej grupie · online"
      h1={["Kurs do ", "egzaminu ósmoklasisty", " z matematyki"]}
      lead="22 spotkania po 60 minut na Microsoft Teams, grupa do 10 osób. Nagrania, notatki i zadanie domowe po każdej lekcji."
      courses={["e8"]}
      topics={E8_TOPICS}
      exam="e8"
      level="e8"
      faq={FAQ}
    />
  );
}

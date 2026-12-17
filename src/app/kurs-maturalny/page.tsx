import { CoursePage } from "@/components/page/CoursePage";
import { MATURA_TOPICS } from "@/data/courses";
import { pageMeta } from "@/lib/seo";

const PATH = "/kurs-maturalny";
export const metadata = pageMeta(PATH, "Kurs maturalny z matematyki online – podstawa i rozszerzenie | ZdajMatme.com", "Kurs maturalny z matematyki online, poziom podstawowy lub rozszerzony: 22 spotkania po 2 godziny w grupie do 10 osób, nagrania i prace domowe zgodne z wymaganiami CKE.");

const FAQ = [
  { q: "Czym różni się kurs podstawowy od rozszerzonego?", a: "Kurs podstawowy odbywa się w poniedziałki o 18:00, rozszerzony w środy o 18:00. Oba mają 22 spotkania po 2 godziny i program zgodny z wymaganiami CKE dla danego poziomu." },
  { q: "Co jeśli nie mogę być na zajęciach na żywo?", a: "Każde spotkanie jest nagrywane. Dostajesz nagranie, notatki i zadanie domowe." },
];

export default function Page() {
  return (
    <CoursePage
      path={PATH}
      crumb="Kurs maturalny"
      kicker="Kurs w małej grupie · online"
      h1={["Kurs maturalny ", "z matematyki", ": podstawa i rozszerzenie"]}
      lead="22 spotkania po 2 godziny na Microsoft Teams, grupa do 10 osób. Nagrania, notatki i praca domowa po każdym spotkaniu."
      courses={["matura-basic", "matura-extended"]}
      topics={MATURA_TOPICS}
      exam="maturaBasic"
      level="mp"
      faq={FAQ}
    />
  );
}

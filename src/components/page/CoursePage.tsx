import { mergeFaq } from "@/data/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { YouTube } from "@/components/content/YouTube";
import { ExamDates, FaqSection, Hero, LeadSection, Rules } from "@/components/sections/Sections";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { BRAND, type ExamId } from "@/config/brand";
import { COURSE_COMMON, COURSES, type CourseId } from "@/data/courses";
import type { LevelId } from "@/data/site";
import { breadcrumbLd, faqLd } from "@/lib/seo";

/** Group course page: facts, price, real lesson video, topic list. Data moved unchanged from the 2026 site. */
export function CoursePage({
  path,
  crumb,
  kicker,
  h1,
  lead,
  courses,
  topics,
  exam,
  level,
  faq,
}: {
  path: string;
  crumb: string;
  kicker: string;
  h1: [string, string, string];
  lead: string;
  courses: CourseId[];
  topics: string[];
  exam: ExamId;
  level: LevelId;
  faq: { q: string; a: string }[];
}) {
  const ld = [
    breadcrumbLd(path, crumb),
    ...courses.map((id) => ({
      "@type": "Course",
      name: COURSES[id].name,
      description: `${COURSES[id].length}, online na Microsoft Teams, grupa do 10 osób.`,
      provider: { "@type": "EducationalOrganization", name: BRAND.name, url: BRAND.url },
    })),
    faqLd(mergeFaq(faq)),
  ];
  return (
    <PageShell ld={ld}>
      <Breadcrumbs items={[{ name: crumb }]} />
      <Hero kicker={kicker} h1={h1} lead={lead} exam={exam} photo="desk" placement={`kurs_${level}`} priceRow={[{ b: "45 zł", t: courses.length > 1 ? "za godzinę w grupie" : "za lekcję w grupie" }, { b: "do 10", t: "osób w grupie" }, { b: "0 zł", t: "rozmowa 15 min na start" }]} />
      <section className="sec sec--paper" aria-labelledby="course-title">
        <div className="shell">
          <SectionHead kicker="Kurs w skrócie" title={<span id="course-title">Terminy i ceny</span>} />
          <div className={courses.length > 1 ? "grid-3" : "grid-2"}>
            {courses.map((id) => {
              const c = COURSES[id];
              return (
                <div key={id} className="card rv" style={{ display: "grid", gap: 12 }}>
                  <h3 className="h3">{c.name}</h3>
                  <p>
                    <b>{c.day}, {c.time}</b> · {c.length}
                  </p>
                  <p className="course-price">
                    <b>{c.lesson}</b> albo <b>{c.full}</b> <s className="muted">{c.fullWas}</s>
                  </p>
                  <YouTube id={c.video.id} poster={c.video.poster} title={`Fragment zajęć: ${c.name}`} />
                </div>
              );
            })}
            <div className="card rv">
              <h3 className="h3">W każdym kursie</h3>
              <ul role="list" className="ticks">
                {COURSE_COMMON.map((t) => (
                  <li key={t}>
                    <Icon name="check" /> {t}
                  </li>
                ))}
              </ul>
              <p className="todo" style={{ marginTop: 16 }}>Datę startu najbliższej grupy i wolne miejsca potwierdzamy telefonicznie.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--sand" aria-labelledby="topics-title">
        <div className="shell">
          <SectionHead kicker="Program" title={<span id="topics-title">22 spotkania, temat po temacie</span>} />
          <ol className="topics">
            {topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
      </section>
      <ExamDates main={exam} />
      <Rules tone="cream" />
      <FaqSection extra={faq} tone="paper" />
      <LeadSection level={level} placement={`kurs_${level}`} title="Zapytaj o miejsce w grupie" />
    </PageShell>
  );
}

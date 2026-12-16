import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Readable text block for search engines and careful readers (parents compare offers).
 * Server component: the text is in the static HTML, no animation hides it.
 * Facts only from the offer already on the site – no results, ratings or student counts.
 */
export function SeoArticle({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="section-y bg-night text-white">
      <div className="shell">
        <article className="seo-prose mx-auto max-w-3xl">
          <h2 id={id} className="t-h2">{title}</h2>
          {children}
        </article>
      </div>
    </section>
  );
}

/** Internal link styled for the prose block. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href}>{children}</Link>;
}

/** "See also" – links between the offer pages, so Google and people find every page. */
export const OFFER_PAGES: { href: string; label: string }[] = [
  { href: "/korepetycje-indywidualne", label: "Korepetycje z matematyki online 1-na-1" },
  { href: "/korepetycje-online", label: "Korepetycje online – matematyka, fizyka, chemia, biologia" },
  { href: "/korepetycje-matematyka-szkola-podstawowa", label: "Matematyka – szkoła podstawowa (klasy 4–8)" },
  { href: "/korepetycje-matematyka-egzamin-osmoklasisty", label: "Korepetycje do egzaminu ósmoklasisty" },
  { href: "/korepetycje-matematyka-liceum", label: "Matematyka – liceum i technikum" },
  { href: "/korepetycje-matematyka-matura", label: "Korepetycje do matury z matematyki" },
  { href: "/korepetycje-matematyka-warszawa", label: "Korepetycje z matematyki – Warszawa" },
  { href: "/cennik", label: "Cennik korepetycji i kursów" },
  { href: "/kurs-maturalny", label: "Kurs maturalny z matematyki" },
  { href: "/kurs-osmoklasisty", label: "Kurs do egzaminu ósmoklasisty" },
  { href: "/poradnik", label: "Poradnik: matura i egzamin ósmoklasisty 2027" },
];

export function SeeAlso({ current }: { current: string }) {
  return (
    <section aria-labelledby="see-also" className="section-y bg-surface text-white">
      <div className="shell">
        <div className="mx-auto max-w-3xl">
          <h2 id="see-also" className="t-h3">Zobacz też</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {OFFER_PAGES.filter((p) => p.href !== current).map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="flex min-h-12 items-center rounded-2xl border border-white/10 px-4 py-2 text-white/85 transition-colors hover:border-accent hover:text-white">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

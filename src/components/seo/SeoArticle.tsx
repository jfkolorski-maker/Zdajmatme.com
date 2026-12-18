import Link from "next/link";
import type { ReactNode } from "react";

/** Readable text block for search engines and careful readers. Server-rendered, never hidden by animation. */
export function SeoArticle({ id, title, children, tone = "paper" }: { id: string; title: string; children: ReactNode; tone?: "paper" | "cream" | "sand" }) {
  return (
    <section aria-labelledby={id} className={`sec sec--${tone}`}>
      <div className="shell">
        <article className="prose" style={{ marginInline: "auto" }}>
          <h2 id={id} className="h2" style={{ marginTop: 0 }}>
            {title}
          </h2>
          {children}
        </article>
      </div>
    </section>
  );
}

/** Internal link inside prose. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href}>{children}</Link>;
}

/** Links between the offer pages, so Google and people find every page. */
export const OFFER_PAGES: { href: string; label: string }[] = [
  { href: "/korepetycje-indywidualne", label: "Korepetycje z matematyki online 1:1" },
  { href: "/korepetycje-matematyka-szkola-podstawowa", label: "Szkoła podstawowa, klasy 4–8" },
  { href: "/korepetycje-matematyka-egzamin-osmoklasisty", label: "Egzamin ósmoklasisty 2027" },
  { href: "/korepetycje-matematyka-liceum", label: "Liceum i technikum" },
  { href: "/korepetycje-matematyka-matura", label: "Matura podstawowa 2027" },
  { href: "/korepetycje-matematyka-matura-rozszerzona", label: "Matura rozszerzona 2027" },
  { href: "/zaleglosci-z-matematyki", label: "Zaległości z matematyki" },
  { href: "/jak-wyglada-lekcja", label: "Jak wygląda lekcja online" },
  { href: "/cennik", label: "Cennik" },
  { href: "/korepetycje-online", label: "Korepetycje online" },
  { href: "/korepetycje-matematyka-warszawa", label: "Korepetycje z matematyki – Warszawa" },
  { href: "/poradnik", label: "Poradnik 2027" },
];

export function SeeAlso({ current, tone = "sand" }: { current: string; tone?: "sand" | "paper" | "cream" }) {
  return (
    <section aria-labelledby="see-also" className={`sec sec--${tone}`}>
      <div className="shell">
        <h2 id="see-also" className="h3">
          Zobacz też
        </h2>
        <ul role="list" className="seealso">
          {OFFER_PAGES.filter((p) => p.href !== current).map((p) => (
            <li key={p.href}>
              <Link href={p.href}>{p.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

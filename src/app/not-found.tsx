import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { LEVELS } from "@/data/site";

// No canonical: a 404 must not point Google at the home page (the layout's default canonical is "/").
export const metadata = { title: "Nie ma takiej strony | ZdajMatme", robots: { index: false }, alternates: { canonical: null } };

/** 404: never a dead end – levels, home, phone. Old addresses from ads or bookmarks land here. */
export default function NotFound() {
  return (
    <PageShell>
      <section className="sec sec--paper" style={{ paddingTop: 40 }}>
        <div className="shell" style={{ display: "grid", gap: 18, maxWidth: 760 }}>
          <span className="kicker">Błąd 404</span>
          <h1 className="h1">
            Tej strony <span className="mark">już tu nie ma</span>
          </h1>
          <p className="lead">Adres mógł się zmienić. Wybierz etap nauki albo zadzwoń, a pomożemy od razu.</p>
          <ul role="list" className="seealso">
            {LEVELS.map((l) => (
              <li key={l.id}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/" className="btn">Strona główna</Link>
          </p>
          <p>
            Telefon: <PhoneLink placement="404" className="link" />
          </p>
        </div>
      </section>
    </PageShell>
  );
}

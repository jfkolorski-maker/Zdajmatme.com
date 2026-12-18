import Link from "next/link";
import type { ReactNode } from "react";
import { CookieSettingsButton } from "@/components/ads/CookieSettingsButton";
import { PageShell } from "@/components/layout/PageShell";
import { BRAND, LEGAL, telHref } from "@/config/brand";

export const SITE_HOST = BRAND.url.replace(/^https?:\/\//, "");

export function H({ n, children }: { n: number; children: ReactNode }) {
  return (
    <h2>
      <span style={{ color: "#9c4f0e", marginRight: 8 }}>{n}.</span>
      {children}
    </h2>
  );
}

export function CompanyCard() {
  return (
    <p className="box">
      <strong>{LEGAL.name}</strong> z siedzibą w {LEGAL.seat}
      <br />
      adres: {LEGAL.address}
      <br />
      wpisana do rejestru przedsiębiorców KRS pod numerem {LEGAL.krs}, prowadzonego przez {LEGAL.court}
      <br />
      NIP {LEGAL.nip} · REGON {LEGAL.regon} · kapitał zakładowy {LEGAL.capital}
      <br />
      E-mail: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · tel. <a href={telHref()}>{BRAND.phone}</a>
    </p>
  );
}

/** Table for the cookie list; scrolls sideways on phones (styles from .prose table). */
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table tabIndex={0} aria-label={head.join(", ")}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Plain document page in the site frame. No phone bar: legal text should be read without CTAs on top. */
export function LegalShell({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PageShell bar={false}>
      <section className="sec sec--paper" style={{ paddingTop: 32 }}>
        <div className="shell">
          <article className="prose" style={{ marginInline: "auto" }}>
            <h1 className="h1">{title}</h1>
            <p className="muted">Obowiązuje od {updated}</p>
            {children}
            <p style={{ marginTop: 48, display: "flex", flexWrap: "wrap", gap: 18 }}>
              <Link href="/">Wróć na stronę główną</Link>
              <Link href="/polityka-prywatnosci">Polityka prywatności i cookies</Link>
              <Link href="/regulamin">Regulamin</Link>
              <CookieSettingsButton className="link-btn" />
            </p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { LeadSection } from "@/components/sections/Sections";
import { REFERRAL_CONFIRMED } from "@/config/brand";
import { pageMeta } from "@/lib/seo";

/** DRAFT (brief §40): rules designed earlier with the owner, not confirmed as active. Not indexed or linked while REFERRAL_CONFIRMED is false. */
export const metadata: Metadata = {
  ...pageMeta("/program-polecen", "Program poleceń | ZdajMatme.com", "Poleć ZdajMatme znajomym: za każdego poleconego ucznia, który odbędzie 4 opłacone lekcje, dostajesz 1 lekcję gratis."),
  robots: REFERRAL_CONFIRMED ? undefined : { index: false, follow: false },
};

const STEPS = [
  { title: "Polecasz nas znajomemu", text: "Rodzic lub uczeń podaje przy pierwszej rozmowie, kto nas polecił." },
  { title: "Polecony uczeń odbywa 4 opłacone lekcje", text: "Liczymy lekcje indywidualne opłacone i odbyte." },
  { title: "Dostajesz 1 lekcję gratis", text: "Za każdego poleconego ucznia. Bez limitu poleceń." },
];

export default function ReferralPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: "Program poleceń" }]} />
      <section className="sec sec--paper" style={{ paddingTop: 24 }}>
        <div className="shell" style={{ display: "grid", gap: 18, maxWidth: 860 }}>
          {REFERRAL_CONFIRMED ? null : (
            <p className="todo" role="note">
              Szkic do zatwierdzenia przez właściciela. Zasady nie są jeszcze potwierdzone jako obowiązujące, dlatego strona nie jest indeksowana ani podlinkowana w menu.
            </p>
          )}
          <span className="kicker">Program poleceń</span>
          <h1 className="h1">
            Polecasz nas, <span className="mark">dostajesz lekcję gratis</span>
          </h1>
          <ol className="grid-3" style={{ marginTop: 8 }}>
            {STEPS.map((s, i) => (
              <li key={s.title} className="card step">
                <small>KROK {i + 1}</small>
                <h2 className="h3">{s.title}</h2>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <LeadSection placement="polecenia" />
    </PageShell>
  );
}

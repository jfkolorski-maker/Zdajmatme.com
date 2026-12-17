import Link from "next/link";
import { CookieSettingsButton } from "@/components/ads/CookieSettingsButton";
import { BRAND, LEGAL, REFERRAL_CONFIRMED } from "@/config/brand";
import { LEVELS } from "@/data/site";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { LogoMark } from "@/components/ui/Icon";

/** Footer: contact, levels, pages, full company data (KSH art. 206). data-hide-bar hides the mobile bar here. */
export function Footer() {
  return (
    <footer className="ftr" data-hide-bar>
      <div className="shell">
        <div className="ftr__grid">
          <div>
            <Link href="/" className="logo" aria-label={`${BRAND.name} – strona główna`}>
              <LogoMark className="logo__mark" />
              <span>
                ZdajMat<b>me</b>
              </span>
            </Link>
            <p style={{ marginTop: 14, maxWidth: 320 }}>Korepetycje z matematyki online 1:1 na Microsoft Teams. Od klasy 4 do matury rozszerzonej.</p>
            <p style={{ marginTop: 14 }}>
              <PhoneLink placement="footer" /> · {BRAND.hours}
              <br />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
          </div>
          <nav aria-label="Korepetycje">
            <h2>Korepetycje</h2>
            <ul role="list">
              {LEVELS.map((l) => (
                <li key={l.id}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/zaleglosci-z-matematyki">Zaległości z matematyki</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Informacje">
            <h2>Informacje</h2>
            <ul role="list">
              <li><Link href="/jak-wyglada-lekcja">Jak wygląda lekcja</Link></li>
              <li><Link href="/cennik">Cennik</Link></li>
              <li><Link href="/korepetycje-online">Korepetycje online</Link></li>
              <li><Link href="/kurs-maturalny">Kurs maturalny</Link></li>
              <li><Link href="/kurs-osmoklasisty">Kurs ósmoklasisty</Link></li>
              <li><Link href="/poradnik">Poradnik 2027</Link></li>
              {REFERRAL_CONFIRMED ? <li><Link href="/program-polecen">Program poleceń</Link></li> : null}
            </ul>
          </nav>
          <nav aria-label="Firma">
            <h2>Firma</h2>
            <ul role="list">
              <li><Link href="/o-nas">O nas</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/korepetycje-matematyka-warszawa">Warszawa</Link></li>
              <li><Link href="/regulamin">Regulamin</Link></li>
              <li><Link href="/polityka-prywatnosci">Polityka prywatności i cookies</Link></li>
              <li><CookieSettingsButton className="link-btn" /></li>
            </ul>
          </nav>
        </div>
        <div className="ftr__legal">
          <p>
            {LEGAL.name} z siedzibą w {LEGAL.seat}, {LEGAL.address}. KRS {LEGAL.krs}, {LEGAL.court}. NIP {LEGAL.nip}, REGON {LEGAL.regon}, kapitał zakładowy {LEGAL.capital}.
          </p>
          <p>© {new Date().getFullYear()} {BRAND.name}</p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BRAND, EXAMS, PRICES, type ExamId } from "@/config/brand";
import { FACTS, LEVELS, mergeFaq, LESSON_FLOW, RULES, START_STEPS, type LevelId } from "@/data/site";
import { BoardShowcase } from "@/components/content/BoardShowcase";
import { DaysTo, ExamCountdown } from "@/components/content/Countdown";
import { FounderVideo } from "@/components/content/FounderVideo";
import { CallbackWhen, HeroPhoneLine } from "@/components/content/HoursNote";
import { OpinionRail } from "@/components/content/OpinionRail";
import { PlanCalculator } from "@/components/content/PlanCalculator";
import { LeadForm } from "@/components/lead/LeadForm";
import { CtaLink } from "@/components/ui/CtaLink";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { SectionHead } from "@/components/ui/SectionHead";

/** Light section backgrounds. 19.12.2026: pages alternate cream ↔ sand (dark green for key blocks) so sections read apart. */
export type Tone = "cream" | "sand" | "paper";

/* ───────────────────────── HERO ───────────────────────── */
export function Hero({
  kicker,
  h1,
  lead,
  priceFocus = "both",
  photo = "home",
  exam,
  placement,
  priceRow,
}: {
  priceRow?: { b: string; t: string }[];
  kicker: string;
  h1: [string, string, string];
  lead: string;
  priceFocus?: "basic" | "extended" | "both";
  photo?: "home" | "desk";
  exam?: ExamId;
  placement: string;
}) {
  const img =
    photo === "home"
      ? { src: "/team/oliwia-o-nas.webp", w: 899, h: 1350, pos: "50% 18%", alt: "Oliwia Siedlec, założycielka ZdajMatme, przy biurku" }
      : { src: "/team/oliwia-siedlec.webp", w: 864, h: 1536, pos: "50% 24%", alt: "Oliwia Siedlec przy biurku, za nią tablica z zadaniem z funkcji kwadratowej" };
  const [kickerHead, ...rest] = kicker.split(" · ");
  const kickerTail = rest.join(" · ");
  const kickerShort = kicker.length > 36 && kickerTail ? kickerHead : kicker;
  return (
    <section className="hero" aria-labelledby="h1">
      <div className="shell hero__grid">
        <div className="hero__photo">
          <Image src={img.src} alt={img.alt} fill priority fetchPriority="high" sizes="(min-width: 900px) 520px, calc(100vw - 40px)" style={{ objectPosition: img.pos }} />
          <div className="hero__badge">
            {exam ? (
              <>
                <Icon name="calendar" className="sheet__arrow" />
                <span>
                  <b>{EXAMS[exam].short}</b>: {EXAMS[exam].human}. Zostało <b><DaysTo exam={exam} /></b>.
                </span>
              </>
            ) : (
              <>
                <span className="live" aria-hidden="true" />
                <span>
                  <b>{BRAND.owner.name}</b>, {BRAND.owner.role}. Telefon odbieramy {BRAND.hours}.
                </span>
              </>
            )}
          </div>
        </div>
        <div className="hero__copy">
          {/* Phone: kicker on one line (Juliusz 19.12) – long ones drop the part after "·", font fits the length. */}
          <span className="kicker hero__kicker" style={{ "--kl": kickerShort.length } as React.CSSProperties}>
            {kickerHead}
            {kickerTail ? <span className={kickerShort === kicker ? undefined : "hero__wide"}> · {kickerTail}</span> : null}
          </span>
          <h1 className="h1" id="h1">
            {h1[0]}
            <span className="mark">{h1[1]}</span>
            {h1[2]}
          </h1>
          <p className="lead">{lead}</p>
          <div className="price-row">
            {priceRow ? (
              priceRow.map((p) => (
                <div key={p.t}>
                  <b>{p.b}</b>
                  {p.t}
                </div>
              ))
            ) : (
              <>
                {priceFocus !== "extended" ? (
                  <div>
                    <b>{PRICES.basic} zł</b>60 min, poziom podstawowy
                  </div>
                ) : null}
                {priceFocus !== "basic" ? (
                  <div>
                    <b>{PRICES.extended} zł</b>60 min, poziom rozszerzony
                  </div>
                ) : null}
                <div>
                  <b>0 zł</b>rozmowa 15 min na start
                </div>
              </>
            )}
          </div>
          <div className="hero__ctas" data-hide-bar>
            {/* Phone: "Zadzwoń" next to the main button, on the first screen (Ads traffic is 98% mobile, 19.12). */}
            <div className="hero__btns">
              <PhoneLink placement={`${placement}_hero`} className="btn btn--ghost hero__call">
                <Icon name="phone" /> Zadzwoń
              </PhoneLink>
              <CtaLink href="#zapis" placement={`${placement}_hero`} label="umow_rozmowe" className="btn">
                <span>
                  Umów <span className="hero__wide">bezpłatną </span>rozmowę 15&nbsp;min
                </span>{" "}
                <Icon name="arrow" className="hero__arrow" />
              </CtaLink>
            </div>
            <HeroPhoneLine placement={placement} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FACTS ───────────────────────── */
export function Facts() {
  return (
    <section className="sec--cream" aria-label="Najważniejsze informacje" style={{ paddingBottom: "var(--sec)" }}>
      <ul role="list" className="shell facts">
        {FACTS.map((f) => (
          <li key={f.title} className="fact rv">
            <Icon name={f.icon} />
            <b>{f.title}</b>
            <span>{f.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── LEVEL GRID (home) ───────────────────────── */
const LEVEL_TEXT: Record<LevelId, string> = {
  sp: "Ułamki, procenty, równania. Bieżący materiał i luki.",
  e8: "Plan powtórek do 11 maja i zadania w stylu CKE.",
  lo: "Na bieżąco w ciągu roku: sprawdziany, kartkówki, funkcje, trygonometria. Podstawa i rozszerzenie.",
  mp: "Plan do 5 maja, arkusze CKE i luki z kilku lat.",
  mr: "Dowody, parametry, optymalizacja. Punkty na studia.",
  other: "Studia, poprawka, powrót do matematyki po przerwie.",
};
export function LevelGrid({ tone = "sand" }: { tone?: Tone }) {
  const items = LEVELS.filter((l) => l.id !== "other");
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="lvl-title">
      <div className="shell">
        <SectionHead kicker="Dla kogo" title={<span id="lvl-title">Wybierz etap nauki, a pokażemy, jak pracujemy</span>} />
        <div className="grid-3">
          {items.map((l) => (
            <Link key={l.id} href={l.href} className="card lvl rv">
              <span className="lvl__top">
                <span className="h3">{l.short}</span>
                <span className="lvl__price">{l.id === "lo" ? `${PRICES.basic} / ${PRICES.extended} zł` : `${l.price} zł`}</span>
              </span>
              <p>{LEVEL_TEXT[l.id]}</p>
              <span className="lvl__go">
                Zobacz szczegóły <Icon name="arrow" />
              </span>
            </Link>
          ))}
          <Link href="/zaleglosci-z-matematyki" className="card lvl rv">
            <span className="lvl__top">
              <span className="h3">Zaległości</span>
              <span className="lvl__price">od {PRICES.basic} zł</span>
            </span>
            <p>Diagnoza luk i plan nadrabiania. Bez obietnic ocen.</p>
            <span className="lvl__go">
              Zobacz szczegóły <Icon name="arrow" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── PROBLEMS + PLAN (landing pages) ───────────────────────── */
export function Problems({ title, items, tone = "cream" }: { title: string; items: { icon: string; title: string; text: string }[]; tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="pr-title">
      <div className="shell">
        <SectionHead kicker="Znamy to" title={<span id="pr-title">{title}</span>} />
        <ul role="list" className="probs">
          {items.map((p) => (
            <li key={p.title} className="card prob rv">
              <span className="ico">
                <Icon name={p.icon} />
              </span>
              <span>
                <b className="h3" style={{ display: "block", marginBottom: 4 }}>
                  {p.title}
                </b>
                <span className="muted">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Approach({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <section className="sec sec--sand" aria-labelledby="ap-title">
      <div className="shell">
        <SectionHead kicker="Plan" title={<span id="ap-title">{title}</span>} />
        <div className="grid-3">
          {items.map((p, i) => (
            <div key={p.title} className="card step rv">
              <small>KROK {i + 1}</small>
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── SIGNATURE: REAL LESSON ───────────────────────── */
export function LessonProof({ first = "lo", more = true }: { first?: "lo" | "e8" | "mr"; more?: boolean }) {
  return (
    <section className="sec sec--green" aria-labelledby="lesson-title" id="lekcja">
      <div className="shell">
        <SectionHead
          kicker="Prawdziwa lekcja, nie prezentacja"
          title={<span id="lesson-title">Tak wygląda godzina matematyki z nami</span>}
          lead="Zamiast zdjęcia laptopa pokazujemy prawdziwą tablicę z naszych lekcji. Korepetytor i uczeń piszą na niej razem."
        />
        <div className="boards">
          <div className="rv">
            <BoardShowcase first={first} />
          </div>
          <ol className="flow rv" aria-label="Przebieg lekcji">
            {LESSON_FLOW.map((s) => (
              <li key={s.title}>
                <span>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        {more ? (
          <p style={{ marginTop: 22 }}>
            <Link href="/jak-wyglada-lekcja" className="link" style={{ color: "#fff" }}>
              Więcej o tym, jak wygląda lekcja online
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}

/* ───────────────────────── HOW IT STARTS ───────────────────────── */
export function StartSteps({ tone = "cream" }: { tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="start-title">
      <div className="shell">
        <SectionHead kicker="Jak zacząć" title={<span id="start-title">Od telefonu do pierwszej lekcji</span>} lead="Nie musisz niczego kupować, żeby porozmawiać. Decyzję podejmujesz po rozmowie." />
        <ol role="list" className="steps">
          {START_STEPS.map((s, i) => (
            <li key={s.title} className="card step rv">
              <small>KROK {i + 1}</small>
              <h3 className="h3">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── PRICING ───────────────────────── */
export function Pricing({ exam, placement, tone = "cream" }: { exam?: ExamId; placement: string; tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="price-title" id="cennik">
      <div className="shell">
        <SectionHead kicker="Cennik" title={<span id="price-title">Cena podana od razu, bez gwiazdek</span>} lead="Płacisz za lekcje, które się odbyły. Rozliczenie po każdym miesiącu nauki." />
        <div className="pricing">
          <div className="ptable rv">
            <div className="ptable__head">
              <span>Lekcja indywidualna 1:1 online</span>
              <span>60 minut</span>
            </div>
            <div className="ptable__row">
              <b>Poziom podstawowy</b>
              <span className="ptable__price">
                {PRICES.basic} zł <span>/ lekcja</span>
              </span>
              <small>Klasy 4–8, egzamin ósmoklasisty, liceum i technikum, matura podstawowa</small>
            </div>
            <div className="ptable__row">
              <b>Poziom rozszerzony</b>
              <span className="ptable__price">
                {PRICES.extended} zł <span>/ lekcja</span>
              </span>
              <small>Liceum i technikum na rozszerzeniu, matura rozszerzona</small>
            </div>
            <div className="ptable__row">
              <b>Pakiet 10 lekcji</b>
              <span className="ptable__price">
                {PRICES.pack10.basic} zł <span>/ {PRICES.pack10.extended} zł</span>
              </span>
              <small>Podstawa / rozszerzenie. To {PRICES.pack10.basic / 10} zł i {PRICES.pack10.extended / 10} zł za lekcję.</small>
            </div>
            <div className="ptable__row">
              <b>Rozmowa na start</b>
              <span className="ptable__price">0 zł</span>
              <small>15 minut z korepetytorem: poziom ucznia, problem, plan. Bez zobowiązań.</small>
            </div>
          </div>
          <div className="rv">
            <PlanCalculator initialGoal={exam ?? "current"} placement={placement} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── RULES ───────────────────────── */
export function Rules({ tone = "sand" }: { tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="rules-title">
      <div className="shell">
        <SectionHead kicker="Jasne zasady" title={<span id="rules-title">Wiesz, na co się umawiasz</span>} lead="Zasady z naszego regulaminu i odpowiedzi na pytania, które rodzice zadają najczęściej." />
        <ul role="list" className="rules rv">
          {RULES.map((r) => (
            <li key={r.title}>
              <Icon name="checkCircle" />
              <span>
                <b>{r.title}</b>
                <span>{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="small muted" style={{ marginTop: 14 }}>
          Pełne zasady: <Link href="/regulamin" className="link">regulamin</Link>.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── FOUNDER ───────────────────────── */
export function Founder({ tone = "sand" }: { tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="founder-title">
      <div className="shell founder">
        <div className="rv">
          <FounderVideo />
        </div>
        <div className="rv" style={{ display: "grid", gap: 18 }}>
          <span className="kicker">Kto za tym stoi</span>
          <h2 className="h2" id="founder-title">
            Za ZdajMatme stoi konkretna osoba, nie anonimowa platforma
          </h2>
          <p className="lead">
            ZdajMatme założyła {BRAND.owner.name}. Na nagraniu obok rozwiązuje zadanie z procentów tak, jak na lekcji: krok po kroku, na tablicy.
          </p>
          <p>
            <b>{BRAND.owner.name}</b>, założycielka ZdajMatme
          </p>
          <div>
            <Link href="/o-nas" className="link">
              Poznaj nas bliżej
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── OPINIONS ───────────────────────── */
export function Opinions({ tone = "sand" }: { tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="op-title">
      <div className="shell">
        <SectionHead kicker="Po lekcjach" title={<span id="op-title">Co piszą nam rodzice i uczniowie</span>} lead="Bez gwiazdek i wymyślonych statystyk. Prawdziwe wiadomości, które dostajemy po zajęciach." />
        <OpinionRail />
      </div>
    </section>
  );
}

/* ───────────────────────── EXAM DATES ───────────────────────── */
export function ExamDates({ main }: { main?: ExamId }) {
  return (
    <section className="sec sec--cream" aria-labelledby="ex-title">
      <div className="shell">
        <SectionHead kicker="Terminy CKE 2027" title={<span id="ex-title">Ile czasu zostało do egzaminów</span>} lead="Daty z harmonogramu Centralnej Komisji Egzaminacyjnej. Liczymy od dzisiaj." />
        <ExamCountdown main={main} />
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function FaqSection({ extra = [], tone = "cream" }: { extra?: readonly { q: string; a: string }[]; tone?: Tone }) {
  return (
    <section className={`sec sec--${tone}`} aria-labelledby="faq-title">
      <div className="shell">
        <SectionHead kicker="Pytania" title={<span id="faq-title">Pytania, które słyszymy najczęściej</span>} />
        <Faq items={mergeFaq(extra)} />
      </div>
    </section>
  );
}

/* ───────────────────────── QUICK CALLBACK (landing pages, right under the hero) ─────────────────────────
 * 19.12.2026: Ads visitors (98% phone) scroll ~11% of the page; the only form was on screen 14 of 15.
 * Same form and events as the bottom one, level taken from the page, chips folded ("zmień"). */
export function QuickCallback({ level, placement, fold = false }: { level?: LevelId; placement: string; fold?: boolean }) {
  return (
    <section className="sec sec--green quick" id="zapis" aria-labelledby="quick-title" data-hide-bar>
      <div className="shell quick__wrap">
        <div>
          <span className="kicker">Bezpłatnie, bez zobowiązań</span>
          <h2 className="h2" id="quick-title">
            Oddzwonimy i umówimy 15 minut rozmowy
          </h2>
          <p className="lead">
            <CallbackWhen />
          </p>
        </div>
        <LeadForm defaultLevel={level} placement={`${placement}_quick`} compact={fold} />
      </div>
    </section>
  );
}

/* ───────────────────────── LEAD (always the last section before the footer) ───────────────────────── */
export function LeadSection({ level, placement, title = "Zacznij od 15 minut rozmowy", id = "zapis" }: { level?: LevelId; placement: string; title?: string; id?: string }) {
  return (
    <section className="sec sec--green" id={id} aria-labelledby="zapis-title" data-hide-bar>
      <div className="shell lead-wrap">
        <div className="lead-side">
          <span className="kicker">Bezpłatnie, bez zobowiązań</span>
          <h2 className="h2" id="zapis-title">
            {title}
          </h2>
          <p className="lead">Zostaw numer i zaznacz etap nauki. Oddzwonimy, porozmawiamy o uczniu i zaproponujemy korepetytora oraz termin pierwszej lekcji.</p>
          <ul role="list">
            <li>
              <Icon name="check" />
              <span>Krótka rozmowa o uczniu: etap nauki, cel i dogodne terminy.</span>
            </li>
            <li>
              <Icon name="check" />
              <span>
                Cena znana od początku: {PRICES.basic} zł lub {PRICES.extended} zł za 60 minut.
              </span>
            </li>
            <li>
              <Icon name="check" />
              <span>Decyzję o lekcjach podejmujesz po rozmowie.</span>
            </li>
          </ul>
          <div className="sign">
            <Image src="/team/oliwia-kontakt.webp" alt="" width={104} height={104} />
            <span>
              <b>Wolisz zadzwonić?</b>
              <span>
                <PhoneLink placement={`${placement}_side`} className="link" /> · {BRAND.hours}
              </span>
            </span>
          </div>
        </div>
        <LeadForm defaultLevel={level} placement={placement} />
      </div>
    </section>
  );
}

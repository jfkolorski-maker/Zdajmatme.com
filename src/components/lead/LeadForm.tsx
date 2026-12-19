"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { BRAND } from "@/config/brand";
import { LEVELS, type LevelId } from "@/data/site";
import { readAttribution } from "@/lib/ads/attribution";
import { track } from "@/lib/ads/track";
import { readConsent } from "@/lib/consent";
import { FREQ_IDS, FREQ_LABEL, GOAL_IDS, GOAL_LABEL, TIME_IDS, TIME_LABEL, validateCallback } from "@/lib/lead/schema";
import { Icon } from "@/components/ui/Icon";
import { PhoneLink } from "@/components/ui/PhoneLink";

type Phase = "callback" | "details" | "done";
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string };

const uuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (Math.random() * 16) >> (+c / 4)).toString(16));

async function send(body: Record<string, unknown>): Promise<{ ok: boolean; demo?: boolean; error?: string }> {
  try {
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; demo?: boolean; error?: string };
    return { ok: res.ok && json.ok === true, demo: json.demo, error: json.error };
  } catch {
    return { ok: false, error: "Brak połączenia z internetem." };
  }
}

/**
 * Two-step lead form (brief §34, model "B+"):
 *  step 1 – level + phone = the lead (fewest fields that still let us call back with context);
 *  step 2 – three optional questions that shorten the call and help match a tutor.
 * It never pretends to pick a tutor automatically. Success only after the server confirms (C-10).
 */
export function LeadForm({ defaultLevel, placement, compact = false }: { defaultLevel?: LevelId; placement: string; compact?: boolean }) {
  const uid = useId();
  const submissionId = useRef<string>("");
  const started = useRef(false);
  const [phase, setPhase] = useState<Phase>("callback");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [demo, setDemo] = useState(false);

  const [level, setLevel] = useState<string | undefined>(defaultLevel);
  // Compact form (landing pages, right under the hero): the page already names the level, so its chips stay folded.
  const [showLevels, setShowLevels] = useState(!(compact && defaultLevel));
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"parent" | "student">("parent");
  const [adult, setAdult] = useState(false);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<ReturnType<typeof validateCallback>>({});

  // After each step the card changes height: bring its top back into view and move focus to its heading (screen readers).
  useEffect(() => {
    if (phase === "callback") return;
    const el = document.querySelector<HTMLElement>(`[data-form="${CSS.escape(uid)}"]`);
    if (!el) return;
    if (el.getBoundingClientRect().top < 70) el.scrollIntoView({ block: "start", behavior: "smooth" });
    el.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
  }, [phase, uid]);
  const phoneRef = useRef<HTMLInputElement>(null);

  const [goal, setGoal] = useState<string>();
  const [freq, setFreq] = useState<string>();
  const [times, setTimes] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const begin = () => {
    if (started.current) return;
    started.current = true;
    track({ name: "lead_form_start", placement });
  };

  const base = () => ({
    submissionId: (submissionId.current ||= uuid()),
    hp_x7q: hp,
    pageUrl: window.location.pathname + window.location.search,
    placement,
    attribution: withConsent(readAttribution() as Record<string, string> | null),
  });

  async function submitCallback(e: React.FormEvent) {
    e.preventDefault();
    begin();
    const errs = validateCallback({ level, phone, role, adultOrGuardian: adult });
    setErrors(errs);
    if (Object.keys(errs).length) {
      if (errs.phone) phoneRef.current?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    const res = await send({ stage: "callback", ...base(), level, phone, role, adultOrGuardian: adult });
    if (!res.ok) {
      setStatus({ kind: "error", message: res.error || "Nie udało się wysłać zgłoszenia." });
      return;
    }
    track({ name: "lead_submit", transactionId: submissionId.current, leadType: "callback", level: level!, placement });
    setDemo(Boolean(res.demo));
    setStatus({ kind: "idle" });
    setPhase("details");
  }

  async function submitDetails(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const res = await send({ stage: "details", ...base(), level, phone, goal, frequency: freq, times, name, message });
    if (!res.ok) {
      setStatus({ kind: "error", message: res.error || "Nie udało się wysłać odpowiedzi." });
      return;
    }
    track({ name: "form_step_complete", step: 2, placement });
    setStatus({ kind: "idle" });
    setPhase("done");
  }

  const sending = status.kind === "sending";
  const errorBox =
    status.kind === "error" ? (
      <div className="notice notice--err" role="alert">
        {status.message} Możesz też zadzwonić: <PhoneLink placement={`${placement}_error`} className="link" />.
      </div>
    ) : null;
  const demoBox = demo ? (
    <div className="notice notice--demo" role="note">
      <b>Wersja demonstracyjna.</b> Formularz działa, ale dane nie zostały nigdzie wysłane.
    </div>
  ) : null;

  if (phase === "done")
    return (
      <div className="form done" aria-live="polite" data-form={uid}>
        <span className="done__icon">
          <Icon name="check" />
        </span>
        <h3 className="h3" tabIndex={-1}>{demo ? "Koniec testu formularza (demo)." : "Dziękujemy, mamy wszystko."}</h3>
        <p className="muted">
          {demo ? "W wersji demonstracyjnej nikt nie oddzwoni, bo dane nie zostały wysłane." : `Oddzwonimy w godzinach ${BRAND.hours}.`} Jeśli wolisz porozmawiać od razu, zadzwoń: <PhoneLink placement={`${placement}_done`} className="link" />.
        </p>
        {demoBox}
      </div>
    );

  if (phase === "details")
    return (
      <form className="form" onSubmit={submitDetails} noValidate aria-live="polite" data-form={uid} data-clarity-mask="True">
        <div className="form__progress" aria-hidden="true">
          <i className="on" />
          <i className="on" />
          <span>Krok 2 z 2 · opcjonalny</span>
        </div>
        <div className="done">
          <span className="done__icon">
            <Icon name="check" />
          </span>
          <h3 className="h3" tabIndex={-1}>{demo ? "Wersja demonstracyjna: tak wygląda potwierdzenie." : `Zgłoszenie przyjęte. Oddzwonimy w godzinach ${BRAND.hours}.`}</h3>
          <p className="muted small">Chcesz, żeby rozmowa była krótsza? Odpowiedz na 3 pytania. Pomogą nam dobrać korepetytora.</p>
        </div>
        {demoBox}
        <Chips legend="Co jest teraz najważniejsze?" name={`${uid}-goal`} options={GOAL_IDS.map((id) => ({ id, label: GOAL_LABEL[id] }))} value={goal} onChange={setGoal} />
        <Chips legend="Ile lekcji w tygodniu bierzecie pod uwagę?" name={`${uid}-freq`} options={FREQ_IDS.map((id) => ({ id, label: FREQ_LABEL[id] }))} value={freq} onChange={setFreq} />
        <fieldset className="fld">
          <legend>Kiedy lekcje pasują najbardziej?</legend>
          <div className="chips">
            {TIME_IDS.map((id) => (
              <label key={id} className="chip">
                <input type="checkbox" checked={times.includes(id)} onChange={(e) => setTimes((t) => (e.target.checked ? [...t, id] : t.filter((x) => x !== id)))} />
                <span>{TIME_LABEL[id]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="fld">
          <label htmlFor={`${uid}-name`}>Imię osoby, do której dzwonimy (opcjonalnie)</label>
          <input id={`${uid}-name`} className="inp" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        </div>
        <div className="fld">
          <label htmlFor={`${uid}-msg`}>Coś, co warto wiedzieć przed rozmową? (opcjonalnie)</label>
          <textarea id={`${uid}-msg`} className="inp" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} placeholder="np. dział, z którym jest kłopot, wynik próbnego egzaminu" />
        </div>
        {errorBox}
        <button className="btn btn--block" type="submit" disabled={sending}>
          {sending ? "Wysyłam…" : "Wyślij odpowiedzi"}
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={() => setPhase("done")}>
          Pomiń, porozmawiamy przez telefon
        </button>
      </form>
    );

  return (
    <form className="form" onSubmit={submitCallback} noValidate onFocusCapture={begin} data-clarity-mask="True">
      <div className="form__progress" aria-hidden="true">
        <i className="on" />
        <i />
        <span>Krok 1 z 2 · 20 sekund</span>
      </div>
      {showLevels ? (
        <fieldset className="fld" aria-describedby={errors.level ? `${uid}-lerr` : undefined}>
        <legend>Kogo dotyczy?</legend>
        <div className="chips">
          {LEVELS.map((l) => (
            <label key={l.id} className="chip">
              <input type="radio" name={`${uid}-level`} value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} />
              <span>{l.short}</span>
            </label>
          ))}
        </div>
        {errors.level ? (
          <p className="err" id={`${uid}-lerr`}>
            {errors.level}
          </p>
        ) : null}
        </fieldset>
      ) : (
        <p className="form__level">
          Dotyczy: <b>{LEVELS.find((l) => l.id === level)?.short}</b>{" "}
          <button type="button" className="link" onClick={() => setShowLevels(true)}>
            zmień
          </button>
        </p>
      )}

      <div className="fld">
        <label htmlFor={`${uid}-phone`}>Numer telefonu</label>
        <input
          ref={phoneRef}
          id={`${uid}-phone`}
          className="inp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="np. 600 100 200"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? `${uid}-perr` : undefined}
        />
        {errors.phone ? (
          <p className="err" id={`${uid}-perr`}>
            {errors.phone}
          </p>
        ) : null}
      </div>

      <fieldset className="fld">
        <legend className="sr-only">Kto wypełnia formularz?</legend>
        <div className="chips">
          <label className="chip">
            <input type="radio" name={`${uid}-role`} checked={role === "parent"} onChange={() => setRole("parent")} />
            <span>Jestem rodzicem / opiekunem</span>
          </label>
          <label className="chip">
            <input type="radio" name={`${uid}-role`} checked={role === "student"} onChange={() => setRole("student")} />
            <span>Jestem uczniem</span>
          </label>
        </div>
        {role === "student" ? (
          <label className="check">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} aria-invalid={errors.adultOrGuardian ? true : undefined} />
            <span>Mam 18 lat albo podaję numer rodzica lub opiekuna.</span>
          </label>
        ) : null}
        {errors.adultOrGuardian ? <p className="err">{errors.adultOrGuardian}</p> : null}
      </fieldset>

      <div className="hp" aria-hidden="true">
        <label>
          Nie wypełniaj
          <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </label>
      </div>

      {errorBox}
      <button className="btn btn--block" type="submit" disabled={sending}>
        {sending ? "Wysyłam…" : "Oddzwońcie do mnie"}
      </button>
      <p className="form__info">
        Zadzwonimy, żeby umówić bezpłatną 15-minutową rozmowę. Numer wykorzystamy tylko do kontaktu w tej sprawie. Administrator danych: ZDAJ TO sp. z o.o.{" "}
        <Link href={BRAND.privacyUrl} className="link">
          Polityka prywatności
        </Link>
        .
      </p>
      <p className="form__alt">
        Wolisz od razu? <PhoneLink placement={`${placement}_alt`} /> · {BRAND.hours}
      </p>
    </form>
  );
}

function Chips({ legend, name, options, value, onChange }: { legend: string; name: string; options: { id: string; label: string }[]; value?: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="fld">
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o.id} className="chip">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The cookie choice travels with the lead: Google requires consent for ad user data before a click id may be
 * uploaded as an offline conversion, so the sheet must know which leads may be imported (ad_consent = granted).
 */
function withConsent(attr: Record<string, string> | null): Record<string, string> {
  const c = readConsent();
  return { ...(attr ?? {}), ad_consent: c?.marketing ? "granted" : "denied" };
}

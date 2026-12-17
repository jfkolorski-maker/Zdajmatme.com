"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icons";
import { BRAND } from "@/config/brand";
import type { QuizAnswers } from "@/data/quiz";
import { newLeadId } from "@/components/quiz/capture";
import { readAttribution } from "@/lib/ads/attribution";
import { track } from "@/lib/ads/track";
import { normalizePhone } from "@/lib/lead/schema";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/**
 * "Oddzwońcie do mnie" = request for the free 15-minute call with a tutor (owner 17.12: no trial
 * lessons; the call checks the level and gives a plan). The shortest way to become a lead: phone + consent, one tap.
 * For Ads visitors who won't call right now and won't go through the quiz.
 * Delivered as stage "callback" (own row in the sheet) and counted as `lead_submit` (leadType "callback").
 * PRIVACY: the phone goes only to /api/leads, never to analytics.
 */
export function CallbackForm({
  placement,
  answers = {},
  tone = "dark",
  className = "",
}: {
  placement: string;
  /** What the page is about (e.g. matura) – shown to whoever calls back. */
  answers?: QuizAnswers;
  tone?: "dark" | "light";
  className?: string;
}) {
  const uid = useId();
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const submissionId = useRef(newLeadId());
  const honeypot = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  const phoneOk = normalizePhone(phone) !== null;
  const phoneErr = touched && !phoneOk ? (phone.trim() ? "Podaj poprawny numer, np. 730 170 804." : "Podaj numer telefonu.") : undefined;
  const consentErr = touched && !consent ? "Zaznacz zgodę, abyśmy mogli oddzwonić." : undefined;
  const dark = tone === "dark";
  const errTone = dark ? "!text-red-300" : "";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    setTouched(true);
    if (!phoneOk || !consent) {
      document.getElementById(`${uid}-${!phoneOk ? "phone" : "consent"}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const attribution = readAttribution();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: "callback",
          submissionId: submissionId.current,
          phone,
          consent: true,
          answers,
          company: honeypot.current?.value ?? "",
          pageUrl: window.location.href,
          attribution: attribution ? Object.fromEntries(Object.entries(attribution).filter(([, v]) => typeof v === "string" && v)) : undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Nie udało się wysłać numeru.");
      track({ name: "phone_capture" });
      track({ name: "lead_submit", transactionId: `${submissionId.current}-callback`, leadType: "callback" });
      setStatus({ kind: "sent" });
    } catch (err) {
      const msg = err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Brak połączenia z internetem.";
      setStatus({ kind: "error", message: msg });
    }
  };

  const box = dark ? "border-white/15 bg-night/70 text-white backdrop-blur" : "border-line bg-white text-surface shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]";
  const muted = dark ? "text-white/70" : "text-muted";

  if (status.kind === "sent") {
    return (
      <div role="status" className={`w-full rounded-2xl border p-5 text-center ${box} ${className}`}>
        <p className="inline-flex items-center gap-2 text-[1.05rem] font-semibold">
          <Icon name="check" size={20} className="text-accent" /> Dziękujemy, mamy Twój numer
        </p>
        <p className={`mt-1.5 text-[0.92rem] ${muted}`}>Oddzwonimy na bezpłatną 15-minutową rozmowę: sprawdzimy poziom ucznia i zaproponujemy plan. Telefony odbieramy w godz. {BRAND.hours}.</p>
      </div>
    );
  }

  const busy = status.kind === "sending";
  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Bezpłatna rozmowa z korepetytorem – zostaw numer, oddzwonimy"
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track({ name: "cta_click", placement, label: "callback_focus" });
        }
      }}
      className={`relative w-full rounded-2xl border p-4 text-left sm:p-5 ${box} ${className}`}
    >
      <label htmlFor={`${uid}-phone`} className="block text-[0.98rem] font-semibold">
        Bezpłatna rozmowa z korepetytorem (15 min) <span className={`font-normal ${muted}`}>– zostaw numer, oddzwonimy.</span>
      </label>
      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Twój numer telefonu"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={Boolean(phoneErr)}
          aria-describedby={phoneErr ? `${uid}-phone-err` : undefined}
          className={`field-input min-w-0 flex-1 ${phoneErr ? "has-error" : ""}`}
        />
        <button type="submit" disabled={busy} aria-busy={busy} className="btn btn-primary shrink-0 disabled:cursor-wait disabled:opacity-80">
          {busy ? (
            <>
              <span className="spinner" aria-hidden="true" /> Wysyłanie…
            </>
          ) : (
            <>
              Oddzwońcie do mnie <Icon name="phone" size={18} />
            </>
          )}
        </button>
      </div>
      {phoneErr && (
        <p id={`${uid}-phone-err`} className={`field-error ${errTone}`}>
          {phoneErr}
        </p>
      )}
      <label className={`mt-3 flex cursor-pointer items-start gap-2.5 text-[0.8rem] leading-snug ${muted}`}>
        <input
          id={`${uid}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={Boolean(consentErr)}
          className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#ffa550]"
        />
        <span>
          Zgadzam się na kontakt telefoniczny w sprawie zajęć (
          <a href={BRAND.privacyUrl} target="_blank" className={`font-semibold underline underline-offset-2 ${dark ? "text-white" : "text-surface"}`}>
            Polityka prywatności
          </a>
          ).
        </span>
      </label>
      {consentErr && <p className={`field-error ${errTone}`}>{consentErr}</p>}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Nie wypełniaj
          <input ref={honeypot} type="text" name="hp_cb" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore defaultValue="" />
        </label>
      </div>
      {status.kind === "error" && (
        <p role="alert" className={`mt-3 rounded-xl border px-3 py-2 text-[0.85rem] ${dark ? "border-red-300/40 bg-red-500/10 text-red-200" : "border-red-200 bg-red-50 text-red-800"}`}>
          {status.message} Możesz też zadzwonić: <span className="font-bold tabular-nums">{BRAND.phone}</span>
        </p>
      )}
      <p className={`mt-2.5 text-[0.8rem] ${muted}`}>Oddzwaniamy w godz. {BRAND.hours}. Rozmowa jest bezpłatna i do niczego nie zobowiązuje.</p>
    </form>
  );
}

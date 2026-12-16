"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { newLeadId } from "@/components/quiz/capture";
import { Icon } from "@/components/ui/icons";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { BRAND } from "@/config/brand";
import { readAttribution } from "@/lib/ads/attribution";
import { track } from "@/lib/ads/track";
import { buildGreeting, type Greeting } from "@/lib/assistant/greeting";
import { readConsent } from "@/lib/consent";
import { DUR, EASE_OUT } from "@/lib/motion";

/**
 * AI assistant "Aleksandra" (ported from Bartek on flipor.pl): a chat bubble bottom-right,
 * above the mobile "Umów pierwszą lekcję | telefon" bar. 10 s after arrival she greets the
 * visitor once per session with a line fitted to the page, the ad phrase and the time of day
 * (src/lib/assistant/greeting.ts) – only after the cookie banner is answered and, on phones,
 * once the hero is scrolled away. On phones she steps aside while the quiz is on screen.
 * The conversation is kept for the browser session. Answers come from /api/assistant; the
 * first saved phone number fires lead_submit (the Google Ads primary conversion).
 */
type Msg = { role: "user" | "assistant"; content: string };

const STORE = "zdajmatme.assistant.v1";
const TEASER_SEEN = "zdajmatme.assistant.teaser";
/** AI-generated portrait (Juliusz 16.12), not a real person – she is always labelled as an AI assistant. */
const AVATAR = "/asystent/aleksandra.webp";
const GREET_AFTER_MS = 10_000;
const NAME = "Aleksandra";

export function Assistant() {
  const [heroOut, setHeroOut] = useState(false);
  const [quizOnScreen, setQuizOnScreen] = useState(false);
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [stored] = useState(restore);
  const [messages, setMessages] = useState<Msg[]>(stored.messages);
  const [leadId] = useState(stored.leadId);
  const [input, setInput] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(stored.saved);
  // built after mount: the ad click ids / UTM tags are stored by <Tracking /> in an effect on the first page view
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      setGreeting(buildGreeting({ path: window.location.pathname, attribution: readAttribution(), hour: new Date().getHours(), returning: stored.messages.length > 0 })),
    );
    return () => cancelAnimationFrame(raf);
  }, [stored]);
  const [typing, setTyping] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ messages, leadId, saved }));
    } catch {}
  }, [messages, leadId, saved]);

  // appear once the hero is gone; step aside (phones) while the quiz is on screen
  useEffect(() => {
    const hero = document.getElementById("start");
    const quiz = document.getElementById("zapisy");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setHeroOut(!e.isIntersecting), { rootMargin: "-25% 0px 0px 0px" });
      io.observe(hero);
      ios.push(io);
    }
    if (quiz) {
      const io = new IntersectionObserver(([e]) => setQuizOnScreen(e.isIntersecting), { rootMargin: "0px 0px -10% 0px" });
      io.observe(quiz);
      ios.push(io);
    }
    const raf = hero ? 0 : requestAnimationFrame(() => setHeroOut(true));
    return () => {
      ios.forEach((io) => io.disconnect());
      cancelAnimationFrame(raf);
    };
  }, []);

  // the greeting: once per session, 10 s after arrival, after the cookie banner, never over an open chat
  const [due, setDue] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDue(true), GREET_AFTER_MS);
    return () => clearTimeout(t);
  }, []);
  const [consentAnswered, setConsentAnswered] = useState(false);
  useEffect(() => {
    if (!due || consentAnswered) return;
    const check = () => readConsent() !== null && setConsentAnswered(true);
    check();
    const t = setInterval(check, 1500);
    return () => clearInterval(t);
  }, [due, consentAnswered]);
  useEffect(() => {
    if (!due || !consentAnswered || open || teaser || messages.length > 0) return;
    try {
      if (sessionStorage.getItem(TEASER_SEEN)) return;
    } catch {}
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (!desktop && (!heroOut || quizOnScreen)) return;
    const show = requestAnimationFrame(() => {
      setTeaser(true);
      track({ name: "cta_click", placement: "assistant", label: "greeting_shown" });
      try {
        sessionStorage.setItem(TEASER_SEEN, "1");
      } catch {}
    });
    const t = setTimeout(() => setTyping(false), 1300);
    return () => {
      cancelAnimationFrame(show);
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [due, consentAnswered, heroOut, quizOnScreen, open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  // Esc closes; lock page scroll on phones while the sheet is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const small = window.matchMedia("(max-width: 767px)").matches;
    const prev = document.body.style.overflow;
    if (small) document.body.style.overflow = "hidden";
    const focus = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(focus);
    };
  }, [open]);

  function openChat(label: string) {
    setOpen(true);
    setTeaser(false);
    track({ name: "cta_click", placement: "assistant", label });
  }

  async function send(text: string) {
    const content = text.trim().slice(0, 1200);
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const attribution = readAttribution();
      const r = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          messages: trimHistory(next),
          pageUrl: window.location.href,
          context: greeting?.context,
          attribution: attribution ? Object.fromEntries(Object.entries(attribution).filter(([, v]) => typeof v === "string" && v)) : undefined,
        }),
      });
      const j = (await r.json().catch(() => null)) as { reply?: string; leadSaved?: boolean } | null;
      setMessages([...next, { role: "assistant", content: j?.reply || `Przepraszam, coś poszło nie tak. Zadzwoń: ${BRAND.phone}.` }]);
      if (j?.leadSaved && !saved) {
        setSaved(true);
        // same event as the quiz form → the "Lead - formularz (lead_submit)" conversion; one per conversation
        track({ name: "lead_submit", transactionId: `${leadId}-chat` });
      }
    } catch {
      setMessages([...next, { role: "assistant", content: `Brak połączenia. Spróbuj ponownie albo zadzwoń: ${BRAND.phone}.` }]);
    } finally {
      setBusy(false);
    }
  }

  const launcherVisible = (heroOut || teaser) && !open;
  return (
    <>
      {/* launcher */}
      <AnimatePresence>
        {launcherVisible && (
          <motion.div
            key="launcher"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: DUR.ui, ease: EASE_OUT }}
            className={`fixed right-3 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.25rem)] z-[55] flex-col items-end gap-2 md:right-6 md:bottom-6 md:flex ${quizOnScreen && !teaser ? "hidden" : "flex"}`}
          >
            <AnimatePresence>
              {teaser && (
                <motion.div
                  key="teaser"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: DUR.ui, ease: EASE_OUT }}
                  role="status"
                  className="relative w-[min(19rem,calc(100vw-1.5rem))] origin-bottom-right rounded-3xl rounded-br-md bg-header p-4 pr-9 text-white shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)] ring-1 ring-white/15"
                >
                  <button type="button" aria-label="Zamknij powitanie" onClick={() => setTeaser(false)} className="absolute top-3 right-3 text-white/50 hover:text-white">
                    <Icon name="close" size={16} />
                  </button>
                  <p className="text-[0.95rem] font-bold leading-tight">{greeting?.hello ?? `Cześć, jestem ${NAME} 👋`}</p>
                  <p className="mt-0.5 text-[0.7rem] font-semibold tracking-wide text-accent uppercase">Asystentka AI · {BRAND.name}</p>
                  {typing ? (
                    <div className="mt-2 flex w-fit gap-1 rounded-full bg-white/10 px-3 py-2" aria-label={`${NAME} pisze`}>
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent/80" style={{ animationDelay: `${d * 0.15}s` }} />
                      ))}
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR.ui, ease: EASE_OUT }}>
                      <button type="button" onClick={() => openChat("greeting")} className="mt-2 text-left text-[0.9rem] leading-snug text-white/80">
                        {greeting?.text}
                      </button>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(greeting?.chips ?? []).map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              openChat("greeting_chip");
                              void send(c);
                            }}
                            className="rounded-full bg-white/10 px-3 py-1.5 text-[0.8rem] font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-accent hover:text-night"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => openChat("launcher")}
              aria-label={`Otwórz czat z asystentką AI ${NAME}`}
              className="group relative grid h-14 w-14 place-items-center rounded-full bg-accent shadow-[0_18px_40px_-12px_rgba(255,165,80,0.7)] ring-4 ring-white/15 transition-transform hover:scale-105 active:scale-95 md:h-16 md:w-16"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.6s] motion-reduce:hidden" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={AVATAR} alt="" width={64} height={64} className="relative h-full w-full rounded-full object-cover" />
              <span className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-white" aria-hidden="true" />
              <span className="absolute -bottom-1 -left-1 rounded-full bg-night px-1.5 py-0.5 text-[0.6rem] leading-none font-bold text-accent ring-2 ring-accent" aria-hidden="true">
                AI
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* chat window: bottom sheet on phones, card on desktop */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[2px] md:hidden"
            />
            <motion.section
              key="panel"
              role="dialog"
              aria-label={`Czat z asystentką AI ${NAME}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: DUR.ui, ease: EASE_OUT }}
              className="fixed inset-x-0 bottom-0 z-[71] flex h-[88dvh] flex-col overflow-hidden rounded-t-3xl bg-night ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] md:inset-x-auto md:right-6 md:bottom-6 md:h-[min(40rem,calc(100vh-6rem))] md:w-[25rem] md:rounded-3xl"
            >
              <header className="flex items-center gap-3 bg-header px-4 py-3 text-white">
                <span className="relative h-11 w-11 shrink-0 rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={AVATAR} alt="" width={44} height={44} className="h-full w-full rounded-full object-cover" />
                  <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-header" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-tight">{NAME}</p>
                  <p className="text-xs text-white/65">Asystentka AI · odpowiada od razu</p>
                </div>
                <PhoneLink placement="assistant" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors hover:bg-white/20">
                  <Icon name="phone" size={18} className="text-accent" />
                  <span className="sr-only">Zadzwoń: {BRAND.phone}</span>
                </PhoneLink>
                <button type="button" onClick={() => setOpen(false)} aria-label="Zamknij czat" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors hover:bg-white/20">
                  <Icon name="close" size={18} />
                </button>
              </header>

              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
                <Bubble role="assistant">{greeting ? `${greeting.hello} ${greeting.text}` : `Cześć, jestem ${NAME} 👋 asystentka AI ${BRAND.name}. W czym mogę pomóc?`}</Bubble>
                {messages.length === 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(greeting?.chips ?? ["Ile kosztuje lekcja?", "Oddzwońcie do mnie"]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => send(c)}
                        className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-night"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
                {messages.map((m, i) => (
                  <Bubble key={i} role={m.role}>
                    {m.content}
                  </Bubble>
                ))}
                {messages.length >= 2 && !saved && !busy && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (phone.replace(/\D/g, "").length < 9) return;
                      void send(`Mój numer: ${phone.trim()}`);
                      setPhone("");
                    }}
                    className="rounded-2xl border border-white/10 bg-surface p-3"
                  >
                    <p className="mb-2 text-sm font-bold text-white">📞 Zostaw numer – oddzwonimy i ustalimy pierwszą lekcję</p>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.slice(0, 20))}
                        placeholder="np. 512 345 678"
                        aria-label="Twój numer telefonu"
                        className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 text-[16px] text-white outline-none placeholder:text-white/40 focus:border-accent"
                      />
                      <button type="submit" disabled={phone.replace(/\D/g, "").length < 9} className="h-11 shrink-0 rounded-xl bg-accent px-4 text-sm font-bold text-night transition-colors hover:bg-accent-bright disabled:opacity-40">
                        Oddzwońcie
                      </button>
                    </div>
                  </form>
                )}
                {busy && (
                  <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-surface px-4 py-3.5 ring-1 ring-white/10" aria-label={`${NAME} pisze`}>
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-accent/80" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                )}
                {saved && (
                  <p className="flex items-center justify-center gap-1.5 py-1 text-xs font-semibold text-emerald-400">
                    <Icon name="check" size={14} /> Zgłoszenie przyjęte – oddzwonimy
                  </p>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void send(input);
                }}
                className="border-t border-white/10 bg-header px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
              >
                <div className="flex items-end gap-2">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void send(input);
                      }
                    }}
                    rows={1}
                    maxLength={1200}
                    placeholder="Napisz wiadomość…"
                    aria-label="Twoja wiadomość"
                    className="max-h-32 min-h-12 flex-1 resize-none rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-[16px] leading-snug text-white outline-none placeholder:text-white/40 focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={busy || !input.trim()}
                    aria-label="Wyślij"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-night transition-colors hover:bg-accent-bright disabled:opacity-40"
                  >
                    <Icon name="arrow" size={20} />
                  </button>
                </div>
                <p className="mt-2 text-center text-[0.7rem] leading-tight text-white/55">
                  Rozmawiasz z AI. Podając numer, zgadzasz się na kontakt w sprawie zajęć. Uczniów poniżej 16 lat prosimy, by numer podał rodzic.{" "}
                  <a href={`${BRAND.privacyUrl}#asystent`} className="underline">
                    Prywatność
                  </a>
                </p>
              </form>
            </motion.section>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/** Keeps the request within the API limits: the last 40 messages, starting with the visitor's. */
function trimHistory(list: Msg[]): Msg[] {
  const tail = list.slice(-40);
  const first = tail.findIndex((m) => m.role === "user");
  return first > 0 ? tail.slice(first) : tail;
}

function restore(): { messages: Msg[]; leadId: string; saved: boolean } {
  if (typeof window !== "undefined") {
    try {
      const s = JSON.parse(sessionStorage.getItem(STORE) || "null") as { messages?: Msg[]; leadId?: string; saved?: boolean } | null;
      if (s?.leadId) return { messages: s.messages ?? [], leadId: s.leadId, saved: Boolean(s.saved) };
    } catch {}
  }
  return { messages: [], leadId: newLeadId(), saved: false };
}

function Bubble({ role, children }: { role: Msg["role"]; children: string }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-line px-4 py-2.5 text-[0.95rem] leading-relaxed shadow-sm ${
          mine ? "rounded-2xl rounded-br-md bg-accent text-night" : "rounded-2xl rounded-bl-md bg-surface text-white ring-1 ring-white/10"
        }`}
      >
        {linkify(children, mine)}
      </div>
    </div>
  );
}

/** Turns URLs, e-mails and phone numbers into links; strips markdown bold. */
function linkify(text: string, mine: boolean): ReactNode[] {
  const clean = text.replace(/\*\*(.+?)\*\*/g, "$1");
  const re = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\+?48[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}|\b\d{3}[\s-]\d{3}[\s-]\d{3}\b)/g;
  const cls = mine ? "underline" : "font-semibold text-accent underline";
  return clean.split(re).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const href = part.startsWith("http") ? part.replace(/[.,]$/, "") : part.includes("@") ? `mailto:${part}` : `tel:${part.replace(/[\s-]/g, "")}`;
    return (
      <a key={i} href={href} className={cls}>
        {part}
      </a>
    );
  });
}

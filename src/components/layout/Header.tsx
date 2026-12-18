"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND, PRICES } from "@/config/brand";
import { LEVELS, NAV } from "@/data/site";
import { CtaLink } from "@/components/ui/CtaLink";
import { Icon } from "@/components/ui/Icon";
import { PhoneLink } from "@/components/ui/PhoneLink";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${BRAND.name} – strona główna`}>
      {/* Wordmark as on zdajmatme.com since 2026: "Zdaj" + "Matme.com" in the brand orange. */}
      <span>
        Zdaj<b>Matme.com</b>
      </span>
    </Link>
  );
}

/** Sticky header: logo, menu, phone, one CTA. Mobile: full-screen sheet (Escape, closes on choice, locks scroll – M-08). */
export function Header() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // Desktop „Dla kogo”: closes on a choice, Escape and a click outside.
  useEffect(() => {
    if (!dd) return;
    const out = (e: MouseEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDd(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDd(false);
    document.addEventListener("mousedown", out);
    window.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", out);
      window.removeEventListener("keydown", esc);
    };
  }, [dd]);

  const close = () => setOpen(false);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}`}>
      <div className="shell hdr__in">
        <Logo />
        <nav className="nav" aria-label="Główne">
          <div className="nav__dd" ref={ddRef}>
            <button type="button" className="nav__ddbtn" aria-expanded={dd} aria-controls="nav-levels" onClick={() => setDd((v) => !v)}>
              Dla kogo <Icon name="chev" />
            </button>
            <div id="nav-levels" className="nav__ddlist" hidden={!dd}>
              {LEVELS.filter((l) => l.id !== "other").map((l) => (
                <Link key={l.id} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => setDd(false)}>
                  {l.short}
                  <small>{l.id === "lo" ? `${PRICES.basic} / ${PRICES.extended} zł` : `${l.price} zł`}</small>
                </Link>
              ))}
            </div>
          </div>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr__actions">
          <PhoneLink placement="header" className="hdr__tel">
            <Icon name="phone" />
            <span>{BRAND.phone}</span>
            <b className="sr-only">Zadzwoń: {BRAND.phone}</b>
          </PhoneLink>
          <CtaLink href="#zapis" placement="header" label="umow_rozmowe" className="btn hdr__cta">
            Umów rozmowę
          </CtaLink>
          <button ref={burger} type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <Icon name="menu" />
            <span className="sr-only">Otwórz menu</span>
          </button>
        </div>
      </div>

      <div id="menu" className={`sheet${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="sheet__top">
          <Logo />
          <button type="button" className="burger" onClick={() => { close(); burger.current?.focus(); }} autoFocus={open}>
            <Icon name="close" />
            <span className="sr-only">Zamknij menu</span>
          </button>
        </div>
        <p className="kicker" style={{ marginTop: 12 }}>Dla kogo</p>
        <div className="sheet__list">
          {LEVELS.filter((l) => l.id !== "other").map((l) => (
            <Link key={l.id} href={l.href} onClick={close}>
              {l.short}
              <small>{l.id === "lo" ? `${PRICES.basic} / ${PRICES.extended} zł` : `${l.price} zł`} / 60 min</small>
            </Link>
          ))}
        </div>
        <p className="kicker" style={{ marginTop: 22 }}>ZdajMatme</p>
        <div className="sheet__list">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={close}>
              {n.label}
              <Icon name="arrow" className="sheet__arrow" />
            </Link>
          ))}
        </div>
        <div className="sheet__foot">
          <CtaLink href="#zapis" placement="menu" label="umow_rozmowe" className="btn btn--block" onClick={close}>
            Umów bezpłatną rozmowę
          </CtaLink>
          <PhoneLink placement="menu" className="btn btn--ghost btn--block">
            <Icon name="phone" /> {BRAND.phone}
          </PhoneLink>
        </div>
      </div>
    </header>
  );
}

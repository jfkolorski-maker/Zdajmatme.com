"use client";

import { useEffect, useState } from "react";
import { CtaLink } from "@/components/ui/CtaLink";
import { Icon } from "@/components/ui/Icon";
import { PhoneLink } from "@/components/ui/PhoneLink";

/**
 * Phone-only bottom bar (W-10, M-06): call + main action. Hidden while the lead form or the footer
 * is on screen, so it never covers the submit button.
 */
export function MobileBar() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-hide-bar]"));
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <nav className={`mbar${hidden ? " is-hidden" : ""}`} aria-label="Szybki kontakt" aria-hidden={hidden || undefined} inert={hidden}>
      <PhoneLink placement="mobile_bar" className="btn btn--ghost">
        <Icon name="phone" /> Zadzwoń
      </PhoneLink>
      <CtaLink href="#zapis" placement="mobile_bar" label="umow_rozmowe" className="btn">
        Umów rozmowę 15 min
      </CtaLink>
    </nav>
  );
}

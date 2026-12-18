"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { OPINIONS } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

/** Real message screenshots in a premium rail (W-09): one card per gesture, arrows, drag on desktop via native scroll. */
export function OpinionRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 14), behavior: "smooth" });
  };

  return (
    <div>
      <div className="rail" ref={rail} tabIndex={0} aria-label="Wiadomości od rodziców i uczniów">
        {OPINIONS.map((o) => (
          <figure className="op" key={o.img}>
            <div className="op__img">
              <Image src={o.img} alt={`Zrzut wiadomości (${o.who.toLowerCase()}): ${o.text}`} width={o.w} height={o.h} sizes="(min-width: 760px) 380px, 86vw" />
            </div>
            <figcaption>
              <p>
                <b>{o.who}.</b> {o.text}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="rail-nav">
        <p className="small muted">Zrzuty prawdziwych wiadomości po lekcjach.</p>
        <div className="rail-nav__btns">
          <button type="button" className="round" onClick={() => go(-1)} disabled={edge.start} aria-label="Poprzednia wiadomość">
            <Icon name="arrowLeft" />
          </button>
          <button type="button" className="round" onClick={() => go(1)} disabled={edge.end} aria-label="Następna wiadomość">
            <Icon name="arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}

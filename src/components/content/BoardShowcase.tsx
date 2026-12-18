"use client";

import Image from "next/image";
import { useState } from "react";
import { BOARDS } from "@/data/site";
import { YouTube } from "./YouTube";

/**
 * Signature section (W-14): the REAL whiteboard from ZdajMatme lessons instead of a stock laptop.
 * Tabs switch the level; the still opens the recording on click (facade).
 */
export function BoardShowcase({ first = "lo" }: { first?: (typeof BOARDS)[number]["id"] }) {
  const [active, setActive] = useState<string>(first);
  const b = BOARDS.find((x) => x.id === active) ?? BOARDS[0];
  return (
    <div>
      <div className="board-tabs" role="tablist" aria-label="Poziom">
        {BOARDS.map((x) => (
          <button key={x.id} role="tab" type="button" className="tab" aria-selected={x.id === active} aria-controls="board-panel" onClick={() => setActive(x.id)}>
            {x.tab}
          </button>
        ))}
      </div>
      <div id="board-panel" role="tabpanel" aria-label={`${b.tab}: ${b.topic}`}>
      <figure className="board">
        <YouTube key={b.id} id={b.youtubeId} poster={b.img} title={`${b.tab}: ${b.topic}`} />
        <figcaption>
          <b>Fragment nagrania lekcji ZdajMatme</b>
          <span>
            {b.tab} · {b.topic}
          </span>
        </figcaption>
      </figure>
      </div>
    </div>
  );
}

/** Static still (no video) – used where the recording would repeat. */
export function BoardStill({ id }: { id: (typeof BOARDS)[number]["id"] }) {
  const b = BOARDS.find((x) => x.id === id)!;
  return (
    <figure className="board">
      <div className="board__img">
        <Image src={b.img} alt={`Tablica z lekcji: ${b.topic}`} fill sizes="(min-width: 1000px) 560px, 100vw" />
      </div>
      <figcaption>
        <b>Prawdziwa tablica z lekcji</b>
        <span>{b.topic}</span>
      </figcaption>
    </figure>
  );
}

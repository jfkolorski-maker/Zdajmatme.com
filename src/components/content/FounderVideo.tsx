"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { track } from "@/lib/ads/track";
import { Icon } from "@/components/ui/Icon";

/** Oliwia's own 26-second clip (vertical). Plays only on click, with controls and sound off by default (V-12). */
export function FounderVideo() {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className="vid">
      {on ? (
        <video ref={ref} src="/video/hero.mp4" poster="/video/hero-poster.webp" controls autoPlay playsInline preload="none" />
      ) : (
        <>
          <Image src="/video/hero-poster.webp" alt="Oliwia Siedlec, założycielka ZdajMatme, w nagraniu rozwiązuje zadanie z procentów" fill sizes="(min-width: 900px) 420px, 90vw" />
          <button
            type="button"
            onClick={() => {
              setOn(true);
              track({ name: "video_play", video: "oliwia_26s" });
            }}
          >
            <span className="yt__play" style={{ position: "static", translate: "none" }}>
              <Icon name="play" /> Zobacz 26 sekund z Oliwią
            </span>
          </button>
        </>
      )}
    </div>
  );
}

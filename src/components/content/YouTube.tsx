"use client";

import Image from "next/image";
import { useState } from "react";
import { track } from "@/lib/ads/track";
import { Icon } from "@/components/ui/Icon";

/** Facade: the real thumbnail until a click, then youtube-nocookie (no third-party cookies before the click). */
export function YouTube({ id, poster, title, label = "Odtwórz fragment lekcji" }: { id: string; poster: string; title: string; label?: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <div className="yt">
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      </div>
    );
  return (
    <button
      type="button"
      className="yt"
      onClick={() => {
        setOn(true);
        track({ name: "video_play", video: id });
      }}
      aria-label={`${label}: ${title}`}
    >
      <Image src={poster} alt="" fill sizes="(min-width: 1000px) 700px, 100vw" />
      <span className="yt__play">
        <Icon name="play" />
        {label}
      </span>
    </button>
  );
}

"use client";

import { useEffect } from "react";

/**
 * Fade-up for elements with .rv – content is visible without JS (B-13): the "js" class is added here,
 * so a failed script never hides anything. Only opacity + transform (V-14). Once per element.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const vh = window.innerHeight;
    // elements already on screen stay as they are – no flash on load
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add("in");
    });
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

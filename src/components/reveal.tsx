"use client";

import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Content is visible by default;
 * this only adds the start state once JS has booted, and never under
 * reduced motion.
 */
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    // Anything already on screen stays put; only what's below the fold waits.
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("is-waiting");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}

"use client";

import { useRef, useState } from "react";

type Chapter = { t: number; label: string };

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/** Walkthrough video with chapter links underneath. */
export function Walkthrough({ src, poster, label, chapters }: { src: string; poster: string; label: string; chapters: Chapter[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const all = [{ t: 0, label: "Intro" }, ...chapters];

  return (
    <figure className="walk">
      <video ref={ref} controls playsInline preload="none" poster={poster} aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
      <figcaption className="walk__chapters" role="group" aria-label="Chapters">
        {all.map((ch, k) => (
          <button
            type="button"
            key={ch.t}
            aria-pressed={k === active}
            onClick={() => {
              setActive(k);
              const v = ref.current;
              if (!v) return;
              v.currentTime = ch.t;
              v.play().catch(() => {});
            }}
          >
            <span className="mono">{fmt(ch.t)}</span> {ch.label}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}

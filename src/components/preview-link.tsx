"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * An external link that, on a mouse hover, shows a small screenshot of the
 * site floating next to the cursor. Touch and keyboard users get the plain link.
 */
export function PreviewLink({
  href,
  preview,
  brand,
  name,
  children,
}: {
  href: string;
  preview?: string;
  /** Tile color for the fallback card shown when there is no screenshot. */
  brand?: string;
  name?: string;
  children: ReactNode;
}) {
  const card = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const pos = useRef({ x: 0, y: 0, raf: 0 });
  const host = new URL(href).host.replace(/^www\./, "");

  useEffect(() => () => cancelAnimationFrame(pos.current.raf), []);

  const place = () => {
    pos.current.raf = 0;
    const el = card.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    // Sit to the right of the cursor; flip left near the edge; stay inside the viewport.
    let x = pos.current.x + 24;
    if (x + w > window.innerWidth - 12) x = pos.current.x - w - 24;
    const y = Math.min(Math.max(pos.current.y - h / 2, 12), window.innerHeight - h - 12);
    el.style.translate = `${x}px ${y}px`;
  };

  const track = (e: React.PointerEvent) => {
    pos.current.x = e.clientX;
    pos.current.y = e.clientY;
    if (!pos.current.raf) pos.current.raf = requestAnimationFrame(place);
  };

  return (
    <a
      className="plink"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        track(e);
        setOpen(true);
      }}
      onPointerMove={(e) => open && track(e)}
      onPointerLeave={() => setOpen(false)}
    >
      {children}
      <span className="plink__icon" aria-hidden="true">
        ↗
      </span>
      <span ref={card} className={`plink__card${open ? " is-open" : ""}`} aria-hidden="true">
        {preview ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={preview} alt="" width={240} height={180} loading="lazy" />
        ) : (
          <span className="plink__tile" style={brand ? { ["--tile" as string]: brand } : undefined}>
            <span className="plink__mono">{(name ?? host).charAt(0)}</span>
            <span className="plink__name">{name ?? host}</span>
          </span>
        )}
        <span className="plink__url">{host}</span>
      </span>
    </a>
  );
}

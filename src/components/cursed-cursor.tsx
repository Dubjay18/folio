"use client";

import { useEffect, useRef } from "react";

/**
 * Anime-inspired "cursed energy" cursor: a bright core, an aura ring that
 * trails it, wisps of blue-violet energy that rise off the trail, and an
 * impact flash on click. Mouse and pen with hover only; never under
 * reduced motion, where the native cursor stays.
 */
export function CursedCursor() {
  const core = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !core.current || !aura.current || !layer.current) return;

    const root = document.documentElement;
    const c = core.current;
    const a = aura.current;
    const fx = layer.current;
    root.classList.add("has-cc");

    let x = -100, y = -100, ax = x, ay = y, raf = 0, last = 0, alive = 0, shown = false;
    const MAX = 28;

    const wisp = (px: number, py: number, burst = false) => {
      if (alive >= MAX) return;
      alive++;
      const el = document.createElement("span");
      el.className = burst ? "cc-spark" : "cc-wisp";
      const size = burst ? 3 + Math.random() * 3 : 6 + Math.random() * 8;
      el.style.width = el.style.height = `${size}px`;
      el.style.left = `${px}px`;
      el.style.top = `${py}px`;
      fx.appendChild(el);
      const ang = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const dist = burst ? 30 + Math.random() * 40 : 14 + Math.random() * 26;
      const anim = el.animate(
        [
          { transform: "translate(-50%, -50%) scale(1)", opacity: burst ? 1 : 0.85 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0.2)`, opacity: 0 },
        ],
        { duration: burst ? 450 + Math.random() * 200 : 650 + Math.random() * 450, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
      );
      anim.onfinish = () => {
        el.remove();
        alive--;
      };
    };

    const loop = () => {
      ax += (x - ax) * 0.2;
      ay += (y - ay) * 0.2;
      c.style.translate = `${x}px ${y}px`;
      a.style.translate = `${ax}px ${ay}px`;
      raf = Math.abs(x - ax) + Math.abs(y - ay) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        ax = x;
        ay = y;
        shown = true;
        root.classList.add("cc-on");
      }
      const now = performance.now();
      if (now - last > 28) {
        last = now;
        wisp(x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10);
      }
      const t = e.target as Element | null;
      root.classList.toggle("cc-hover", !!t?.closest("a, button, [role=button], summary, label"));
      root.classList.toggle("cc-text", !!t?.closest("input, textarea, select, [contenteditable=true]"));
      kick();
    };
    const onDown = () => {
      root.classList.add("cc-down");
      for (let i = 0; i < 10; i++) wisp(x, y, true);
    };
    const onUp = () => root.classList.remove("cc-down");
    const onLeave = () => {
      shown = false;
      root.classList.remove("cc-on");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cc", "cc-on", "cc-hover", "cc-text", "cc-down");
    };
  }, []);

  return (
    <div className="cc" aria-hidden="true">
      <div ref={layer} className="cc-fx" />
      <div ref={aura} className="cc-aura">
        <span className="cc-ring" />
        <span className="cc-seal" />
      </div>
      <div ref={core} className="cc-core" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

// Model coordinates, radius and material. Positive z points toward the viewer.
const nodes = [
  [-55, -24, -12, 7, 0], [-23, -4, 5, 10, 0],
  [9, -34, 15, 12, 1], [-61, 25, 11, 10, 2],
  [12, 15, -12, 8, 0], [56, 3, 6, 9, 0], [39, 33, 16, 6, 0],
];
const edges = [[0,1], [1,2], [1,3], [1,4], [4,5], [4,6], [5,6]];
const materials = [
  ["#b7bbc6", "#44454d", "#101014", "#777980"],
  ["#faffac", "#b6e619", "#456503", "#d2f53c"],
  ["#f5eaff", "#bbaaff", "#634597", "#d3caff"],
];

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0, tilt = 0, phase = 0;
    let visible = false, frame = 0, last = 0;
    let drag: { x: number; angle: number } | null = null;

    function draw() {
      const yaw = angle + tilt + Math.sin(phase) * 0.48;
      const points = nodes.map(([x, y, z, radius, material]) => {
        const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
        const scale = 320 / (320 - depth);
        return {
          x: 85 + (x * Math.cos(yaw) + z * Math.sin(yaw)) * scale,
          y: 60 + y * scale, depth, r: radius * scale, material,
        };
      });
      const c = ctx!;
      c.clearRect(0, 0, 170, 120);
      c.strokeStyle = "#939399";
      for (const [a,b] of edges) {
        c.beginPath();
        c.moveTo(points[a].x, points[a].y);
        c.lineTo(points[b].x, points[b].y);
        c.stroke();
      }
      for (const {x,y,r,material} of points.sort((a,b) => a.depth - b.depth)) {
        const fill = c.createRadialGradient(x-r*.32, y-r*.42, 0, x, y, r);
        const colors = materials[material];
        [0, .33, .8, 1].forEach((stop,i) => fill.addColorStop(stop, colors[i]));
        c.fillStyle = fill;
        c.beginPath();
        c.arc(x,y,r,0,Math.PI*2);
        c.fill();
        c.fillStyle = "#ffffffdc";
        c.beginPath();
        c.ellipse(x-r*.3,y-r*.55,r*.27,r*.11,-.4,0,Math.PI*2);
        c.fill();
      }
    }

    function tick(now: number) {
      if (last) phase += Math.min(now - last, 60) * .0006;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      draw();
      if (visible && !motion.matches && !drag) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    canvas.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, angle: angle + tilt };
      angle += tilt;
      tilt = 0;
      sync();
    };
    canvas.onpointermove = e => {
      if (!e.isPrimary) return;
      if (drag) angle = drag.angle + (e.clientX - drag.x) * .022;
      else if (!motion.matches && e.pointerType === "mouse") tilt = .22 * Math.sin(Math.PI * e.offsetX / canvas.clientWidth);
      draw();
    };
    canvas.onpointerleave = () => { tilt = 0; draw(); };
    canvas.onlostpointercapture = () => { drag = null; sync(); };
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      canvas.onpointerdown = canvas.onpointermove = canvas.onpointerleave = canvas.onlostpointercapture = null;
    };
  }, []);

  return <canvas ref={ref} width={340} height={240} aria-hidden="true" className="network" />;
}

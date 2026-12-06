/** Decorative SVG glyphs drifting around the intro. Purely visual. */
const glyphs = [
  // braces
  { cls: "f1", tone: "a", d: <path d="M14 4c-4 0-5 2-5 6v3c0 2-1 3-3 3 2 0 3 1 3 3v3c0 4 1 6 5 6M26 4c4 0 5 2 5 6v3c0 2 1 3 3 3-2 0-3 1-3 3v3c0 4-1 6-5 6" /> },
  // chevrons </>
  { cls: "f2", tone: "b", d: <path d="M12 10 4 20l8 10M28 10l8 10-8 10M23 6l-6 28" /> },
  // hexagon (a node)
  { cls: "f3", tone: "b", d: <path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" /> },
  // terminal caret
  { cls: "f4", tone: "a", d: <path d="m6 12 9 8-9 8M19 30h15" /> },
  // sparkle (AI)
  { cls: "f5", tone: "a", d: <path d="M20 4c1.5 8 4 10.5 12 12-8 1.5-10.5 4-12 12-1.5-8-4-10.5-12-12 8-1.5 10.5-4 12-12z" /> },
  // graph: three nodes
  { cls: "f6", tone: "b", d: <><circle cx="9" cy="28" r="4" /><circle cx="31" cy="28" r="4" /><circle cx="20" cy="9" r="4" /><path d="M12 25 18 12M28 25 22 12M13 28h14" /></> },
  // plus
  { cls: "f7", tone: "b", d: <path d="M20 8v24M8 20h24" /> },
  // circle
  { cls: "f8", tone: "a", d: <circle cx="20" cy="20" r="12" /> },
];

export function Floaters() {
  return (
    <div className="floaters" aria-hidden="true">
      {glyphs.map((g) => (
        <svg key={g.cls} className={`floater ${g.cls} tone-${g.tone}`} viewBox="0 0 40 40" fill="none">
          {g.d}
        </svg>
      ))}
    </div>
  );
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const OG_SIZE = { width: 1200, height: 630 };

const font = (f: string) => readFile(path.join(process.cwd(), "src/app/fonts", f));

async function fonts() {
  const [semibold, regular, mono] = await Promise.all([
    font("MonaSans-SemiBold.ttf"),
    font("MonaSans-Regular.ttf"),
    font("MonaspaceNeon-Regular.ttf"),
  ]);
  return [
    { name: "Mona Sans", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Mona Sans", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Monaspace", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** Reads an image from public/ as a data URI, for use inside an OG image. */
export async function publicImage(src: string) {
  const buf = await readFile(path.join(process.cwd(), "public", src));
  const type = src.endsWith(".svg") ? "image/svg+xml" : src.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${buf.toString("base64")}`;
}

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#151419" />
      <rect x="0.5" y="0.5" width="63" height="63" rx="15.5" fill="none" stroke="#a99bff" strokeOpacity=".35" />
      <path d="M40 15v21a11 11 0 0 1-22 0" fill="none" stroke="#ecebe8" strokeWidth="7.5" strokeLinecap="round" />
      <rect x="14" y="13" width="13" height="6.5" rx="1.5" fill="#d2f53c" />
      <path d="M49 11.5c.6 3.2 1.6 4.2 4.8 4.8-3.2.6-4.2 1.6-4.8 4.8-.6-3.2-1.6-4.2-4.8-4.8 3.2-.6 4.2-1.6 4.8-4.8z" fill="#a99bff" />
    </svg>
  );
}

type Card = {
  eyebrow: string;
  title: string;
  body?: string;
  tags?: string[];
  /** data URI of a project logo shown next to the title */
  icon?: string;
};

/** The shared OG card: dark, two accent glows, the mark, and big type. */
export async function ogCard({ eyebrow, title, body, tags = [], icon }: Card) {
  const host = new URL(SITE.url).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#111110",
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(169,155,255,0.24), transparent 55%), radial-gradient(circle at 100% 100%, rgba(210,245,60,0.13), transparent 50%)",
          color: "#ecebe8",
          fontFamily: "Mona Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={56} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 26, fontWeight: 600 }}>{SITE.fullName}</span>
            <span style={{ fontSize: 20, color: "#a8a6a0" }}>Software &amp; applied AI engineer</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontFamily: "Monaspace", fontSize: 22, color: "#d2f53c", letterSpacing: 1 }}>{eyebrow}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            {icon && <img src={icon} width={76} height={76} style={{ borderRadius: 18 }} />}
            <span style={{ fontSize: title.length > 28 ? 64 : 84, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.02 }}>{title}</span>
          </div>
          {body && (
            <span style={{ fontSize: 28, lineHeight: 1.4, color: "#a8a6a0", maxWidth: 980 }}>
              {body.length > 150 ? `${body.slice(0, 147).trimEnd()}…` : body}
            </span>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {tags.map((t, i) => (
              <span
                key={t}
                style={{
                  fontFamily: "Monaspace",
                  fontSize: 20,
                  padding: "6px 14px",
                  borderRadius: 10,
                  color: i % 2 ? "#a99bff" : "#d2f53c",
                  background: i % 2 ? "rgba(169,155,255,0.14)" : "rgba(210,245,60,0.12)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <span style={{ fontFamily: "Monaspace", fontSize: 22, color: "#7f7d77" }}>{host}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

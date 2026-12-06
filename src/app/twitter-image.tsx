import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Yanfunmi Jeje (Jay), software and applied AI engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Hi, I'm Jay",
    title: "I build web apps, mobile apps and AI agents.",
    body: "End to end, in Go and TypeScript: the interface, the service behind it, and the evals that prove the agent works.",
    tags: ["Go", "TypeScript", "AI agents", "React Native"],
  });
}

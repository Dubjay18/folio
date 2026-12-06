import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Writing by Jay";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Writing",
    title: "Notes from building in public",
    body: "Agent harnesses, LLM gateways, RAG from scratch and build logs.",
    tags: ["Agents", "LLM infra", "Go"],
  });
}

import { CASE_STUDIES, projectBySlug } from "@/data/projects";
import { OG_SIZE, ogCard, publicImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Case study";

export function generateStaticParams() {
  return CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const p = projectBySlug(params.slug);
  if (!p) return ogCard({ eyebrow: "Case study", title: "Selected work" });
  return ogCard({
    eyebrow: `Case study · ${p.year}`,
    title: p.name,
    body: p.blurb,
    tags: p.tags,
    icon: await publicImage(p.logo),
  });
}

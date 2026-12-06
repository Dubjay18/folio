import { Shell } from "@/components/chrome";
import { getBlogPosts } from "@/data/blog";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Writing",
  description: "Notes on agents, LLM infrastructure, Go and shipping software end to end.",
  alternates: { canonical: "/blog" },
};

// Re-fetch the Medium feed at most once an hour.
export const revalidate = 3600;

const fmt = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <Shell>
      <section className="col case-head" aria-labelledby="blog-title">
        <a className="back" href="/">
          ← Home
        </a>
        <h1 id="blog-title">Writing</h1>
        <p className="lede">Agent harnesses, LLM gateways, RAG from scratch and build logs.</p>
      </section>

      <section className="col block" aria-label="All posts">
        {posts.length === 0 ? (
          <p className="muted">
            The feed is quiet right now.{" "}
            <a className="link" href={SITE.medium}>
              Read on Medium
            </a>
            .
          </p>
        ) : (
          <ul className="rows">
            {posts.map((p) => (
              <li key={p.link}>
                <a className="row" href={p.link} target="_blank" rel="noopener noreferrer">
                  <span className="row__main">
                    <span className="row__title">{p.title}</span>
                    <span className="row__sub">{p.summary}</span>
                  </span>
                  <span className="row__meta">{fmt(p.publishedAt)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Shell>
  );
}

import { Arrow, Shell } from "@/components/chrome";
import { Walkthrough } from "@/components/walkthrough";
import { CASE_STUDIES, projectBySlug, videoFor } from "@/data/projects";
import { SITE } from "@/data/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = projectBySlug(params.slug);
  if (!p) return {};
  const title = `${p.name}: case study`;
  return {
    title,
    description: p.blurb,
    keywords: [p.name, ...p.tags, ...p.stack.split(" · ")],
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.blurb, url: `/work/${p.slug}`, type: "article", videos: [{ url: `${SITE.url}${videoFor(p.slug).walkthrough}` }] },
    twitter: { card: "summary_large_image", title, description: p.blurb },
  };
}

/** Renders `code` spans written with backticks in the data. */
const withCode = (text: string) =>
  text.split("`").map((part, k) => (k % 2 ? <code key={k}>{part}</code> : part));

export default function CaseStudyPage({ params }: Params) {
  const p = projectBySlug(params.slug);
  if (!p || !p.caseStudy) notFound();
  const c = p.caseStudy;
  const v = videoFor(p.slug);
  const i = CASE_STUDIES.findIndex((x) => x.slug === p.slug);
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.name,
            headline: `${p.name}: case study`,
            description: p.blurb,
            url: `${SITE.url}/work/${p.slug}`,
            dateCreated: p.year,
            keywords: p.stack,
            author: { "@type": "Person", name: SITE.fullName, url: SITE.url },
            ...(c.links[0] ? { sameAs: c.links.map((l) => l.href) } : {}),
          }),
        }}
      />
      <article>
        <header className="col case-head">
          <a className="back" href="/#work">
            ← All work
          </a>
          <h1>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.logo} alt="" width={28} height={28} />
            {p.name}
          </h1>
          <p className="lede">{c.lede}</p>
          <dl className="facts">
            <div>
              <dt>Role</dt>
              <dd>{c.role}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>
                {c.timeline} · {p.status}
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{c.stackLong}</dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd>
                {c.links.length ? (
                  c.links.map((l, k) => (
                    <span key={l.href}>
                      {k > 0 && ", "}
                      <a className="link" href={l.href}>
                        {l.label}
                      </a>
                    </span>
                  ))
                ) : (
                  <span className="muted">Private repository</span>
                )}
              </dd>
            </div>
          </dl>
        </header>

        <div className="wide" data-reveal>
          <Walkthrough src={v.walkthrough} poster={v.poster} label={c.walkthrough.label} chapters={c.walkthrough.chapters} />
        </div>

        <div className="col prose case-body" data-reveal>
          {c.story.map((s) => (
            <section key={s.eyebrow}>
              <h2>
                <span className="faint">{s.eyebrow}.</span> {s.title}
              </h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>

        {c.gallery && (
          <div data-reveal className={`wide shots ${c.gallery.some((g) => g.tall) ? "shots--tall" : ""}`}>
            {c.gallery.map((g) => (
              <figure key={g.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <section className="col prose case-body" aria-labelledby="hl-title" data-reveal>
          <h2 id="hl-title">
            <span className="faint">{c.highlight.eyebrow}.</span> {c.highlight.title} {c.highlight.serif}
          </h2>
          <p>{withCode(c.highlight.body)}</p>
          <dl className="numbers">
            {c.highlight.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <figure className="trace">
            <figcaption>{c.highlight.traceCaption}</figcaption>
            <ol>
              {c.highlight.trace.map((r, k) => (
                <li key={r.step + k}>
                  <span className="trace__n">{String(k + 1).padStart(2, "0")}</span>
                  <span>
                    <b>{r.step}</b> {r.detail}
                  </span>
                  <span className="trace__r">{r.result ?? ""}</span>
                </li>
              ))}
            </ol>
          </figure>
        </section>

        <nav className="col next" aria-label="Next case study">
          <a href={`/work/${next.slug}`}>
            <span className="faint">Next</span> {next.name} <Arrow />
          </a>
        </nav>
      </article>
    </Shell>
  );
}

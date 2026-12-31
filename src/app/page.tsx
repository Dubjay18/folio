import Network from "@/components/network";
import { Arrow, Shell } from "@/components/chrome";
import { Floaters } from "@/components/floaters";
import { PreviewLink } from "@/components/preview-link";
import { getBlogPosts } from "@/data/blog";
import { PROJECTS } from "@/data/projects";
import { INDEX_ROWS, SITE, SOCIALS, TIMELINE } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.fullName,
      alternateName: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/icon-512.png`,
      jobTitle: "Software & Applied AI Engineer",
      worksFor: { "@type": "Organization", name: TIMELINE[0].co, url: TIMELINE[0].url },
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      knowsAbout: ["Go", "TypeScript", "AI agents", "LLM evaluation", "Next.js", "React Native", "PostgreSQL"],
      sameAs: SOCIALS.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: `${SITE.fullName} (${SITE.name})`,
      publisher: { "@id": `${SITE.url}/#person` },
    },
  ],
};

// Re-fetch the Medium feed at most once an hour.
export const revalidate = 3600;

const postDate = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
};

export default async function Page() {
  const posts = (await getBlogPosts()).slice(0, 4);
  const [current] = TIMELINE;

  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Floaters />
      <section className="col intro" aria-labelledby="intro-title">
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          Open to roles and contracts
        </p>
        <h1 id="intro-title">
          {SITE.fullName} <span className="faint">({SITE.name})</span>
        </h1>
        <p className="role">
          Software &amp; <span className="hl">applied AI</span> engineer in Lagos, Nigeria.
        </p>
        <p>
          I build web apps, mobile apps and AI agents end to end: the interface, the Go or TypeScript service behind it,
          and the evals that tell you the agent actually works. Four years of shipping production systems in fintech and AI
          tooling, from double-entry ledgers to multi-agent dashboards.
        </p>
        <p>
          Right now I&apos;m a {current.role.split(":")[0].toLowerCase()} at {current.co}, working on banking and BaaS
          platforms. I&apos;m open to applied AI, forward-deployed and product engineering roles, and to contract work.
        </p>
        <p className="intro__links">
          <a href={`mailto:${SITE.email}`}>Email</a>
          <a href={SITE.resume}>Résumé</a>
          {SOCIALS.slice(0, 3).map((s) => (
            <a key={s.label} href={s.href}>
              {s.label}
            </a>
          ))}
        </p>
      </section>

      <Network />

      <section id="work" className="col block" data-reveal aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <ul className="rows">
          {PROJECTS.map((p) => {
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="row__logo" src={p.logo} alt="" width={20} height={20} />
                <span className="row__main">
                  <span className="row__title">
                    {p.name}
                    {p.caseStudy && <Arrow />}
                    {!p.caseStudy && p.url && (
                      <span className="ext" aria-label="(opens the live site)">
                        ↗
                      </span>
                    )}
                    <span className="tags">
                      {p.tags.map((t) => (
                        <span key={t} className={`tag ${/agent/i.test(t) ? "tag--a" : "tag--b"}`}>
                          {t}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="row__sub">{p.blurb}</span>
                </span>
                <span className="row__meta">{p.caseStudy || p.url ? p.year : p.status}</span>
              </>
            );
            return (
              <li key={p.slug}>
                {p.caseStudy ? (
                  <a className="row" href={`/work/${p.slug}`}>
                    {body}
                  </a>
                ) : p.url ? (
                  <a className="row" href={p.url} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <div className="row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="col block" aria-labelledby="more-title" data-reveal>
        <h2 id="more-title">Open source &amp; experiments</h2>
        <ul className="rows rows--compact">
          {INDEX_ROWS.map((r) => {
            const body = (
              <>
                <span className="row__main">
                  <span className="row__title">
                    {r.name}
                    {r.href && (
                      <span className="ext" aria-label="(opens on GitHub)">
                        ↗
                      </span>
                    )}
                  </span>
                  <span className="row__sub">
                    {r.type}. {r.stack}.
                  </span>
                </span>
                <span className="row__meta">{r.year}</span>
              </>
            );
            return (
              <li key={r.name}>
                {r.href ? (
                  <a className="row" href={r.href} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <div className="row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="col block" aria-labelledby="exp-title" data-reveal>
        <h2 id="exp-title">Experience</h2>
        <ul className="rows rows--compact">
          {TIMELINE.map((t) => {
            const [title, detail] = t.role.split(": ");
            return (
              <li className="row" key={t.co}>
                <span className="row__main">
                  <span className="row__title">
                    {title} <span className="faint">at</span>{" "}
                    {t.url ? (
                      <PreviewLink href={t.url} preview={t.preview} brand={t.brand} name={t.co}>
                        {t.co}
                      </PreviewLink>
                    ) : (
                      t.co
                    )}
                    {t.client && (
                      <>
                        {" "}
                        <span className="faint">for</span>{" "}
                        <PreviewLink href={t.client.url} preview={t.client.preview}>
                          {t.client.name}
                        </PreviewLink>
                      </>
                    )}
                  </span>
                  {detail && <span className="row__sub">{detail.charAt(0).toUpperCase() + detail.slice(1)}.</span>}
                </span>
                <span className="row__meta">{t.date.replace(" to Present", " – now").replace(" to ", " – ")}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="writing" className="col block" data-reveal aria-labelledby="wr-title">
        <h2 id="wr-title">Writing</h2>
        {posts.length > 0 ? (
          <ul className="rows rows--compact">
            {posts.map((p) => (
              <li key={p.link}>
                <a className="row" href={p.link} target="_blank" rel="noopener noreferrer">
                  <span className="row__main">
                    <span className="row__title">{p.title}</span>
                  </span>
                  <span className="row__meta">{postDate(p.publishedAt)}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">
            Notes on agent harnesses, LLM gateways, RAG from scratch and build logs, on{" "}
            <a className="link" href={SITE.medium}>
              Medium
            </a>
            .
          </p>
        )}
        <p className="more">
          <a className="link" href="/blog">
            All writing <Arrow />
          </a>
        </p>
      </section>

      <section id="contact" className="col block" data-reveal aria-labelledby="ct-title">
        <h2 id="ct-title">Contact</h2>
        <p className="muted">
          Email is best:{" "}
          <a className="link" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          . I reply within a day. If it&apos;s easier to talk,{" "}
          <a className="link" href={SITE.cal}>
            book a 20-minute call
          </a>
          .
        </p>
      </section>
    </Shell>
  );
}

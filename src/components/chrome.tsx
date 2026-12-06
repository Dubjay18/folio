import { SITE, SOCIALS } from "@/data/site";
import type { ReactNode } from "react";
import { CursedCursor } from "./cursed-cursor";
import { Logo } from "./logo";
import { Reveal } from "./reveal";

export function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      →
    </span>
  );
}

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: SITE.resume, label: "Résumé" },
];

/** Page frame: a one-line header, the page, and a one-line footer. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="col header">
        <a className="header__name" href="/" aria-label={`${SITE.name}, home`}>
          <Logo size={26} />
          {SITE.name}
        </a>
        <nav aria-label="Primary">
          <ul className="header__nav">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="col footer">
        <span>
          © {new Date().getFullYear()} {SITE.fullName}
        </span>
        <ul className="footer__links">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ul>
      </footer>
      <Reveal />
      <CursedCursor />
    </>
  );
}

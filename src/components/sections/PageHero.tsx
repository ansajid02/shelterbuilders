"use client";

import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { Heading, fade, useSection, Photo } from "@/components/ui/core";
import { u } from "@/lib/images";

export type Crumb = { label: string; href?: string };

export function PageHero({
  crumbs,
  title,
  text,
  chips,
  img,
  note,
  pos = "50% 55%",
}: {
  crumbs: Crumb[];
  title: string;
  text: string;
  chips?: string[];
  img?: string;
  note?: { k: string; p: string };
  pos?: string;
}) {
  const { ref, on } = useSection<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`os os-sec osph${img ? " has-media" : ""}${on ? " is-on" : ""}`}>
      <div className="os-wrap osph-top">
        <nav className="osph-crumbs" aria-label="Breadcrumb" style={fade(on, 0, 10)}>
          <span>
            <Link href="/">Home</Link>
            <i aria-hidden>/</i>
          </span>
          {crumbs.map((c, i) => (
            <Fragment key={i}>
              {c.href ? (
                <span>
                  <Link href={c.href}>{c.label}</Link>
                  <i aria-hidden>/</i>
                </span>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <div className="osph-grid">
          <div className="osph-l">
            <Heading as="h1" on={on} text={title} size="clamp(44px,6vw,108px)" lh={0.96} delay={120} />
          </div>
          <div className="osph-r">
            <p style={fade(on, 300)}>{text}</p>
            {chips && (
              <ul className="osph-chips" style={fade(on, 400)}>
                {chips.map((c) => (
                  <li key={c}>
                    <i aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      {img && (
        <div className="osph-media">
          <div className="osph-frame">
            <Photo src={u(img, 2200)} style={{ objectPosition: pos } as CSSProperties} eager />
            {note && (
              <div className="osph-note" style={fade(on, 700)}>
                <span>{note.k}</span>
                <p>{note.p}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

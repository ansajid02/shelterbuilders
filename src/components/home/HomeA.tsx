"use client";

import Link from "next/link";
import { type CSSProperties } from "react";
import { Arrow, Btn, Eyebrow, Heading, fade, useSection, Photo } from "@/components/ui/core";
import { areas, byArea, getProject } from "@/lib/data";
import { IMG, u } from "@/lib/images";

/* ------------------------------------------------------------------ */
/*  Collage — floating project photos with clip-path reveals           */
/* ------------------------------------------------------------------ */

const PIECES = [
  { slug: "shelter-riverside", x: "3%", y: "6%", w: "19vw", d: 1.25, dl: 180, ar: "4/5", r: "999px 999px 22px 22px", from: "inset(100% 0 0 0 round 999px 999px 22px 22px)" },
  { slug: "shelter-plaza", x: "10%", y: "60%", w: "14.5vw", d: 0.55, dl: 300, ar: "1/1", r: "50%", from: "inset(50% 50% 50% 50% round 50%)" },
  { slug: "shelter-avenue", x: "62.5%", y: "1%", w: "12.5vw", d: 0.85, dl: 420, ar: "3/4", r: "20px", from: "inset(0 100% 0 0 round 20px)" },
  { slug: "shelter-one", x: "77.5%", y: "19%", w: "19.5vw", d: 1.45, dl: 540, ar: "4/5", r: "26px", from: "inset(0 0 100% 0 round 26px)" },
  { slug: "shelter-park", x: "65%", y: "69%", w: "17.5vw", d: 0.7, dl: 660, ar: "16/10", r: "999px", from: "inset(0 50% 0 50% round 999px)" },
  { slug: "shelter-empire", x: "28%", y: "76%", w: "12vw", d: 1.05, dl: 780, ar: "3/4", r: "20px", from: "inset(0 0 0 100% round 20px)" },
];

const USP = [
  { b: "27+ years", i: "Building in Navi Mumbai since 1999", d: "M3 21h18 M5 21V9l7-5 7 5v12 M9 21v-6h6v6" },
  { b: "1,200+ units built", i: "Across 16+ delivered projects", d: "M4 21V5h7v16 M11 21V9h9v12 M7 9h1 M7 13h1 M7 17h1 M14 13h3 M14 17h3" },
  { b: "100% on-time", i: "Zero delayed handovers", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2" },
  { b: "MahaRERA registered", i: "Transparent dealings, always", d: "M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5" },
];

export function Collage() {
  const { ref, on } = useSection<HTMLElement>();
  return (
    <section ref={ref} className={`os os-sec osco${on ? " is-on" : ""}`} id="about">
      <div className="osco-stage">
        {PIECES.map((pc, i) => {
          const p = getProject(pc.slug)!;
          const to = pc.from.replace(/inset\([^r]*round/, "inset(0 0 0 0 round");
          return (
            <Link
              key={pc.slug}
              href={`/projects/${p.slug}`}
              className={`osco-p osco-p${i}`}
              aria-label={`${p.name}, ${p.area}`}
              style={{ ["--x" as string]: pc.x, ["--y" as string]: pc.y, ["--w" as string]: pc.w, ["--d" as string]: pc.d, ["--dl" as string]: `${pc.dl}ms` } as CSSProperties}
            >
              <span className="osco-ph" style={{ aspectRatio: pc.ar, borderRadius: pc.r, clipPath: on ? to : pc.from }}>
                <Photo src={u(p.images[0], 640)} alt="" />
              </span>
              <span className="osco-tag">
                <b>{p.name}</b>
                <i>{p.area}</i>
                <em aria-hidden>
                  <Arrow s={12} w={2.4} />
                </em>
              </span>
            </Link>
          );
        })}
        <div className="osco-copy">
          <Eyebrow on={on}>Est. 1999 · Navi Mumbai</Eyebrow>
          <Heading on={on} text="Building *exquisite* homes across Navi Mumbai." size="clamp(44px,6vw,104px)" lh={0.98} delay={80} />
          <p style={fade(on, 360)}>One of the leading real estate developers in Navi Mumbai, Shelter Group has been crafting quality homes and vibrant communities since 1999. Over two decades of zero delayed handovers speaks for itself.</p>
          <div className="osco-btns" style={fade(on, 460)}>
            <Btn href="/projects" label="View our portfolio" kind="solid" />
            <Btn href="/about" label="Our story" kind="ghost" />
          </div>
        </div>
      </div>
      <div className="os-wrap">
        <ul className="osco-usp">
          {USP.map((x, i) => (
            <li key={x.b} style={{ ["--dl" as string]: `${500 + i * 140}ms` } as CSSProperties}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path pathLength={1} d={x.d} />
              </svg>
              <span>
                <b>{x.b}</b>
                <i>{x.i}</i>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Bento — the Navi Mumbai nodes we build in                          */
/* ------------------------------------------------------------------ */

const BENTO_FROM = ["inset(0 0 100% 0 round 28px)", "inset(0 100% 0 0 round 28px)", "inset(100% 0 0 0 round 28px)", "inset(0 0 0 100% round 28px)", "inset(50% 50% 50% 50% round 28px)"];

export function Bento() {
  const { ref, on } = useSection<HTMLElement>();
  const tile = (i: number): CSSProperties => ({ clipPath: on ? "inset(0 0 0 0 round 28px)" : BENTO_FROM[i], transitionDelay: `${120 + i * 130}ms` });
  return (
    <section ref={ref} className={`os os-sec osn${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <header className="osn-head">
          <div className="osn-hl">
            <Eyebrow on={on}>Our presence</Eyebrow>
            <Heading on={on} text="Homes in every *node* that matters." />
          </div>
          <div className="osn-hr">
            <p style={fade(on, 220)}>Projects spanning Taloja, Kharghar, Nerul, Seawoods, Ulwe and Ghansoli — covering the most sought-after nodes in Navi Mumbai since 1999.</p>
            <div style={fade(on, 320)}>
              <Btn href="/projects" label="All projects" kind="ghost" />
            </div>
          </div>
        </header>
        <div className="osn-grid">
          {areas.map((a, i) => (
            <Link key={a.slug} href={`/projects?area=${a.slug}`} className={`osn-tile osn-t${i}`} style={tile(i)}>
              <Photo src={u(a.img, i === 0 ? 1400 : 900)} alt="" />
              <span className="osn-n ff-m">0{i + 1}</span>
              <span className="osn-chip" aria-hidden>
                <Arrow s={16} />
              </span>
              <span className="osn-cap">
                <strong>{a.name}</strong>
                <span className="osn-line">{a.line}</span>
                <span className="osn-open">Open · {byArea(a).length} projects</span>
              </span>
            </Link>
          ))}
          <Link href="/projects/shelter-one" className="osn-tile osn-promo" style={tile(4)}>
            <span className="osn-pk">New launch</span>
            <strong className="osn-pt">Shelter One</strong>
            <span className="osn-pp">Premium 1 & 2 BHK in Taloja Phase 2, with 50% open space. Now accepting bookings.</span>
            <span className="osn-pl">
              Explore the project
              <span className="osn-chip is-in" aria-hidden>
                <Arrow s={16} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Zoom — 3×3 grid that scales until the middle photo fills the view  */
/* ------------------------------------------------------------------ */

const GRID = [IMG.pool, IMG.park, IMG.gazebo, IMG.riverside, IMG.day, IMG.empire, IMG.plaza, IMG.podium, IMG.residency];

export function Zoom() {
  const { ref, on } = useSection<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`os os-sec os-dark osq${on ? " is-on" : ""}`} style={{ ["--len" as string]: "320vh" } as CSSProperties}>
      <div className="osq-stage">
        <div className="osq-grid">
          {GRID.map((g, i) =>
            i === 4 ? (
              <div className="osq-c osq-mid" key={i}>
                <Photo src={u(g, 2400)} alt="Shelter One by day — Wing A and Wing B, Taloja Phase 2" style={{ objectPosition: "40% 50%" }} />
              </div>
            ) : (
              <div className="osq-c" key={i} style={{ ["--k" as string]: (i % 3) - 1, ["--j" as string]: Math.floor(i / 3) - 1 } as CSSProperties}>
                <Photo src={u(g, 700)} alt="" />
              </div>
            )
          )}
        </div>
        <div className="osq-shade" aria-hidden />
        <div className="os-wrap osq-copy">
          <div className="osq-l">
            <Eyebrow on={on}>Our promise</Eyebrow>
            <Heading on={on} text="No compromise on materials. No delays. No *excuses.*" size="clamp(40px,4.6vw,80px)" />
          </div>
          <div className="osq-r">
            <p style={fade(on, 300)}>Every home we build is a commitment — to quality construction, transparent dealings, and timely handover.</p>
            <ul>
              {["Quality construction", "Transparent dealings", "Timely handover, every time"].map((t, i) => (
                <li key={t} style={fade(on, 420 + i * 90)}>
                  <i aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Deck — featured project cards fan out from a stack while pinned    */
/* ------------------------------------------------------------------ */

const DECK = [
  { slug: "shelter-one", dx: "156%", r: "-10.5deg" },
  { slug: "shelter-riverside", dx: "52%", r: "-3.5deg" },
  { slug: "shelter-park", dx: "-52%", r: "3.5deg" },
  { slug: "shelter-empire", dx: "-156%", r: "10.5deg" },
];

function DeckCard({ slug, i, dx, r }: { slug: string; i: number; dx: string; r: string }) {
  const p = getProject(slug)!;
  return (
    <li className="osg-card" style={{ ["--i" as string]: i, ["--dx" as string]: dx, ["--r" as string]: r, zIndex: 4 - i } as CSSProperties}>
      <div className="osg-panel" style={{ background: "color-mix(in srgb, var(--os-brass) 18%, var(--os-cloud))" }}>
        <Photo src={u(p.images[0], 900)} alt={p.name} />
        <span className="osg-tag">{p.tag || p.status}</span>
      </div>
      <div className="osg-body">
        <span className="osg-cat">{p.address.replace(", Navi Mumbai", "")}</span>
        <h3>
          <Link href={`/projects/${p.slug}`}>{p.name}</Link>
        </h3>
        <p>{p.structure}</p>
        <div className="osg-foot">
          <div className="sg-cfg" aria-label="Configurations">
            {p.configs.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <Link className="osg-go" href={`/projects/${p.slug}`} aria-label={`View ${p.name}`}>
            <Arrow s={15} />
          </Link>
        </div>
      </div>
    </li>
  );
}

export function Deck() {
  const { ref, on } = useSection<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`os os-sec osg${on ? " is-on" : ""}`} style={{ ["--len" as string]: "260vh", ["--n" as string]: 4 } as CSSProperties}>
      <div className="osg-stage">
        <div className="os-wrap osg-in">
          <header className="osg-head">
            <div className="osg-hl">
              <Eyebrow on={on}>Our projects</Eyebrow>
              <Heading on={on} text="Current, completed and *loved.*" />
            </div>
            <div className="osg-hr">
              <p style={fade(on, 240)}>A new launch in Taloja Phase 2, ready-to-move homes by the Taloja River, and landmark towers in Kharghar.</p>
            </div>
          </header>
          <ul className="osg-row">
            {DECK.map((d, i) => (
              <DeckCard key={d.slug} {...d} i={i} />
            ))}
          </ul>
          <div className="osg-more" style={fade(on, 500)}>
            <Btn href="/projects" label="View all 16+ delivered projects" kind="quiet" />
          </div>
        </div>
      </div>
    </section>
  );
}


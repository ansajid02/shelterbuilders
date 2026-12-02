"use client";


import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Btn, Eyebrow, Heading, Stars, fade, useSection, Photo } from "@/components/ui/core";
import { promises, numbers, reviews, SITE } from "@/lib/data";
import { u } from "@/lib/images";

/* ------------------------------------------------------------------ */
/*  Rev — the wrapped section sits underneath the previous one and is  */
/*  uncovered as that section scrolls away (with a lifting shadow).    */
/* ------------------------------------------------------------------ */

export function Rev({ children, layer = 9 }: { children: ReactNode; layer?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const inn = inner.current;
    if (!el || !inn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const size = () => {
      el.style.setProperty("--h", `${inn.offsetHeight}px`);
      setAct(true);
    };
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const t = Math.min(inn.offsetHeight, vh);
      const r = el.getBoundingClientRect();
      const rv = Math.min(1, Math.max(0, (vh - r.top - t) / Math.max(1, t)));
      el.style.setProperty("--rv", rv.toFixed(4));
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    size();
    req();
    const ro = new ResizeObserver(() => {
      size();
      req();
    });
    ro.observe(inn);
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={`os-rev${act ? " is-act" : ""}`} style={{ ["--layer" as string]: layer, ["--h" as string]: "0px" } as CSSProperties}>
      <div className="os-rev-in" ref={inner}>
        {children}
      </div>
      <div className="os-rev-sp" aria-hidden />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Strips — expanding material panels                                 */
/* ------------------------------------------------------------------ */

const CUTS = ["polygon(0 9%,100% 0,100% 100%,0 100%)", "polygon(0 0,100% 13%,100% 100%,0 100%)", "polygon(0 15%,100% 4%,100% 100%,0 100%)", "polygon(0 3%,100% 10%,100% 100%,0 100%)"];

export function Strips() {
  const { ref, on } = useSection<HTMLElement>();
  const [act, setAct] = useState(0);
  return (
    <section ref={ref} className={`os os-sec oss${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <header className="oss-head">
          <div className="oss-hl">
            <Eyebrow on={on}>Where we build</Eyebrow>
            <Heading on={on} text="Trusted homes across every *node.*" />
          </div>
          <div className="oss-hr">
            <p style={fade(on, 220)}>Kharghar · Taloja · Nerul · Seawoods · Ulwe · Ghansoli — sixteen-plus projects delivered across Navi Mumbai since 1999.</p>
            <div style={fade(on, 320)}>
              <Btn href="/projects" label="Browse all projects" kind="ghost" />
            </div>
          </div>
        </header>
        <div className="oss-row" role="list">
          {promises.map((m, i) => (
            <div key={m.name} role="listitem" className={`oss-strip${i === act ? " is-act" : ""}`} style={{ ["--d" as string]: `${160 + i * 140}ms` } as CSSProperties} onMouseEnter={() => setAct(i)}>
              <button type="button" className="oss-hit" aria-expanded={i === act} aria-label={m.name} onClick={() => setAct(i)} onFocus={() => setAct(i)} />
              <div className="oss-cut" style={{ clipPath: CUTS[i] }}>
                <div className="oss-img">
                  <Photo src={u(m.img, 1100)} alt="" />
                </div>
                <span className="oss-n ff-m">0{i + 1}</span>
                <span className="oss-v ff-d" aria-hidden>
                  {m.name}
                </span>
                <div className="oss-txt">
                  <h3>{m.name}</h3>
                  <p>{m.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Numbers — dark pine band with diagonal cuts                        */
/* ------------------------------------------------------------------ */

export function Numbers() {
  const { ref, on } = useSection<HTMLElement>();
  return (
    <section ref={ref} className={`os os-sec os-dark os-cut-t os-cut-b oso${on ? " is-on" : ""}`} style={{ ["--cut" as string]: "7vw" } as CSSProperties}>
      <div className="oso-lines ff-d" aria-hidden>
        <span className="oso-l1">Built on trust</span>
        <span className="oso-l2">Handed over on time</span>
      </div>
      <div className="os-wrap oso-in">
        <header className="oso-head">
          <div className="oso-hl">
            <Eyebrow on={on}>One goal — quality</Eyebrow>
            <Heading on={on} text="A trusted legacy, in *figures.*" />
          </div>
          <div style={fade(on, 300)}>
            <Btn href="/about" label="About Shelter Group" kind="ghost" />
          </div>
        </header>
        <ul className="oso-grid">
          {numbers.map((n, i) => (
            <li key={n.k} style={{ ["--d" as string]: `${200 + i * 130}ms` } as CSSProperties}>
              <span className="oso-k">{n.k}</span>
              <b>
                {n.n}
                {n.unit && <small>{n.unit}</small>}
              </b>
              <i aria-hidden />
              <strong>{n.label}</strong>
              <p>{n.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Wall — drifting review columns                                     */
/* ------------------------------------------------------------------ */

const ini = (n: string) =>
  n
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Wall() {
  const { ref, on } = useSection<HTMLElement>();
  const cols = [
    [0, 1, 0],
    [1, 2, 1],
    [2, 0, 2],
  ];
  const tint = [
    [false, true, false],
    [true, false, false],
    [false, false, true],
  ];
  const delays = [
    [150, 260, 370],
    [370, 480, 590],
    [590, 700, 810],
  ];
  return (
    <section ref={ref} className={`os os-sec osy${on ? " is-on" : ""}`} style={{ ["--drift" as string]: "110px" } as CSSProperties}>
      <div className="os-wrap osy-in">
        <div className="osy-side">
          <Eyebrow on={on}>Testimonials</Eyebrow>
          <Heading on={on} text="What our families say after *possession.*" />
          <div className="osy-score" style={fade(on, 300)}>
            <b>5.0</b>
            <div>
              <Stars />
              <span>from Shelter homeowners</span>
            </div>
          </div>
          <div style={fade(on, 400)}>
            <Btn href="/projects" label="See their homes" kind="ghost" />
          </div>
        </div>
        <div className="osy-wall">
          {cols.map((col, c) => (
            <div key={c} className={`osy-col osy-c${c}`}>
              {col.map((ri, k) => {
                const r = reviews[ri];
                return (
                  <figure key={k} className={`osy-card${tint[c][k] ? " is-tint" : ""}`} style={{ ["--d" as string]: `${delays[c][k]}ms` } as CSSProperties} aria-hidden={k === 2 || undefined}>
                    <blockquote>{r.q}</blockquote>
                    <figcaption>
                      <span className="osy-ini" aria-hidden>
                        {ini(r.n)}
                      </span>
                      <span>
                        <b>{r.n}</b>
                        <i>{r.m}</i>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA card — brass sheet with rotating stamp and sliding lines       */
/* ------------------------------------------------------------------ */

export function CtaCard() {
  const { ref, on } = useSection<HTMLElement>();
  return (
    <section ref={ref} className={`os os-sec os-dark osc${on ? " is-on" : ""}`}>
      <div className="osc-top os-wrap">
        <Eyebrow on={on}>Get in touch</Eyebrow>
        <span className="osc-st" aria-hidden>
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="osc-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text className="ff-m">
              <textPath href="#osc-ring">Since 1999 · 100% on-time possession · </textPath>
            </text>
          </svg>
          <b>27+</b>
        </span>
      </div>
      <h2 className="osc-lines" aria-label="Find your perfect home. Book a site visit today.">
        <span className="osc-l1" aria-hidden>
          Find your perfect home.
        </span>
        <span className="osc-l2" aria-hidden>
          Book a site visit today.
        </span>
      </h2>
      <div className="os-wrap osc-bot">
        <p style={fade(on, 260)}>Tell us your project, configuration, budget and timeline. Our team will call you shortly — or reach us directly on call or WhatsApp.</p>
        <div className="osc-btns" style={fade(on, 360)}>
          <Btn href="/contact" label="Enquire now" kind="quiet" />
          <Btn href={SITE.phoneHref} label={`Call ${SITE.phone}`} kind="ghost" />
        </div>
      </div>
      <ul className="os-wrap osc-perks">
        {[
          ["Shelter One", "New launch · 1 & 2 BHK · Taloja Phase 2"],
          ["Shelter Riverside", "Ready possession · 1, 2 & 3 BHK · Sector 14"],
          ["MahaRERA registered", "PM1270002600406 · P52000012021"],
        ].map(([b, s], i) => (
          <li key={b} style={fade(on, 460 + i * 90)}>
            <b>{b}</b>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}


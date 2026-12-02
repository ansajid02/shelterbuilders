"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Eyebrow, Heading, fade, useSection, useScrollVars, Photo } from "@/components/ui/core";
import { faqs, legal, SITE, timeline } from "@/lib/data";
import { IMG, u } from "@/lib/images";

/* ------------------------------------------------------------------ */
/*  About — horizontal timeline while pinned                           */
/* ------------------------------------------------------------------ */

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [on, setOn] = useState(false);
  useScrollVars(ref, (sp, pp) => {
    if (sp > 0.12) setOn(true);
    setIdx(Math.min(timeline.length - 1, Math.round(pp * (timeline.length - 1))));
  });
  const n = timeline.length;
  return (
    <section ref={ref} className={`os os-sec ftl${on ? " is-on" : ""}`} style={{ ["--len" as string]: "340vh", ["--n" as string]: n } as CSSProperties}>
      <div className="ftl-stage">
        <div className="os-wrap ftl-head">
          <div className="ftl-hl">
            <Eyebrow on={on}>Since 1999</Eyebrow>
            <Heading on={on} text="Two decades of homes, handed over on *time.*" size="clamp(34px,3.8vw,60px)" />
          </div>
          <b className="ftl-yr ff-d" aria-hidden>
            {timeline[idx].y}
          </b>
        </div>
        <div className="ftl-ruler" aria-hidden>
          <i style={{ width: `${(idx / (n - 1)) * 100}%`, transition: "width .6s cubic-bezier(.2,.8,.2,1)" }} />
          {timeline.map((t, i) => (
            <span key={t.y} className={`ff-m${i <= idx ? " is-on" : ""}`} style={{ left: `${(i / (n - 1)) * 100}%` }}>
              {t.y}
            </span>
          ))}
        </div>
        <ol className="ftl-track">
          {timeline.map((t, i) => (
            <li key={t.y} className={i <= idx ? "is-on" : undefined}>
              <div className="ftl-ph">
                <Photo src={u(t.img, 1100)} alt="" />
              </div>
              <span className="ftl-y ff-d">{t.y}</span>
              <h3>{t.h}</h3>
              <p>{t.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Help centre — search, topic pills, grouped accordions              */
/* ------------------------------------------------------------------ */

function Mark({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function FaqPage() {
  const { ref, on } = useSection<HTMLElement>(0.02);
  const topics = Array.from(new Set(faqs.map((f) => f.topic)));
  const [topic, setTopic] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string>(faqs[0].q);
  const query = q.trim().toLowerCase();
  const list = faqs.filter((f) => (!topic || f.topic === topic) && (!query || (f.q + " " + f.a).toLowerCase().includes(query)));
  const groups = topics.map((t) => ({ t, items: list.filter((f) => f.topic === t) })).filter((g) => g.items.length);
  return (
    <section ref={ref} className={`os os-sec ffq${on ? " is-on" : ""}`}>
      <div className="os-wrap ffq-in">
        <div>
          <div className="ffq-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
            <input className="ff-d" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the answers" aria-label="Search the answers" />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
          <div className="ffq-pills">
            <button type="button" className={!topic ? "is-on" : undefined} aria-pressed={!topic} onClick={() => setTopic("")}>
              All topics
            </button>
            {topics.map((t) => (
              <button key={t} type="button" className={topic === t ? "is-on" : undefined} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
                <i>{faqs.filter((f) => f.topic === t).length}</i>
              </button>
            ))}
          </div>
          <p className="ffq-count" aria-live="polite">
            {list.length} {list.length === 1 ? "answer" : "answers"}
          </p>
          {groups.map((g) => (
            <div className="ffq-group" key={g.t}>
              <h2>{g.t}</h2>
              {g.items.map((f) => {
                const isOpen = open === f.q || !!query;
                return (
                  <div key={f.q} className={`ffq-q${isOpen ? " is-open" : ""}`}>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(open === f.q ? "" : f.q)}>
                      <span>
                        <Mark text={f.q} q={query} />
                      </span>
                      <i aria-hidden />
                    </button>
                    <div className="ffq-a">
                      <div>
                        <p>
                          <Mark text={f.a} q={query} />
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
          {!list.length && <p className="ffq-none">No answers match “{q}”. Try “RERA”, “metro” or “site visit”, or call us.</p>}
        </div>
        <aside className="ffq-side">
          <strong>Still have a question?</strong>
          <p>Send an enquiry, call or WhatsApp us — our sales team will get back to you shortly.</p>
          <ul>
            <li>
              <span>Phone</span>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={SITE.phone2Href}>{SITE.phone2}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
          <Btn href="/contact" label="Enquire now" kind="quiet" />
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Legal pages — sticky contents with progress rail                   */
/* ------------------------------------------------------------------ */

const lslug = (s: string) => "flg-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const doc = legal[kind];
  const body = useRef<HTMLDivElement>(null);
  const prog = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const b = body.current;
        if (!b) return;
        const r = b.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(1, r.height)));
        if (prog.current) prog.current.style.transform = `scaleY(${p})`;
        let c = 0;
        b.querySelectorAll("h2").forEach((h, i) => {
          if (h.getBoundingClientRect().top < window.innerHeight * 0.4) c = i;
        });
        setCur(c);
      });
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    return () => {
      window.removeEventListener("scroll", tick);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <section className="os os-sec flg">
      <div className="os-wrap flg-in">
        <aside className="flg-side">
          <span>{doc.updated}</span>
          <nav aria-label="On this page">
            <b>On this page</b>
            <span className="flg-pr" aria-hidden>
              <i ref={prog} style={{ transform: "scaleY(0)" }} />
            </span>
            {doc.sections.map((s, i) => (
              <a
                key={s.h}
                href={`#${lslug(s.h)}`}
                className={i === cur ? "is-on" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(lslug(s.h));
                  const w = window as Window & { __osLenis?: { scrollTo(t: HTMLElement, o?: object): void } };
                  if (el && w.__osLenis) w.__osLenis.scrollTo(el, { offset: -110 });
                  else el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {s.h}
              </a>
            ))}
          </nav>
        </aside>
        <div className="flg-body" ref={body}>
          {doc.sections.map((s) => (
            <div className="flg-sec" key={s.h}>
              <h2 id={lslug(s.h)}>{s.h}</h2>
              {"p" in s && s.p?.map((t) => <p key={t}>{t}</p>)}
              {"list" in s && s.list && (
                <ul>
                  {s.list.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  404                                                                */
/* ------------------------------------------------------------------ */

export function NotFoundView() {
  const { ref, on } = useSection<HTMLElement>(0.02);
  const num = useRef<HTMLElement>(null);
  const ph = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const move = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      if (num.current) num.current.style.translate = `${x * -30}px ${y * -20}px`;
      if (ph.current) ph.current.style.translate = `${x * 14}px ${y * 10}px`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <section ref={ref} className={`os os-sec f404${on ? " is-on" : ""}`}>
      <b className="f404-num ff-d" ref={num} aria-hidden>
        404
      </b>
      <div className="os-wrap f404-in">
        <div className="f404-tx">
          <Eyebrow on={on}>Page not found</Eyebrow>
          <Heading as="h1" on={on} text="This address hasn’t been *built* yet." size="clamp(44px,5.6vw,96px)" lh={0.96} delay={120} />
          <p style={fade(on, 300)}>The page you wanted has moved or never existed. Our projects, though, are exactly where we built them.</p>
          <div className="f404-btns" style={fade(on, 400)}>
            <Btn href="/projects" label="See our projects" kind="solid" />
            <Btn href="/" label="Home" kind="ghost" />
          </div>
        </div>
        <div className="f404-ph" ref={ph}>
          <Photo src={u(IMG.front, 1100)} alt="Shelter One front elevation" />
          <span className="f404-spot">
            <i aria-hidden />
            <em>Nothing here yet</em>
          </span>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow, Btn, Eyebrow, Heading, useSection, Photo } from "@/components/ui/core";
import { areas, projects, stageLabel, type Project, type Stage } from "@/lib/data";
import { u } from "@/lib/images";

/** Pill row with a sliding ink indicator. */
export function usePillIndicator(active: number) {
  const wrap = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const place = () => {
      const w = wrap.current;
      const i = ind.current;
      if (!w || !i) return;
      const b = w.querySelectorAll<HTMLElement>("button")[active];
      if (!b) return;
      i.style.width = `${b.offsetWidth}px`;
      i.style.translate = `${b.offsetLeft}px 0`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place).catch(() => {});
    return () => window.removeEventListener("resize", place);
  }, [active]);
  return { wrap, ind };
}

/* ------------------------------------------------------------------ */
/*  Project grid                                                       */
/* ------------------------------------------------------------------ */

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <li className="fsh-card sg-card" style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
      <Link href={`/projects/${p.slug}`} className="fsh-ph" aria-label={p.name}>
        <Photo className="fsh-a" src={u(p.images[0], 1100)} alt={p.name} />
        <Photo className="fsh-b" src={u(p.images[1] || p.images[0], 1100)} alt="" />
        <span className={`fsh-tag sg-st-${p.stage}`}>{p.tag || p.status}</span>
        <span className="fsh-add sg-view">
          <span>View project</span>
          <i aria-hidden>
            <Arrow s={13} />
          </i>
        </span>
      </Link>
      <div className="fsh-tx">
        <span className="fsh-cat">{p.address.replace(", Navi Mumbai", "").replace(" 410208", "")}</span>
        <h3>
          <Link href={`/projects/${p.slug}`}>{p.name}</Link>
        </h3>
        <div className="fsh-row">
          <b>{p.configs.join(" · ")}</b>
          <span className="fsh-rate">
            <i>{p.structure}</i>
          </span>
        </div>
        {p.rera && <span className="sg-rera ff-m">RERA {p.rera}</span>}
      </div>
    </li>
  );
}

const STAGES: { v: "" | Stage; l: string }[] = [
  { v: "", l: "All projects" },
  { v: "ongoing", l: "Ongoing" },
  { v: "ready", l: "Ready possession" },
  { v: "delivered", l: "Delivered" },
];

export function ProjectGrid() {
  const { ref, on } = useSection<HTMLElement>(0.02);
  const params = useSearchParams();
  const area = params.get("area") || "";
  const stageQ = params.get("stage") || "";
  const [tab, setTab] = useState(Math.max(0, STAGES.findIndex((s) => s.v === stageQ)));
  const [where, setWhere] = useState(area);
  const [dense, setDense] = useState(false);
  const [seen, setSeen] = useState(area);
  if (area !== seen) {
    setSeen(area);
    setWhere(area);
  }
  const { wrap, ind } = usePillIndicator(tab);
  const a = areas.find((x) => x.slug === where);
  const st = STAGES[tab].v;
  const inArea = (p: Project) => !a || a.match.includes(p.area);
  const list = projects.filter((p) => (!st || p.stage === st) && inArea(p));
  const count = (s: "" | Stage) => projects.filter((p) => (!s || p.stage === s) && inArea(p)).length;
  return (
    <section ref={ref} className={`os os-sec fsh${dense ? " is-dense" : ""}${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <div className="fsh-bar">
          <div className="fsh-pills" ref={wrap} role="tablist" aria-label="Filter by status">
            <i className="fsh-ind" ref={ind} aria-hidden />
            {STAGES.map((t, i) => (
              <button key={t.l} type="button" role="tab" aria-selected={i === tab} className={i === tab ? "is-on" : undefined} onClick={() => setTab(i)}>
                {t.l}
                <i>{count(t.v)}</i>
              </button>
            ))}
          </div>
          <div className="fsh-tools">
            <label className="fsh-sort">
              <span>Area</span>
              <select value={where} onChange={(e) => setWhere(e.target.value)}>
                <option value="">All of Navi Mumbai</option>
                {areas.map((x) => (
                  <option key={x.slug} value={x.slug}>
                    {x.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="fsh-view" role="group" aria-label="Grid density">
              <button type="button" className={!dense ? "is-on" : undefined} aria-pressed={!dense} aria-label="Three across" onClick={() => setDense(false)}>
                <i />
                <i />
                <i />
              </button>
              <button type="button" className={dense ? "is-on" : undefined} aria-pressed={dense} aria-label="Four across" onClick={() => setDense(true)}>
                <i />
                <i />
                <i />
                <i />
              </button>
            </div>
          </div>
        </div>
        <p className="fsh-live" aria-live="polite">
          {list.length} projects
        </p>
        <ul className="fsh-grid" key={`${st}-${where}`}>
          {list.map((p, i) => (
            <FragmentCard key={p.slug} p={p} i={i} tile={list.length > 4 && i === 3} />
          ))}
          {!list.length && <li className="fsh-empty">No {stageLabel[st as Stage]?.toLowerCase() || ""} projects in this area yet.</li>}
        </ul>
      </div>
    </section>
  );
}

function FragmentCard({ p, i, tile }: { p: Project; i: number; tile: boolean }) {
  return (
    <>
      <ProjectCard p={p} i={i} />
      {tile && (
        <li className="fsh-tile">
          <span>Looking for a home?</span>
          <strong>Book a site visit.</strong>
          <p>Tell us your configuration, budget and timeline — our team will call you shortly.</p>
          <Btn href="/contact" label="Enquire now" kind="quiet" />
        </li>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Related rail with arrows and a progress bar                        */
/* ------------------------------------------------------------------ */

function RelatedCard({ p, d }: { p: Project; d: number }) {
  return (
    <li className="frl-card" style={{ ["--d" as string]: `${d}ms` } as CSSProperties}>
      <Link href={`/projects/${p.slug}`} className="frl-ph" aria-label={p.name}>
        <Photo className="frl-a" src={u(p.images[0], 1100)} alt={p.name} />
        <Photo className="frl-b" src={u(p.images[1] || p.images[0], 1100)} alt="" />
      </Link>
      <span className="frl-cat">
        {p.area} · {p.status}
      </span>
      <h3>
        <Link href={`/projects/${p.slug}`}>{p.name}</Link>
      </h3>
      <b>{p.configs.join(" · ")}</b>
    </li>
  );
}

export function Related({ exclude, title = "More homes by *Shelter.*", eyebrow = "Our portfolio" }: { exclude: string; title?: string; eyebrow?: string }) {
  const { ref, on } = useSection<HTMLElement>(0.12);
  const rail = useRef<HTMLUListElement>(null);
  const [prog, setProg] = useState(0);
  const list = projects.filter((p) => p.slug !== exclude);
  const onScroll = () => {
    const r = rail.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    setProg(max > 0 ? r.scrollLeft / max : 0);
  };
  const go = (dir: number) => {
    const r = rail.current;
    if (!r) return;
    const card = r.querySelector<HTMLElement>(".frl-card");
    r.scrollBy({ left: dir * ((card?.offsetWidth || 300) + 16) * 2, behavior: "smooth" });
  };
  return (
    <section ref={ref} className={`os os-sec frl${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <header className="frl-head">
          <div className="frl-hl">
            <Eyebrow on={on}>{eyebrow}</Eyebrow>
            <Heading on={on} text={title} size="clamp(34px,3.8vw,62px)" />
          </div>
          <div className="frl-nav">
            <button type="button" aria-label="Previous" onClick={() => go(-1)} disabled={prog <= 0.001}>
              <Arrow s={18} />
            </button>
            <button type="button" aria-label="Next" onClick={() => go(1)} disabled={prog >= 0.999}>
              <Arrow s={18} />
            </button>
          </div>
        </header>
      </div>
      <ul className="frl-rail" ref={rail} onScroll={onScroll} data-lenis-prevent-wheel="">
        {list.map((p, i) => (
          <RelatedCard key={p.slug} p={p} d={120 + Math.min(i, 5) * 90} />
        ))}
      </ul>
      <div className="os-wrap">
        <div className="frl-bar">
          <i style={{ width: `${Math.max(12, prog * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}

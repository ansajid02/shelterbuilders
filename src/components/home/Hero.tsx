"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, splitAccent, plain } from "@/components/ui/core";
import { IMG, u, uSet } from "@/lib/images";

const AR = 2400 / 1680;
/** Points of interest on the Shelter One evening render. */
const SPOTS = [
  { name: "Wing A", x: 37, y: 38, meta: "1 & 2 BHK · 21+ floors", val: "G+21", href: "/projects/shelter-one" },
  { name: "Podium garden", x: 44, y: 77, meta: "Resort-style amenities", val: "12+", href: "/projects/shelter-one#amenities" },
  { name: "Wing B", x: 80, y: 52, meta: "1 & 2 BHK · Taloja Phase 2", val: "G+21", href: "/projects/shelter-one" },
  { name: "Open space", x: 60, y: 92, meta: "Landscaped grounds", val: "50%", href: "/projects/shelter-one#gallery" },
];
const TITLE = "Building homes you can *trust.*";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const geo = useRef<HTMLDivElement>(null);
  const cur = useRef<HTMLDivElement>(null);
  const [inn, setIn] = useState(false);
  const [act, setAct] = useState(0);
  const [user, setUser] = useState(false);
  const [curOn, setCurOn] = useState(false);
  const [curK, setCurK] = useState("");
  const [panx, setPanx] = useState(0);
  const [hov, setHov] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIn(true), 120);
    const c = window.setTimeout(() => setCurOn(window.matchMedia("(hover:hover) and (pointer:fine)").matches), 0);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(c);
    };
  }, []);

  // Guided tour through the pieces until the visitor takes over.
  useEffect(() => {
    if (user || !inn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setAct((a) => (a + 1) % SPOTS.length), 3600);
    return () => window.clearInterval(t);
  }, [user, inn]);

  // Scroll exit + pointer parallax
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sp", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(4));
      });
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      if (cur.current) cur.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Phones: pan the photo so the active piece sits in frame.
  const pan = useCallback(() => {
    const g = geo.current;
    const el = ref.current;
    if (!g || !el) return;
    if (window.innerWidth > 639) return setPanx(0);
    const gw = g.offsetWidth;
    const vw = el.offsetWidth;
    const max = Math.max(0, (gw - vw) / 2);
    const want = gw * (0.5 - SPOTS[act].x / 100);
    setPanx(Math.max(-max, Math.min(max, want)));
  }, [act]);
  useEffect(() => {
    const t = window.setTimeout(pan, 0);
    window.addEventListener("resize", pan);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", pan);
    };
  }, [pan]);

  const enter = (i: number) => {
    setUser(true);
    setAct(i);
  };
  const leave = () => setUser(false);
  const words = splitAccent(TITLE);
  const s = SPOTS[act];

  return (
    <section
      ref={ref}
      className={`os osh${inn ? " is-in" : ""}${user ? " has-act" : ""}${!user && inn ? " is-tour" : ""}${curOn ? " has-cur" : ""}`}
      style={{ ["--ar" as string]: AR, ["--hx" as string]: `${s.x}%`, ["--hy" as string]: `${s.y}%`, ["--panx" as string]: `${panx}px` } as CSSProperties}
      onPointerEnter={() => setHov(true)}
      onPointerLeave={() => setHov(false)}
      onPointerOver={(e) => {
        const t = (e.target as Element).closest("[data-cur]");
        setCurK(t ? t.getAttribute("data-cur") || "" : "");
      }}
    >
      <div className="osh-media">
        <div className="osh-geo osh-stage" ref={geo}>
          <img
            src={u(IMG.evening, 2400)}
            srcSet={uSet(IMG.evening)}
            sizes="120vw"
            alt="Shelter One, Taloja Phase 2 — evening render of Wing A and Wing B above the podium garden"
            fetchPriority="high"
            draggable={false}
          />
          <div className="osh-dim" aria-hidden />
        </div>
      </div>
      <div className="osh-veil" aria-hidden />
      <div className="osh-wrap">
        <div className="osh-copy">
          <p className="osh-eyebrow ff-m">
            <span className="osh-live" aria-hidden />
            New launch — Shelter One, Taloja Phase 2
          </p>
          <h1 className="osh-h1 ff-d" aria-label={plain(TITLE)}>
            {words.map((w, i) => (
              <span className="osh-w" key={i} aria-hidden>
                <span className={`osh-wi${w.acc ? " is-acc" : ""}`} style={{ transitionDelay: `${260 + i * 75}ms` }}>
                  {w.w}
                </span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <div className="osh-row">
            <p className="osh-sub">27+ years of delivering premium residences across Navi Mumbai. From Taloja to Kharghar, every home built with honesty, quality and care for the families within.</p>
            <div className="osh-btns">
              <Btn href="/projects/shelter-one" label="Explore Shelter One" kind="solid" />
              <Btn href="/projects" label="Our projects" kind="ghost" />
            </div>
          </div>
        </div>
        <aside className="osh-index" aria-label="Shelter One at a glance" onMouseLeave={leave}>
          <p className="osh-ihead ff-m">
            <span>Shelter One</span>
            <span>MahaRERA registered</span>
          </p>
          <ol className="osh-rows">
            {SPOTS.map((sp, i) => (
              <li key={sp.name}>
                <Link className={`osh-rowi${i === act ? " is-on" : ""}`} href={sp.href} data-cur="link" onMouseEnter={() => enter(i)} onFocus={() => enter(i)}>
                  <span className="osh-rn">0{i + 1}</span>
                  <span className="osh-rname">{sp.name}</span>
                  <span className="osh-rp">{sp.val}</span>
                  <i className="osh-rbar" aria-hidden key={`${i}-${act}`} />
                </Link>
              </li>
            ))}
          </ol>
        </aside>
        <div className="osh-scroll ff-m" aria-hidden>
          <span>Scroll</span>
          <i />
        </div>
      </div>
      <div className="osh-media osh-top">
        <div className="osh-geo">
          {SPOTS.map((sp, i) => {
            return (
              <Link
                key={sp.name}
                href={sp.href}
                className={`osh-spot${i === act ? " is-on" : ""}${sp.x > 62 ? " is-flip" : ""}${sp.y < 30 ? " is-down" : ""}`}
                style={{ ["--x" as string]: `${sp.x}%`, ["--y" as string]: `${sp.y}%`, transitionDelay: `${900 + i * 120}ms` } as CSSProperties}
                data-cur="spot"
                aria-label={`${sp.name} — ${sp.meta}`}
                onMouseEnter={() => enter(i)}
                onMouseLeave={leave}
                onFocus={() => enter(i)}
              >
                <span className="osh-dot" aria-hidden>
                  <i />
                </span>
                <span className="osh-tag">
                  <span className="osh-tmeta ff-m">{sp.meta}</span>
                  <span className="osh-tname ff-d">{sp.name}</span>
                  <span className="osh-trow">
                    <span className="osh-tprice">{sp.val}</span>
                    <span className="osh-tgo">
                      View
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      {curOn && (
        <div className="osh-cur" ref={cur} aria-hidden data-k={curK} style={{ opacity: hov ? 1 : 0 }}>
          <span className="osh-cur-ring" />
          <span className="osh-cur-disc ff-m">View</span>
        </div>
      )}
    </section>
  );
}

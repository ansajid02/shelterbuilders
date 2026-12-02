"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE, projects } from "@/lib/data";
import { Btn, fade, useOn } from "@/components/ui/core";

const COLS = [
  {
    t: "Projects",
    links: [
      { l: "Shelter One (New Launch)", h: "/projects/shelter-one" },
      { l: "Shelter Riverside", h: "/projects/shelter-riverside" },
      { l: "Shelter Park", h: "/projects/shelter-park" },
      { l: `All ${projects.length} projects`, h: "/projects" },
    ],
  },
  {
    t: "Company",
    links: [
      { l: "About us", h: "/about" },
      { l: "Amenities", h: "/projects/shelter-one#amenities" },
      { l: "Location", h: "/projects/shelter-one#location" },
      { l: "Questions", h: "/faq" },
    ],
  },
  {
    t: "Help",
    links: [
      { l: "Enquire now", h: "/contact" },
      { l: "Book a site visit", h: "/contact" },
      { l: "Privacy", h: "/privacy" },
      { l: "Disclaimer", h: "/disclaimer" },
    ],
  },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const on = useOn(ref, 0.05);
  const [curtain, setCurtain] = useState(false);
  const [clock, setClock] = useState("");

  // Curtain reveal: the footer is fixed underneath the page and uncovered as you reach the end.
  useEffect(() => {
    const fit = () => {
      const f = ref.current;
      const i = inner.current;
      if (!f || !i) return;
      const h = i.offsetHeight;
      const ok = h < window.innerHeight * 0.92 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setCurtain(ok);
      f.style.height = ok ? `${h}px` : "";
      // Fit the wordmark to the box width.
      const b = box.current;
      const m = mark.current;
      if (b && m) {
        m.style.setProperty("--fs", "20vw");
        const ratio = b.clientWidth / Math.max(1, m.scrollWidth);
        m.style.setProperty("--fs", `${(20 * ratio * window.innerWidth) / 100 - 1}px`);
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (inner.current) ro.observe(inner.current);
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  useEffect(() => {
    const tick = () =>
      setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <footer ref={ref} className={`os os-sec os-dark osft${curtain ? " is-curtain" : ""}${on ? " is-on" : ""}`}>
      <div className="osft-in" ref={inner}>
        <div className="os-wrap osft-top">
          <div className="osft-pitch" style={fade(on, 80)}>
            <strong>Find your perfect home.</strong>
            <p>One of the leading real estate developers in Navi Mumbai, building quality homes and vibrant communities since 1999.</p>
            <Btn href="/contact" label="Book a site visit" kind="solid" />
          </div>
          <nav className="osft-cols" aria-label="Footer">
            {COLS.map((c, i) => (
              <div key={c.t} style={fade(on, 160 + i * 90)}>
                <span>{c.t}</span>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.l}>
                      <Link href={l.h}>{l.l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="osft-contact" style={fade(on, 430)}>
            <span>{SITE.city}</span>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={SITE.phone2Href}>{SITE.phone2}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <div className="osft-soc">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href={`https://${SITE.web}`} target="_blank" rel="noopener noreferrer">
                {SITE.web}
              </a>
            </div>
          </div>
        </div>
        <div className="osft-markbox" ref={box}>
          <div className="osft-mark ff-d" aria-hidden ref={mark}>
            {Array.from(SITE.short).map((ch, i) => (
              <span key={i} style={{ transitionDelay: `${300 + i * 70}ms` }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
        <p className="os-wrap sg-disc ff-m">{SITE.disclaimer} Shelter One MahaRERA No. PM1270002600406 · Shelter Riverside RERA No. P52000012021.</p>
        <div className="os-wrap osft-bar ff-m">
          <span>© {new Date().getFullYear()} {SITE.name} · Navi Mumbai</span>
          <span className="osft-clock">
            <i aria-hidden />
            Navi Mumbai {clock || "--:--"} IST
          </span>
          <span className="osft-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </span>
          <a
            className="osft-up"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              const w = window as Window & { __osLenis?: { scrollTo(t: number): void } };
              if (w.__osLenis) w.__osLenis.scrollTo(0);
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

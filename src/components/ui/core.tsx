"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/* ------------------------------------------------------------------ */
/*  Scroll variables: --sp (section position) and --pp (pin progress)  */
/* ------------------------------------------------------------------ */

type Entry = { el: HTMLElement; last: number; cb?: (sp: number, pp: number) => void };
const entries = new Set<Entry>();
let ticking = false;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function measure() {
  ticking = false;
  const vh = window.innerHeight || 1;
  entries.forEach((e) => {
    const r = e.el.getBoundingClientRect();
    if (r.bottom < -vh * 0.25 || r.top > vh * 1.25) return;
    const sp = clamp((vh - r.top) / (vh + r.height));
    const pp = r.height > vh * 1.05 ? clamp(-r.top / (r.height - vh)) : sp;
    if (Math.abs(sp + pp - e.last) < 4e-4) return;
    e.last = sp + pp;
    e.el.style.setProperty("--sp", sp.toFixed(4));
    e.el.style.setProperty("--pp", pp.toFixed(4));
    e.cb?.(sp, pp);
  });
}
function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(measure);
  }
}
let bound = false;
function bind() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
}

/** Writes --sp / --pp onto the element as the page scrolls. */
export function useScrollVars(ref: RefObject<HTMLElement | null>, cb?: (sp: number, pp: number) => void) {
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    bind();
    const entry: Entry = { el, last: -9, cb: (a, b) => cbRef.current?.(a, b) };
    entries.add(entry);
    request();
    const t = window.setTimeout(request, 120);
    return () => {
      entries.delete(entry);
      window.clearTimeout(t);
    };
  }, [ref]);
}

/** Becomes true once (when ~16% of the element is visible). */
export function useOn(ref: RefObject<HTMLElement | null>, threshold = 0.16) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setOn(true), 0);
      return () => window.clearTimeout(t);
    }
    let poll = 0;
    const io = new IntersectionObserver(
      (list) => {
        if (!list.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const check = () => {
          const rev = el.closest(".os-rev.is-act") as HTMLElement | null;
          const rv = rev ? parseFloat(rev.style.getPropertyValue("--rv") || "0") : 1;
          if (rv > 0.24) setOn(true);
          else poll = window.setTimeout(check, 90);
        };
        check();
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(poll);
    };
  }, [ref, threshold]);
  return on;
}

/** Section helper: in-view flag + scroll vars. */
export function useSection<T extends HTMLElement>(threshold = 0.16) {
  const ref = useRef<T>(null);
  const on = useOn(ref, threshold);
  useScrollVars(ref);
  return { ref, on };
}

/* ------------------------------------------------------------------ */
/*  Small presentational pieces                                        */
/* ------------------------------------------------------------------ */

export const fade = (on: boolean, delay = 0, y = 22): CSSProperties => ({
  opacity: on ? 1 : 0,
  translate: on ? "0 0" : `0 ${y}px`,
  transition: `opacity .9s ease ${delay}ms, translate 1s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
});

export function Arrow({ s = 14, w = 2 }: { s?: number; w?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function Stars({ n = 5, s = 13 }: { n?: number; s?: number }) {
  return (
    <span className="os-stars" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={s} height={s} viewBox="0 0 24 24" style={{ opacity: i < Math.round(n) ? 1 : 0.3 }}>
          <path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Eyebrow({ children, on, delay = 0 }: { children: ReactNode; on: boolean; delay?: number }) {
  return (
    <p className={`os-eb${on ? " is-on" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <i aria-hidden />
      {children}
    </p>
  );
}

/** "Words with an *accent*" → per-word masked rise, accent words underlined. */
export function splitAccent(text: string) {
  const out: { w: string; acc: boolean }[] = [];
  let acc = false;
  text.split(/\s+/).forEach((raw) => {
    let w = raw;
    let a = acc;
    if (w.startsWith("*")) {
      a = true;
      w = w.slice(1);
      acc = true;
    }
    if (w.endsWith("*") || /\*[.,!?]$/.test(w)) {
      w = w.replace(/\*([.,!?]?)$/, "$1");
      acc = false;
    }
    out.push({ w, acc: a });
  });
  return out;
}
export const plain = (t: string) => t.replace(/\*/g, "");

export function Heading({
  text,
  on,
  as = "h2",
  size = "clamp(40px,4.8vw,80px)",
  lh = 1.02,
  delay = 60,
  step = 55,
  className = "",
}: {
  text: string;
  on: boolean;
  as?: "h1" | "h2";
  size?: string;
  lh?: number;
  delay?: number;
  step?: number;
  className?: string;
}) {
  const Tag = as;
  let n = 0;
  return (
    <Tag className={`os-hd${on ? " is-on" : ""} ${className}`} aria-label={plain(text).replace(/\s*\|\s*/g, " ")} style={{ fontSize: size, lineHeight: lh }}>
      {text.split("|").map((line, li) => (
        <span className="os-hd-l" aria-hidden key={li}>
          {splitAccent(line.trim()).map((w, i) => (
            <span className="os-hd-w" key={i}>
              <span className={`os-hd-i${w.acc ? " is-acc" : ""}`} style={{ transitionDelay: `${delay + n++ * step}ms` }}>
                {w.w}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Btn({
  href,
  label,
  kind = "solid",
  style,
  className = "",
}: {
  href: string;
  label: string;
  kind?: "solid" | "ghost" | "quiet";
  style?: CSSProperties;
  className?: string;
}) {
  const ext = /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");
  const blank = href.startsWith("http") || href.endsWith(".pdf");
  const inner = (
    <>
      <span className="os-lbl">
        <span className="os-l1">{label}</span>
      </span>
      <span className="os-arr" aria-hidden>
        <Arrow />
      </span>
    </>
  );
  const cls = `os-btn os-${kind} ${className}`;
  return ext ? (
    <a className={cls} data-mag href={href} style={style} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link className={cls} data-mag href={href} style={style}>
      {inner}
    </Link>
  );
}

/** Plain <img> on the Unsplash CDN (sized via URL); CSS owns the layout. */
export function Photo({ src, alt = "", className, style, eager }: { src: string; alt?: string; className?: string; style?: CSSProperties; eager?: boolean }) {
  return <img src={src} alt={alt} className={className} style={style} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}

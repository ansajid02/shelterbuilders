"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow, Btn, Eyebrow, Heading, fade, useSection, Photo } from "@/components/ui/core";
import { SITE, waLink, type Project } from "@/lib/data";
import { u } from "@/lib/images";

const enquireHref = (p: Project) => `/contact?project=${encodeURIComponent(p.name)}`;

/* ------------------------------------------------------------------ */
/*  Project hero — gallery, key facts, enquiry actions, accordion      */
/* ------------------------------------------------------------------ */

export function ProjectView({ p }: { p: Project }) {
  const { ref, on } = useSection<HTMLElement>(0.02);
  const [img, setImg] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [acc, setAcc] = useState(0);
  const [bar, setBar] = useState(false);
  const buy = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const many = p.images.length > 1;

  useEffect(() => {
    const el = buy.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const sections = [
    {
      t: "Overview",
      body: (
        <>
          <p>{p.desc}</p>
          <ul className="fpd-list">
            {p.points.map((x) => (
              <li key={x}>
                <i aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      t: "Specifications",
      body: (
        <dl className="sg-spec">
          {p.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      t: "Site visits",
      body: (
        <p>
          Call {SITE.phone} or {SITE.phone2}, message us on WhatsApp, or send an enquiry — our team will call you back to arrange a visit to {p.name}.
        </p>
      ),
    },
    { t: "Disclaimer", body: <p>{SITE.disclaimer}</p> },
  ];

  return (
    <section ref={ref} className={`os os-sec fpd sg-pv${on ? " is-on" : ""}`}>
      <div className="os-wrap fpd-in">
        <div className="fpd-gal">
          <div className={`fpd-stage${zoom ? " is-zoom" : ""}`} onPointerEnter={() => setZoom(true)} onPointerLeave={() => setZoom(false)} onPointerMove={move}>
            {p.images.map((src, i) => (
              <Photo key={src} src={u(src, 2400)} alt={i === 0 ? p.name : p.captions?.[i] || ""} className={i === img ? "is-on" : undefined} eager={i === 0} />
            ))}
            {p.tag && <span className="fpd-tag">{p.tag}</span>}
            {p.captions?.[img] && <span className="fpd-hint">{p.captions[img]}</span>}
          </div>
          {many && (
            <div className="fpd-thumbs">
              {p.images.map((src, i) => (
                <button key={src} type="button" className={i === img ? "is-on" : undefined} onClick={() => setImg(i)} aria-label={p.captions?.[i] || `Image ${i + 1}`}>
                  <Photo src={u(src, 300)} alt="" />
                </button>
              ))}
            </div>
          )}
          <div
            className="fpd-strip"
            ref={strip}
            onScroll={(e) => {
              const el = e.currentTarget;
              setImg(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
            }}
          >
            {p.images.map((src, i) => (
              <Photo key={src} src={u(src, 1100)} alt={i === 0 ? p.name : ""} />
            ))}
          </div>
          {many && (
            <div className="fpd-dots" aria-hidden>
              {p.images.map((src, i) => (
                <i key={src} className={i === img ? "is-on" : undefined} />
              ))}
            </div>
          )}
        </div>

        <div className="fpd-info">
          <nav className="fpd-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i>/</i>
            <Link href="/projects">Projects</Link>
            <i>/</i>
            <span>{p.area}</span>
          </nav>
          <span className="fpd-cat">{p.status}</span>
          <Heading as="h1" on={on} text={p.name} size="clamp(40px,4.4vw,74px)" lh={0.98} delay={120} />
          <div className="fpd-meta">
            <b>{p.configs.join(" · ")}</b>
            {p.rera && <span className="sg-rera ff-m">{p.slug === "shelter-one" ? "MahaRERA" : "RERA"} {p.rera}</span>}
          </div>
          <p className="fpd-line">{p.line}</p>
          <div className="fpd-opt">
            <span className="fpd-ol">
              Address <b>{p.address}</b>
            </span>
          </div>
          <div className="fpd-opt">
            <span className="fpd-ol">
              Structure <b>{p.structure}</b>
            </span>
            <div className="fpd-fab">
              {p.configs.map((c) => (
                <Link key={c} href={`/contact?project=${encodeURIComponent(p.name)}&config=${encodeURIComponent(c)}`}>
                  {c}
                </Link>
              ))}
            </div>
          </div>
          <div className="fpd-buy" ref={buy}>
            <a className="fpd-qty sg-call" href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </a>
            <Link className="fpd-add" href={enquireHref(p)}>
              {p.stage === "delivered" ? "Enquire about resale & new homes" : "Book a site visit"}
              <i aria-hidden>→</i>
            </Link>
          </div>
          {p.brochure ? (
            <a className="fpd-samples" href={p.brochure} target="_blank" rel="noopener noreferrer">
              ⬇ Download brochure (PDF)
            </a>
          ) : p.stage === "ongoing" ? (
            <Link className="fpd-samples" href={`${enquireHref(p)}&brochure=1`}>
              ⬇ Request the brochure
            </Link>
          ) : (
            <a className="fpd-samples" href={waLink(`Hi, I'd like to know more about ${p.name}, ${p.area}.`)} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          )}
          <div className="fpd-eta">
            <i aria-hidden />
            <span>
              <b>{p.status}</b> · {p.area}, Navi Mumbai
            </span>
          </div>
          <ul className="fpd-perks">
            <li>Since 1999</li>
            <li>100% on-time possession</li>
            <li>{p.rera ? "RERA registered" : "Shelter Group"}</li>
          </ul>
          <div className="fpd-acc" id="fpd-acc">
            {sections.map((s, i) => (
              <div key={s.t} className={`fpd-ai${acc === i ? " is-open" : ""}`}>
                <button type="button" aria-expanded={acc === i} onClick={() => setAcc(acc === i ? -1 : i)}>
                  {s.t}
                  <i aria-hidden />
                </button>
                <div className="fpd-ab">
                  <div>{s.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={`fpd-bar${bar ? " is-on" : ""}`}>
        <span>
          <b>{p.name}</b>
          <i>{p.configs.join(" · ")}</i>
        </span>
        <Link href={enquireHref(p)}>Enquire</Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Amenities                                                          */
/* ------------------------------------------------------------------ */

const ICONS: [RegExp, string][] = [
  [/pool/i, "M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 M2 21c2 0 2-1.5 4-1.5S8 21 10 21s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 M8 15V5a2 2 0 0 1 4 0 M16 15V5a2 2 0 0 0-4 0 M8 8h8 M8 12h8"],
  [/gym/i, "M3 10v4 M6 7v10 M18 7v10 M21 10v4 M6 12h12"],
  [/garden|lawn|open space/i, "M12 21v-8 M12 13c-4 0-6-3-6-7 4 0 6 3 6 7z M12 13c4 0 6-3 6-7-4 0-6 3-6 7z M5 21h14"],
  [/club|indoor|games/i, "M4 20V9l8-5 8 5v11 M9 20v-6h6v6"],
  [/child|play|kids/i, "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 21l2-7h4l2 7 M7 11l5-1 5 1"],
  [/jog|track/i, "M13 4a2 2 0 1 0 0-4 M7 21l3-6 3 2v4 M10 15l1-6 4 3 3-1 M6 10l4-1"],
  [/turf|cricket|badminton|skating/i, "M5 19L19 5 M15 5h4v4 M6 6a3 3 0 1 0 0 .1"],
  [/cctv/i, "M3 7l13 5-2 4L3 11z M14 16l1 4h5 M20 16v6"],
  [/power/i, "M13 2L4 14h7l-1 8 9-12h-7z"],
  [/door|phone/i, "M6 3h12v18H6z M10 17h4 M9 7h6v6H9z"],
  [/parking/i, "M4 3h16v18H4z M9 17V7h4a3 3 0 0 1 0 6H9"],
  [/amphi|theatre/i, "M3 18c3-6 15-6 18 0 M6 14c2-3 10-3 12 0 M12 4v4"],
  [/senior/i, "M10 4a2 2 0 1 0 0 .1 M9 21l1-8-3-2 3-3 3 3 M15 12v9 M15 12l-2-1"],
];
const iconFor = (s: string) => ICONS.find(([re]) => re.test(s))?.[1] || "M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6L12 16.4 6.6 19.4l1.2-6L3.4 9.3l6-.7z";

export function Amenities({ p }: { p: Project }) {
  const { ref, on } = useSection<HTMLElement>(0.08);
  if (!p.amenities) return null;
  return (
    <section ref={ref} id="amenities" className={`os os-sec sg-amen${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <header className="sg-head">
          <div>
            <Eyebrow on={on}>Amenities</Eyebrow>
            <Heading on={on} text="Everything you need, and *more.*" size="clamp(36px,4vw,66px)" />
          </div>
          <p style={fade(on, 200)}>{p.slug === "shelter-one" ? "Resort-style amenities set amid 50% open space." : "World-class amenity spaces, with a landscaped garden on the 2nd floor podium."}</p>
        </header>
        <ul className="sg-amen-grid">
          {p.amenities.map((a, i) => (
            <li key={a} style={fade(on, 160 + i * 50, 16)}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={iconFor(a)} />
              </svg>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery with lightbox                                              */
/* ------------------------------------------------------------------ */

export function Gallery({ p }: { p: Project }) {
  const { ref, on } = useSection<HTMLElement>(0.06);
  const [open, setOpen] = useState(-1);
  const n = p.images.length;
  useEffect(() => {
    if (open < 0) return;
    const w = window as Window & { __osLenis?: { stop(): void; start(): void } };
    w.__osLenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + n) % n);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      w.__osLenis?.start();
    };
  }, [open, n]);
  if (n < 2) return null;
  return (
    <section ref={ref} id="gallery" className={`os os-sec sg-gal${on ? " is-on" : ""}`}>
      <div className="os-wrap">
        <header className="sg-head">
          <div>
            <Eyebrow on={on}>Project gallery</Eyebrow>
            <Heading on={on} text={`${p.name}, *up close.*`} size="clamp(36px,4vw,66px)" />
          </div>
          <p style={fade(on, 200)}>{n} views · tap any image to open it full screen. All images are artist impressions.</p>
        </header>
        <ul className={`sg-gal-grid sg-gal-n${Math.min(n, 9)}`}>
          {p.images.map((src, i) => (
            <li key={src} style={{ ...fade(on, 120 + i * 70, 24) } as CSSProperties}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${p.captions?.[i] || `image ${i + 1}`}`}>
                <Photo src={u(src, i === 0 ? 2400 : 1100)} alt={p.captions?.[i] || ""} />
                {p.captions?.[i] && <span className="ff-m">{p.captions[i]}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open >= 0 && (
        <div className="sg-lb" role="dialog" aria-modal="true" aria-label={p.captions?.[open] || p.name} data-lenis-prevent="">
          <button type="button" className="sg-lb-dim" aria-label="Close" onClick={() => setOpen(-1)} />
          <img src={u(p.images[open], 2400)} alt={p.captions?.[open] || p.name} />
          <div className="sg-lb-bar ff-m">
            <button type="button" onClick={() => setOpen((open - 1 + n) % n)} aria-label="Previous image">
              ←
            </button>
            <span>
              {p.captions?.[open]} · {open + 1} / {n}
            </span>
            <button type="button" onClick={() => setOpen((open + 1) % n)} aria-label="Next image">
              →
            </button>
            <button type="button" onClick={() => setOpen(-1)} aria-label="Close gallery">
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Location & connectivity                                            */
/* ------------------------------------------------------------------ */

export function Location({ p }: { p: Project }) {
  const { ref, on } = useSection<HTMLElement>(0.08);
  const [tab, setTab] = useState(0);
  if (!p.connectivity) return null;
  const g = p.connectivity[tab];
  const map = p.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
  return (
    <section ref={ref} id="location" className={`os os-sec os-dark sg-loc${on ? " is-on" : ""}`}>
      <div className="os-wrap sg-loc-in">
        <div className="sg-loc-l">
          <Eyebrow on={on}>Location & connectivity</Eyebrow>
          <Heading on={on} text={p.slug === "shelter-one" ? "Unmatched *connectivity* in Navi Mumbai." : "Perfectly *connected.*"} size="clamp(36px,4vw,66px)" />
          <p style={fade(on, 200)}>{p.address}</p>
          <div style={fade(on, 300)}>
            <Btn href={map} label="Open in Google Maps" kind="ghost" />
          </div>
        </div>
        <div className="sg-loc-r" style={fade(on, 260)}>
          <div className="sg-loc-tabs" role="tablist" aria-label="Nearby">
            {p.connectivity.map((c, i) => (
              <button key={c.g} type="button" role="tab" aria-selected={i === tab} className={i === tab ? "is-on" : undefined} onClick={() => setTab(i)}>
                {c.g}
              </button>
            ))}
          </div>
          <ul className="sg-loc-list" key={g.g}>
            {g.items.map(([k, v], i) => (
              <li key={k} style={{ animationDelay: `${i * 60}ms` }}>
                <span>{k}</span>
                <i aria-hidden />
                <b className="ff-d">{v}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Brochure + RERA                                                    */
/* ------------------------------------------------------------------ */

export function Brochure({ p }: { p: Project }) {
  const { ref, on } = useSection<HTMLElement>(0.08);
  if (p.stage === "delivered") return null;
  return (
    <section ref={ref} id="brochure" className={`os os-sec sg-bro${on ? " is-on" : ""}`}>
      <div className="os-wrap sg-bro-in">
        <div className="sg-bro-card">
          <Photo src={u(p.images[p.images.length > 2 ? 2 : 0], 1100)} alt="" />
          <div className="sg-bro-tx">
            <Eyebrow on={on}>Free download</Eyebrow>
            <Heading on={on} text="Get the official project *brochure.*" size="clamp(32px,3.4vw,54px)" />
            <p style={fade(on, 200)}>Floor plans, specifications, location map, pricing guide and all project details — in one PDF.</p>
            <ul style={fade(on, 260)}>
              {["Building renders & floor plans", "Project specifications", "Location map & connectivity", "Amenities detail"].map((t) => (
                <li key={t}>
                  <i aria-hidden>✓</i>
                  {t}
                </li>
              ))}
            </ul>
            <div className="sg-bro-btns" style={fade(on, 320)}>
              {p.brochure ? <Btn href={p.brochure} label="Download brochure" kind="solid" /> : <Btn href={`${enquireHref(p)}&brochure=1`} label="Request brochure" kind="solid" />}
              <Btn href={enquireHref(p)} label="Book a site visit" kind="ghost" />
            </div>
          </div>
        </div>
        {p.rera && (
          <aside className="sg-rera-card" style={fade(on, 300)}>
            <span className="ff-m">{p.slug === "shelter-one" ? "MahaRERA registered" : "RERA registered"}</span>
            <strong className="ff-d">{p.name}</strong>
            <p>Registered & approved</p>
            <b className="ff-m">{p.rera}</b>
            {p.slug === "shelter-one" && <img src="/images/rera-qr.webp" alt="QR code to verify Shelter One on the MahaRERA portal" width={132} height={131} />}
            <a href="https://maharerait.mahaonline.gov.in" target="_blank" rel="noopener noreferrer">
              Verify on maharerait.mahaonline.gov.in
              <Arrow s={12} />
            </a>
          </aside>
        )}
      </div>
    </section>
  );
}

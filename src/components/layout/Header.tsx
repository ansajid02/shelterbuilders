"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SITE, areas, byArea, getProject } from "@/lib/data";
import { u } from "@/lib/images";
import { Arrow } from "@/components/ui/core";
import { Logo } from "./Logo";

const Close = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const PhoneIc = ({ s = 17 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export function Header() {
  const path = usePathname() || "/";
  const [top, setTop] = useState(true);
  const [hid, setHid] = useState(false);
  const [ann, setAnn] = useState(0);
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeT = useRef(0);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const one = getProject("shelter-one")!;

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(t);
  }, []);

  // Close panels on navigation.
  useEffect(() => {
    const t = window.setTimeout(() => {
      setMenu(false);
      setMega(false);
    }, 0);
    return () => window.clearTimeout(t);
  }, [path]);

  // Announcement collapse + hide-on-scroll-down.
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setTop(y < 30);
      if (Math.abs(y - last) > 6) {
        setHid(y > last && y > 220);
        last = y;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setAnn((n) => (n + 1) % SITE.announcements.length), 4200);
    return () => window.clearInterval(t);
  }, []);

  // Scroll lock, focus and keyboard handling for the menu sheet
  useEffect(() => {
    const w = window as Window & { __osLenis?: { stop(): void; start(): void } };
    const html = document.documentElement;
    if (!menu) {
      html.style.overflow = "";
      w.__osLenis?.start();
      return;
    }
    html.style.overflow = "hidden";
    w.__osLenis?.stop();
    const f = window.setTimeout(() => {
      const el = sheet.current?.querySelector<HTMLElement>("[data-autofocus]") || sheet.current?.querySelector<HTMLElement>("a,button");
      el?.focus();
    }, 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && sheet.current) {
        const els = Array.from(sheet.current.querySelectorAll<HTMLElement>("a[href],button")).filter((x) => x.offsetParent !== null);
        if (!els.length) return;
        const a = els[0];
        const b = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(f);
      window.removeEventListener("keydown", key);
    };
  }, [menu]);

  const open = (e?: React.MouseEvent<HTMLElement>) => {
    opener.current = e?.currentTarget ?? null;
    setMega(false);
    setMenu(true);
  };
  function close() {
    setMenu(false);
    window.setTimeout(() => opener.current?.focus(), 30);
  }

  const megaIn = () => {
    window.clearTimeout(closeT.current);
    setMega(true);
  };
  const megaOut = () => {
    window.clearTimeout(closeT.current);
    closeT.current = window.setTimeout(() => setMega(false), 160);
  };

  const isCur = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  const curNav = (h: string) => isCur(h) && !SITE.nav.some((n) => n.href !== h && n.href.startsWith(h + "/") && isCur(n.href));

  const popup = menu ? (
    <div className="os oshp oshp-is-menu" ref={sheet} role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" className="oshp-dim" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="oshp-sheet oshp-menu">
        <header className="oshp-bh">
          <Link href="/" className="oshp-brand" aria-label={SITE.name}>
            <Logo />
          </Link>
          <button type="button" className="oshp-x" onClick={close} aria-label="Close menu" data-autofocus>
            <Close />
          </button>
        </header>
        <div className="oshp-tiles">
          {areas.map((a, i) => (
            <Link key={a.slug} href={`/projects?area=${a.slug}`} style={{ animationDelay: `${80 + i * 60}ms` }}>
              <img src={u(a.img, 420)} alt="" />
              <b>{a.name}</b>
            </Link>
          ))}
        </div>
        <nav className="oshp-links">
          {[{ label: "Home", href: "/" }, ...SITE.nav].map((n, i) => (
            <Link key={n.href} href={n.href} className={`ff-d${curNav(n.href) ? " is-cur" : ""}`} style={{ animationDelay: `${200 + i * 55}ms` }}>
              {n.label}
              <Arrow s={18} />
            </Link>
          ))}
        </nav>
        <div className="oshp-meta ff-m">
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={SITE.phone2Href}>{SITE.phone2}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <header className={`os oshd${top ? " is-top" : ""}${hid && !mega && !menu ? " is-hid" : ""}${mega ? " is-mega" : ""}`}>
      <a className="oshd-skip ff-m" href="#content">
        Skip to content
      </a>
      <div className="oshd-fix">
        <div className="oshd-ann" aria-live="off">
          <div className="oshd-annin">
            <span />
            <p className="oshd-roll ff-m">
              {SITE.announcements.map((a, i) => (
                <span key={a} className={i === ann ? "is-on" : undefined} aria-hidden={i !== ann}>
                  {a}
                </span>
              ))}
            </p>
            <span className="oshd-al ff-m">
              <a href={SITE.phoneHref}>Call</a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <Link href="/faq">Help</Link>
            </span>
          </div>
        </div>
        <div className="oshd-wrap" onMouseLeave={megaOut}>
          <div className="oshd-bar">
            <Link href="/" className="oshd-brand" aria-label={`${SITE.name} — home`}>
              <Logo />
            </Link>
            <nav className="oshd-links" aria-label="Main">
              {SITE.nav.map((n) =>
                n.mega ? (
                  <Link key={n.href} href={n.href} className={`has-mega${curNav(n.href) ? " is-cur" : ""}`} aria-expanded={mega} onMouseEnter={megaIn} onFocus={megaIn}>
                    {n.label}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </Link>
                ) : (
                  <Link key={n.href} href={n.href} className={curNav(n.href) ? "is-cur" : undefined} onMouseEnter={megaOut}>
                    {n.label}
                  </Link>
                )
              )}
            </nav>
            <div className="oshd-act">
              <a className="oshd-ic" aria-label={`Call ${SITE.phone}`} href={SITE.phoneHref}>
                <PhoneIc />
                <span className="ff-m">Call</span>
              </a>
              <Link className="oshd-bag" href="/contact">
                <span>Enquire</span>
                <b aria-hidden>
                  <Arrow s={13} />
                </b>
              </Link>
              <button type="button" className="oshd-burger" aria-label="Menu" aria-expanded={menu} onClick={(e) => open(e)}>
                <i />
                <i />
              </button>
            </div>
          </div>
          <div className="oshd-mega" aria-hidden={!mega} onMouseEnter={megaIn}>
            <div className="oshd-mtiles">
              {areas.map((a, i) => (
                <Link key={a.slug} href={`/projects?area=${a.slug}`} tabIndex={mega ? 0 : -1} style={{ transitionDelay: mega ? `${60 + i * 50}ms` : "0ms" }}>
                  <span className="oshd-mph">
                    <img src={u(a.img, 420)} alt="" />
                  </span>
                  <b>{a.name}</b>
                  <i className="ff-m">{byArea(a).length} projects</i>
                </Link>
              ))}
            </div>
            <div className="oshd-mside">
              <p className="ff-m">{SITE.megaNote}</p>
              <ul>
                {SITE.megaLinks.map((l) => (
                  <li key={l.label}>
                    {l.href.endsWith(".pdf") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" tabIndex={mega ? 0 : -1}>
                        {l.label}
                        <Arrow s={13} />
                      </a>
                    ) : (
                      <Link href={l.href} tabIndex={mega ? 0 : -1}>
                        {l.label}
                        <Arrow s={13} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <Link className="oshd-new" href={`/projects/${one.slug}`} tabIndex={mega ? 0 : -1}>
                <img src={u(one.images[0], 160)} alt="" />
                <span>
                  <em className="ff-m">New launch</em>
                  <b>{one.name}</b>
                  <i>{one.configs.join(" & ")} · Taloja</i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {mounted && popup ? createPortal(popup, document.body) : null}
    </header>
  );
}

"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

type LenisWin = Window & { __osLenis?: Lenis };

const DUR = 0.75;
// No intro animation: the doors stay hidden (fpt-idle) until the first internal navigation. // seconds the doors take to close/open (reference: 0.75s, cubic-bezier(.76,0,.24,1))

/** "/collections/storage" → "Storage"; "/" → "Home" (same rule as the reference). */
function pageName(pathname: string) {
  const t = pathname.replace(/\/+$/, "");
  if (!t) return "Home";
  return decodeURIComponent(t.split("/").pop() || "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Site-wide behaviour:
 *  - Lenis smooth scrolling (lerp .1, like the reference's FuSmooth)
 *  - magnetic buttons ([data-mag], 150px radius, 9px max pull)
 *  - the "showroom doors" page transition: two ink panels slide shut from the
 *    sides with a brass seam, the destination's name rises in, the route swaps
 *    behind the closed doors and they slide open again on the new page.
 */
export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pending = useRef(false);
  const [name, setName] = useState("");

  // Smooth scroll
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -72 } });
    (window as LenisWin).__osLenis = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete (window as LenisWin).__osLenis;
    };
  }, []);

  // Magnetic pull on [data-mag]
  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let raf = 0;
    let ev: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      document.querySelectorAll<HTMLElement>("[data-mag]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const dx = ev!.clientX - (r.left + r.width / 2);
        const dy = ev!.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy);
        const f = d < 150 ? (1 - d / 150) * 9 : 0;
        el.style.setProperty("--mx", `${(dx / (d || 1)) * f}px`);
        el.style.setProperty("--my", `${(dy / (d || 1)) * f}px`);
      });
    };
    const move = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  // New route committed → jump to top and open the doors.
  useLayoutEffect(() => {
    const el = overlay.current;
    if (!pending.current || !el) return;
    pending.current = false;
    const w = window as LenisWin;
    if (w.__osLenis) w.__osLenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    el.classList.remove("fpt-leave", "fpt-on");
    el.style.pointerEvents = "none";
    void el.offsetWidth;
    el.classList.add("fpt-enter");
    busy.current = false;
  }, [pathname]);

  // Intercept internal link clicks.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.closest("[data-fpt-skip]")) return;
      let url: URL;
      try {
        url = new URL(a.href, location.href);
      } catch {
        return;
      }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page / hash links
      e.preventDefault();
      if (busy.current) return;
      const target = url.pathname + url.search + url.hash;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const el = overlay.current;
      if (reduce || !el) {
        router.push(target);
        return;
      }
      busy.current = true;
      setName(pageName(url.pathname));
      el.classList.remove("fpt-enter", "fpt-idle");
      el.classList.add("fpt-leave");
      el.style.pointerEvents = "auto";
      void el.offsetWidth;
      // Timers rather than rAF chains: never rely on rAF while a route swap is pending.
      window.setTimeout(() => el.classList.add("fpt-on"), 20);
      window.setTimeout(() => {
        pending.current = true;
        router.push(target, { scroll: false });
        // Safety: if the route never commits (same path etc.), reopen anyway.
        window.setTimeout(() => {
          if (pending.current) {
            pending.current = false;
            el.classList.remove("fpt-leave", "fpt-on");
            el.style.pointerEvents = "none";
            void el.offsetWidth;
            el.classList.add("fpt-enter");
            busy.current = false;
          }
        }, 4000);
      }, DUR * 1000 + 380);
    };
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted || !overlay.current) return;
      busy.current = false;
      overlay.current.classList.remove("fpt-leave", "fpt-on");
      overlay.current.style.pointerEvents = "none";
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", onShow);
    };
  }, [router]);

  // Prefetch internal links on hover so the swap behind the doors is instant.
  useEffect(() => {
    const over = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='/']") as HTMLAnchorElement | null;
      if (a) router.prefetch(a.getAttribute("href")!);
    };
    document.addEventListener("pointerover", over, { passive: true });
    return () => document.removeEventListener("pointerover", over);
  }, [router]);

  return (
    <>
      {children}
      <div ref={overlay} className="fpt fpt-idle" aria-hidden style={{ ["--d" as string]: `${DUR}s` }}>
        <div className="fpt-door fpt-l" />
        <div className="fpt-door fpt-r" />
        <i className="fpt-seam" />
        <div className="fpt-mid">
          <span className="fpt-k ff-m">Opening</span>
          <span className="fpt-n ff-d">
            <b>{name}</b>
          </span>
        </div>
      </div>
    </>
  );
}

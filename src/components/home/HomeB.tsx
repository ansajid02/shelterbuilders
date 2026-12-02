"use client";

import { useState, type CSSProperties } from "react";
import { Btn, Eyebrow, Heading, fade, useSection, Photo } from "@/components/ui/core";
import { faqs, getProject, SITE } from "@/lib/data";
import { IMG, u } from "@/lib/images";

/* ------------------------------------------------------------------ */
/*  Curtain — two diagonal panels part to reveal the podium garden     */
/* ------------------------------------------------------------------ */

export function Curtain() {
  const { ref, on } = useSection<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`os os-sec osk${on ? " is-on" : ""}`} style={{ ["--len" as string]: "280vh" } as CSSProperties}>
      <div className="osk-stage">
        <div className="osk-bg">
          <Photo src={u(IMG.pool, 2400)} alt="The swimming pool and landscaped podium at Shelter One" style={{ objectPosition: "50% 60%" }} />
        </div>
        <div className="osk-h osk-hl" aria-hidden>
          <div className="osk-c osk-cl">
            <div className="osk-wl">
              <span className="osk-eb">
                <i />
                Amenities
              </span>
              <span className="osk-big ff-d">Step</span>
              <span className="osk-big ff-d">into the</span>
            </div>
          </div>
        </div>
        <div className="osk-h osk-hr" aria-hidden>
          <div className="osk-c osk-cr">
            <div className="osk-wr">
              <span className="osk-big osk-it ff-d">resort.</span>
            </div>
          </div>
        </div>
        <div className="osk-card">
          <Eyebrow on={on}>Shelter One</Eyebrow>
          <Heading on={on} text="Resort-style living on *50%* open space." size="clamp(32px,3.2vw,52px)" />
          <p style={fade(on, 260)}>Swimming pool and kids pool, gymnasium, club house, jogging track, multi-turf and a landscaped podium garden — all within your own address.</p>
          <div style={fade(on, 380)}>
            <Btn href="/projects/shelter-one#amenities" label="See all amenities" kind="solid" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Sheets — a pile of project sheets flicked away while pinned        */
/* ------------------------------------------------------------------ */

const R0 = ["0deg", "2.4deg", "-3.8deg"];
const SHEETS = ["shelter-one", "shelter-riverside", "shelter-park"];

export function Sheets({ eyebrow = "Portfolio", title = "Three addresses, one *standard.*" }: { eyebrow?: string; title?: string }) {
  const { ref, on } = useSection<HTMLElement>(0.05);
  const list = SHEETS.map((s) => getProject(s)!);
  return (
    <section ref={ref} className={`os os-sec ost${on ? " is-on" : ""}`} style={{ ["--len" as string]: "300vh", ["--m" as string]: 2.326 } as CSSProperties}>
      <div className="ost-stage">
        <span className="ost-back ff-d" aria-hidden>
          Shelter
        </span>
        <header className="os-wrap ost-head">
          <Eyebrow on={on}>{eyebrow}</Eyebrow>
          <Heading on={on} text={title} size="clamp(34px,3.6vw,60px)" />
        </header>
        <div className="ost-pile">
          {list.map((r, k) => (
            <article key={r.slug} className={`ost-sheet${k === list.length - 1 ? " is-last" : ""}`} style={{ ["--k" as string]: k, ["--r0" as string]: R0[k], zIndex: list.length - k } as CSSProperties}>
              <div className="ost-ph">
                <Photo src={u(r.images[0], 1400)} alt={r.name} />
              </div>
              <div className="ost-tx">
                <span className="ost-cat">
                  {r.area} · {r.status}
                </span>
                <h3>{r.name}</h3>
                <p className="ost-line">{r.line}</p>
                <p className="ost-desc">{r.address}</p>
                <div className="ost-list">
                  <span>Highlights</span>
                  <ol>
                    {r.points.map((pc, i) => (
                      <li key={pc}>
                        <i>{i + 1}</i>
                        {pc}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="ost-foot">
                  <div>
                    <span>Configurations</span>
                    <b>{r.configs.filter((c) => c !== "Shops").join(" · ")}</b>
                    <em>{r.structure}</em>
                  </div>
                  <Btn href={`/projects/${r.slug}`} label="View project" kind="solid" />
                </div>
              </div>
              <footer className="ost-pg ff-m">
                <span>{SITE.name} — since {SITE.since}</span>
                <span>
                  p. 0{k + 1} / 0{list.length}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Split — Shelter One by day / after dark, with a gold seam          */
/* ------------------------------------------------------------------ */

const CONN: [string, string][] = [
  ["Taloja Railway Stn", "5 min"],
  ["Pendhar Metro (Ph-II)", "Walking"],
  ["NH48 Highway", "3 min"],
  ["Navi Mumbai Airport", "20 min"],
];

export function Split() {
  const { ref, on } = useSection<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`os os-sec osz${on ? " is-on" : ""}`} style={{ ["--len" as string]: "240vh", ["--sl" as string]: "16%" } as CSSProperties}>
      <div className="osz-stage">
        <div className="osz-a">
          <Photo src={u(IMG.day, 2400)} alt="Shelter One by day" style={{ objectPosition: "35% 50%" }} />
          <span className="osz-lab osz-la ff-d" aria-hidden>
            By day
          </span>
        </div>
        <div className="osz-b">
          <Photo src={u(IMG.evening, 2400)} alt="Shelter One in the evening" style={{ objectPosition: "35% 50%" }} />
          <span className="osz-lab osz-lb ff-d" aria-hidden>
            After dark
          </span>
        </div>
        <div className="osz-seam" aria-hidden />
        <div className="os-wrap osz-in">
          <div className="osz-card">
            <Eyebrow on={on}>Location</Eyebrow>
            <Heading on={on} text="Unmatched *connectivity* in Navi Mumbai." size="clamp(34px,3.4vw,56px)" />
            <p style={fade(on, 240)}>Shelter One sits near the metro, the expressway and the upcoming international airport.</p>
            <ul>
              {CONN.map(([k, v], i) => (
                <li key={k} style={fade(on, 320 + i * 90)}>
                  <b>{k}</b>
                  <span>Taloja Phase 2</span>
                  <em>{v}</em>
                </li>
              ))}
            </ul>
            <div style={fade(on, 680)}>
              <Btn href="/contact" label="Book a site visit" kind="solid" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Help — sticky contact card + FAQ accordion                         */
/* ------------------------------------------------------------------ */

const HELP = [0, 1, 2, 4, 6, 7, 8, 9];

export function Help() {
  const { ref, on } = useSection<HTMLElement>();
  const [open, setOpen] = useState(0);
  return (
    <section ref={ref} className={`os os-sec osl${on ? " is-on" : ""}`}>
      <div className="os-wrap osl-in">
        <aside className="osl-side">
          <div className="osl-hd">
            <Eyebrow on={on}>Worth knowing</Eyebrow>
            <Heading on={on} text="Possession, RERA and the *fine* print." />
          </div>
          <div className="osl-card" style={fade(on, 300)}>
            <span className="osl-ph">
              <Photo src={u(IMG.gazebo, 900)} alt="" />
            </span>
            <strong>Still deciding?</strong>
            <p>Tell us what you are looking for. Our team will call you back and arrange a site visit.</p>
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
          </div>
        </aside>
        <div className="osl-list">
          {HELP.map((fi, i) => {
            const f = faqs[fi];
            const isOpen = open === i;
            return (
              <div key={f.q} className={`osl-q${isOpen ? " is-open" : ""}`} style={{ ["--d" as string]: `${140 + i * 70}ms` } as CSSProperties}>
                <button type="button" aria-expanded={isOpen} aria-controls={`osl-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <i aria-hidden />
                </button>
                <div className="osl-a" id={`osl-a-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Arrow, Eyebrow, Heading, fade, useSection } from "@/components/ui/core";
import { enquiry, SITE, waLink } from "@/lib/data";

type Vals = { name: string; mobile: string; project: string; config: string; budget: string; timeline: string };

const STEPS = [
  { k: "Your details", t: "Let’s start with your *details.*" },
  { k: "Project", t: "Which project *interests* you?" },
  { k: "Budget", t: "What’s your budget *range?*" },
  { k: "Timeline", t: "When are you looking to *buy?*" },
];

function Pills({ label, opts, value, onPick }: { label: string; opts: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <fieldset className="ffm-topics">
      <legend>{label}</legend>
      {opts.map((t) => (
        <button key={t} type="button" aria-pressed={value === t} className={value === t ? "is-on" : undefined} onClick={() => onPick(t)}>
          {t}
        </button>
      ))}
    </fieldset>
  );
}

/** The four-step enquiry from the current Shelter site, in the template's form style. */
export function Enquiry() {
  const { ref, on } = useSection<HTMLElement>(0.05);
  const params = useSearchParams();
  const qp = params.get("project") || "";
  const qc = params.get("config") || "";
  const wantsBrochure = params.get("brochure") === "1";
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Vals>({
    name: "",
    mobile: "",
    project: enquiry.projects.includes(qp) ? qp : "",
    config: enquiry.configs.includes(qc) ? qc : "",
    budget: "",
    timeline: "",
  });
  const [errs, setErrs] = useState<Partial<Record<keyof Vals, string>>>({});
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const other = qp && !enquiry.projects.includes(qp) ? qp : "";

  const set = (k: keyof Vals, x: string) => {
    setV((s) => ({ ...s, [k]: x }));
    if (errs[k]) setErrs((s) => ({ ...s, [k]: "" }));
  };

  const check = (i: number) => {
    const e: Partial<Record<keyof Vals, string>> = {};
    if (i === 0) {
      if (!v.name.trim()) e.name = "Please enter your full name";
      if (!/^[6-9]\d{9}$/.test(v.mobile.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))) e.mobile = "Please enter a valid 10-digit number";
    }
    if (i === 1) {
      if (!v.project) e.project = "Please pick a project";
      if (!v.config) e.config = "Please pick a configuration";
    }
    if (i === 2 && !v.budget) e.budget = "Please pick a budget range";
    if (i === 3 && !v.timeline) e.timeline = "Please pick a timeline";
    setErrs(e);
    return !Object.keys(e).length;
  };

  const next = (e?: FormEvent) => {
    e?.preventDefault();
    if (!check(step)) {
      if (step === 0) document.querySelector<HTMLInputElement>(`.sg-enq [name="${!v.name.trim() ? "name" : "mobile"}"]`)?.focus();
      return;
    }
    if (step < 3) return setStep(step + 1);
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setOk(true);
    }, 900);
  };

  const summary = `Hi, I just filled the enquiry form on your website.\nName: ${v.name}\nMobile: ${v.mobile}\nProject: ${other || v.project}\nConfiguration: ${v.config}\nBudget: ${v.budget}\nTimeline: ${v.timeline}${wantsBrochure ? "\nPlease share the brochure." : ""}`;

  const field = (k: "name" | "mobile", label: string, type: string, auto: string) => (
    <label className={`ffm-f${v[k] ? " has-v" : ""}${errs[k] ? " has-e" : ""}`}>
      <span className="ffm-box">
        <input name={k} type={type} inputMode={k === "mobile" ? "numeric" : undefined} maxLength={k === "mobile" ? 14 : 80} autoComplete={auto} value={v[k]} aria-invalid={!!errs[k]} onChange={(e) => set(k, e.target.value)} />
        <span className="ffm-lab">{label}</span>
        <i aria-hidden />
      </span>
      {errs[k] && <em role="alert">{errs[k]}</em>}
    </label>
  );

  return (
    <section ref={ref} className={`os os-sec ffm sg-enq${on ? " is-on" : ""}`} id="enquiry">
      <div className="os-wrap ffm-in">
        <div className="ffm-card">
          {ok ? (
            <div className="ffm-ok" role="status">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="32" cy="32" r="29" pathLength={1} />
                <path d="M20 33l8 8 16-17" pathLength={1} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <strong>Thank you, {v.name.trim().split(" ")[0]}!</strong>
              <p>Our team will call you shortly. Meanwhile, you can reach us directly:</p>
              <div className="sg-ok-btns">
                <a className="sg-okb" href={SITE.phoneHref}>
                  Call now
                </a>
                <a className="sg-okb is-wa" href={waLink(summary)} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOk(false);
                  setStep(0);
                  setV({ name: "", mobile: "", project: "", config: "", budget: "", timeline: "" });
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <Eyebrow on={on}>{wantsBrochure ? "Request the brochure" : "Get in touch · find your perfect home"}</Eyebrow>
              <ol className="sg-steps" aria-label="Progress">
                {STEPS.map((s, i) => (
                  <li key={s.k} className={i === step ? "is-on" : i < step ? "is-done" : undefined} aria-current={i === step ? "step" : undefined}>
                    <button type="button" disabled={i > step} onClick={() => setStep(i)}>
                      <b>{i < step ? "✓" : i + 1}</b>
                      <span>{s.k}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="sg-step-k ff-m">
                Step {step + 1} of {STEPS.length}
              </p>
              <Heading key={step} on={on} text={STEPS[step].t} size="clamp(32px,3.4vw,54px)" />
              <div className="sg-step" key={`s${step}`}>
                {step === 0 && (
                  <div className="ffm-grid">
                    {field("name", "Full name", "text", "name")}
                    {field("mobile", "Mobile number", "tel", "tel")}
                  </div>
                )}
                {step === 1 && (
                  <>
                    {other && <p className="sg-note">You’re enquiring about {other}. Pick the closest option below, or “Not Sure Yet”.</p>}
                    <Pills label="Project" opts={enquiry.projects} value={v.project} onPick={(x) => set("project", x)} />
                    {errs.project && <em className="sg-err" role="alert">{errs.project}</em>}
                    <Pills label="Configuration" opts={enquiry.configs} value={v.config} onPick={(x) => set("config", x)} />
                    {errs.config && <em className="sg-err" role="alert">{errs.config}</em>}
                  </>
                )}
                {step === 2 && (
                  <>
                    <Pills label="Budget" opts={enquiry.budgets} value={v.budget} onPick={(x) => set("budget", x)} />
                    {errs.budget && <em className="sg-err" role="alert">{errs.budget}</em>}
                  </>
                )}
                {step === 3 && (
                  <>
                    <Pills label="Timeline" opts={enquiry.timelines} value={v.timeline} onPick={(x) => set("timeline", x)} />
                    {errs.timeline && <em className="sg-err" role="alert">{errs.timeline}</em>}
                  </>
                )}
              </div>
              <div className="ffm-foot">
                {step > 0 && (
                  <button type="button" className="sg-back" onClick={() => setStep(step - 1)}>
                    ← Back
                  </button>
                )}
                <button type="submit" className="ffm-send" disabled={busy}>
                  <span>{busy ? "Sending…" : step < 3 ? "Continue" : "Submit enquiry"}</span>
                  <i aria-hidden>
                    <Arrow s={15} />
                  </i>
                </button>
              </div>
            </form>
          )}
        </div>
        <aside className="ffm-side" style={fade(on, 200)}>
          <strong>Other ways to reach us</strong>
          <ul className="ffm-perks">
            {["Book a site visit at Shelter One or Riverside", "Get floor plans, pricing and the brochure", "Chat with our sales team on WhatsApp"].map((p) => (
              <li key={p}>
                <i aria-hidden>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </i>
                {p}
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
                <br />
                <a href={SITE.phone2Href}>{SITE.phone2}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  Chat now
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>{SITE.city}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

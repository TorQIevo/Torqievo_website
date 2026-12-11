"use client";

import { track } from "@/lib/track";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { businessTypes, planOptions, timelines } from "@/lib/plans";
import { callbackTimes, whatsappLink } from "@/lib/site";
import { loadContact, saveContact } from "@/lib/remember";
import { IconCheck, IconClose, IconWhatsApp } from "./Icons";

type Open = (planName: string) => void;
const Ctx = createContext<Open>(() => {});

/** Opens the "Get started" pop-up for a plan. */
export const usePlanRequest = () => useContext(Ctx);

export function PlanRequestProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlan] = useState<string | null>(null);
  const open = useCallback<Open>((planName) => setPlan(planName), []);
  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {plan && <PlanModal key="plan-modal" plan={plan} onClose={() => setPlan(null)} />}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

type Lenis = { stop(): void; start(): void };

function PlanModal({ plan: initialPlan, onClose }: { plan: string; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [plan, setPlan] = useState(initialPlan);
  const [state, setState] = useState<{ status: "idle" | "sending" | "done" | "error"; message?: string }>({ status: "idle" });
  const [remembered] = useState(() => (typeof window === "undefined" ? {} : loadContact()));
  const started = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const selected = planOptions.find((p) => p.name === plan) ?? planOptions[0];

  // Lock background scroll, close on Escape, focus the dialog.
  useEffect(() => {
    started.current = Date.now();
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type: "plan",
          plan,
          page: window.location.pathname,
          elapsed: Date.now() - started.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        saveContact(data);
        setState({ status: "done" });
        track("generate_lead", { form: "plan" });
      } else setState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "You seem to be offline. Please check your connection and try again." });
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <m.div
        className="absolute inset-0 bg-midnight/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <m.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="plan-title"
        data-lenis-prevent
        initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
        className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-lavender/15 bg-gradient-to-b from-[#1a0f3d] to-midnight shadow-[0_-20px_80px_-20px_rgb(106_47_200/0.6)] outline-none sm:max-w-2xl sm:rounded-[1.75rem]"
      >
        {/* Header */}
        <div className="relative shrink-0 border-b border-lavender/10 px-5 pb-4 pt-3 sm:px-7 sm:pt-6">
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/15 sm:hidden" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-ring absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-lavender/15 text-lavender hover:text-white"
          >
            <IconClose className="size-5" />
          </button>
          <p className="eyebrow">Get started</p>
          <h2 id="plan-title" className="mt-1 pr-12 font-display text-xl font-semibold text-white sm:text-2xl">
            {selected.name}
          </h2>
          <p className="mt-1 text-sm text-lavender/70">
            {selected.category} · <span className="text-lavender">Free, no-obligation quotation</span>
          </p>
        </div>

        {state.status === "done" ? (
          <div className="overflow-y-auto px-5 py-10 text-center sm:px-7" role="status">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-400/15 text-green-300">
              <IconCheck className="size-8" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-white">Request received!</h3>
            <p className="mx-auto mt-2 max-w-sm text-lavender/70">
              Thanks for choosing TORQIEVO. We&apos;ll contact you soon to understand your needs and prepare a clear, itemised quotation.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 xs:flex-row">
              <a
                href={whatsappLink(`Hi TORQIEVO, I just requested "${selected.name}" on your website.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <IconWhatsApp className="size-4" /> Follow up on WhatsApp
              </a>
              <button type="button" onClick={onClose} className="btn btn-ghost">
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <L label="Plan">
                <select className="field" value={plan} onChange={(e) => setPlan(e.target.value)} name="plan_display">
                  {["Package", "Maintenance"].map((cat) => (
                    <optgroup key={cat} label={cat}>
                      {planOptions
                        .filter((p) => p.category === cat)
                        .map((p) => (
                          <option key={p.name} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </L>

              <div className="grid gap-4 sm:grid-cols-2">
                <L label="Your name">
                  <input className="field" name="name" required minLength={2} maxLength={80} autoComplete="name" defaultValue={remembered.name} placeholder="Full name" />
                </L>
                <L label="Phone / WhatsApp">
                  <input className="field" name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9][0-9\s\-]{6,18}" defaultValue={remembered.phone} placeholder="+91 98765 43210" />
                </L>
                <L label="Email">
                  <input className="field" name="email" required type="email" inputMode="email" autoComplete="email" defaultValue={remembered.email} placeholder="you@business.com" />
                </L>
                <L label="Business name" hint="(optional)">
                  <input className="field" name="business" maxLength={120} autoComplete="organization" defaultValue={remembered.business} placeholder="Your business" />
                </L>
                <L label="Type of business">
                  <select className="field" name="businessType" defaultValue="" required>
                    <option value="" disabled>
                      Choose one
                    </option>
                    {businessTypes.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </L>
                <L label="City / Town">
                  <input className="field" name="city" maxLength={80} autoComplete="address-level2" defaultValue={remembered.city} placeholder="E.g. Palakkad" />
                </L>
                <L label="When do you want to start?">
                  <select className="field" name="timeline" defaultValue={timelines[1]}>
                    {timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </L>
                <L label="Best time to contact you">
                  <select className="field" name="time" defaultValue={callbackTimes[3]}>
                    {callbackTimes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </L>
              </div>

              <L label="Anything else you need?" hint="(optional)">
                <input className="field" name="extras" maxLength={500} placeholder="E.g. domain setup, logo, payment gateway, WhatsApp updates…" />
              </L>

              <L label="Tell us about your requirements" hint="(optional)">
                <textarea className="field min-h-24 resize-y" name="notes" maxLength={1500} placeholder="Features you need, examples you like, or questions for us…" />
              </L>

              {state.status === "error" && (
                <p role="alert" className="rounded-2xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
                  {state.message}{" "}
                  <a className="underline underline-offset-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>
                </p>
              )}
            </div>

            <div className="shrink-0 border-t border-lavender/10 bg-midnight/80 px-5 pb-[calc(1rem+var(--safe-bottom))] pt-3 sm:px-7 sm:pb-5">
              <button type="submit" className="btn btn-primary w-full" disabled={state.status === "sending"}>
                {state.status === "sending" ? "Sending…" : "Request my quotation"}
              </button>
              <p className="mt-2 text-center text-[0.7rem] text-lavender/45">
                No payment now. We&apos;ll confirm everything in writing first. See our{" "}
                <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
              </p>
            </div>
          </form>
        )}
      </m.div>
    </div>
  );
}

function L({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-lavender/85">
        {label} {hint && <span className="font-normal text-lavender/45">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

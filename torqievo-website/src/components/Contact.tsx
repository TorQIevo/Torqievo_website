"use client";

import { track } from "@/lib/track";
import { useEffect, useRef, useState } from "react";
import { callbackTimes, serviceOptions, site, whatsappLink } from "@/lib/site";
import { businessTypes } from "@/lib/plans";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { loadContact, saveContact } from "@/lib/remember";
import { IconCheck, IconClock, IconMail, IconPhone, IconPin, IconWhatsApp } from "./Icons";

type Mode = "enquiry" | "callback";
type State = { status: "idle" | "sending" | "done" | "error"; message?: string; id?: string };

export function Contact() {
  const [mode, setMode] = useState<Mode>("enquiry");
  const [service, setService] = useState("");

  // Package buttons in the pricing section pre-select the service.
  useEffect(() => {
    const onChoose = (e: Event) => {
      setMode("enquiry");
      setService((e as CustomEvent<string>).detail);
    };
    window.addEventListener("tq:choose-service", onChoose);
    return () => window.removeEventListener("tq:choose-service", onChoose);
  }, []);

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute bottom-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-royal/20 blur-[140px]" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 [&>*]:min-w-0">
        <div>
          <SectionHeading
            eyebrow="Start a project"
            title={
              <>
                Let&apos;s build your <span className="text-gradient">solution</span>
              </>
            }
            intro="Tell us about your idea or the problem you want to solve. We'll reply within one working day with next steps and a free consultation."
          />
          <Reveal delay={0.1} className="mt-8 grid gap-3">
            <ContactRow icon={<IconWhatsApp className="size-5" />} label="WhatsApp" value="Chat with us now" href={whatsappLink()} external />
            <ContactRow icon={<IconPhone className="size-5" />} label="Call" value={site.phone} href={site.phoneHref} />
            <ContactRow icon={<IconMail className="size-5" />} label="Email" value={site.email} href={`mailto:${site.email}`} />
            <ContactRow icon={<IconPin className="size-5" />} label="Location" value={`${site.address.locality}, ${site.address.region} ${site.address.postalCode}`} />
            <ContactRow icon={<IconClock className="size-5" />} label="Hours" value={site.hours} />
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="rounded-[2rem] border border-lavender/12 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-5 shadow-[0_40px_100px_-40px_rgb(106_47_200/0.6)] sm:p-8">
            <div role="tablist" aria-label="Contact options" className="grid grid-cols-2 rounded-full border border-lavender/15 bg-midnight/60 p-1">
              {(["enquiry", "callback"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={`focus-ring min-h-11 rounded-full text-sm font-medium transition-colors duration-300 ${
                    mode === m ? "bg-royal text-white" : "text-lavender/70"
                  }`}
                >
                  {m === "enquiry" ? "Project enquiry" : "Request a callback"}
                </button>
              ))}
            </div>
            <div className="mt-6">
              {mode === "enquiry" ? <EnquiryForm service={service} onService={setService} /> : <CallbackForm />}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href, external }: { icon: React.ReactNode; label: string; value: string; href?: string; external?: boolean }) {
  const inner = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-royal/20 text-lavender">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-wider text-lavender/50">{label}</span>
        <span className="block font-medium break-words text-mist">{value}</span>
      </span>
    </>
  );
  const cls = "flex items-center gap-4 rounded-2xl border border-lavender/10 bg-white/[0.02] p-3 transition-colors";
  return href ? (
    <a href={href} className={`${cls} focus-ring hover:border-bright/40`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function useSubmit(type: Mode) {
  const [state, setState] = useState<State>({ status: "idle" });
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type, page: window.location.pathname, elapsed: Date.now() - started.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; id?: string };
      if (res.ok && json.ok) {
        saveContact(data);
        setState({ status: "done", id: json.id });
        track("generate_lead", { form: type });
        form.reset();
      } else setState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "You seem to be offline. Please check your connection and try again." });
    }
  };
  return { state, setState, submit };
}

/** Prefills empty fields with details the visitor sent before (stored only in their browser). */
const prefill = (form: HTMLFormElement | null) => {
  if (!form) return;
  const saved = loadContact();
  for (const [k, v] of Object.entries(saved)) {
    const el = form.elements.namedItem(k);
    if (el instanceof HTMLInputElement && !el.value && v) el.value = v;
  }
};

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-lavender/85">
        {label} {hint && <span className="font-normal text-lavender/45">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const Honeypot = () => (
  <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
    <label>
      Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

function Success({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <div className="animate-[word-in_.6s_var(--ease-out-expo)] py-8 text-center" role="status">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-400/15 text-green-300">
        <IconCheck className="size-8" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-lavender/70">{body}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 xs:flex-row">
        <a href={whatsappLink("Hi TORQIEVO, I just sent an enquiry from your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <IconWhatsApp className="size-4" /> Follow up on WhatsApp
        </a>
        <button type="button" onClick={onReset} className="btn btn-ghost">
          Send another
        </button>
      </div>
    </div>
  );
}

function ErrorNote({ message }: { message?: string }) {
  return (
    <p role="alert" className="rounded-2xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
      {message}{" "}
      <a className="underline underline-offset-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        WhatsApp us
      </a>
    </p>
  );
}

function EnquiryForm({ service, onService }: { service: string; onService: (s: string) => void }) {
  const { state, setState, submit } = useSubmit("enquiry");
  if (state.status === "done")
    return (
      <Success
        title="Thank you! We've got it."
        body="Your enquiry is with our team. We'll get back to you within one working day."
        onReset={() => setState({ status: "idle" })}
      />
    );
  return (
    <form ref={prefill} onSubmit={submit} className="relative grid gap-4">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name">
          <input className="field" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Full name" />
        </Field>
        <Field label="Phone / WhatsApp">
          <input className="field" name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9][0-9\s\-]{6,18}" placeholder="+91 98765 43210" />
        </Field>
        <Field label="Email" hint="(optional)">
          <input className="field" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@business.com" />
        </Field>
        <Field label="Business name" hint="(optional)">
          <input className="field" name="business" maxLength={120} autoComplete="organization" placeholder="Your business" />
        </Field>
        <Field label="What do you need?">
          <select className="field" name="service" value={service || ""} onChange={(e) => onService(e.target.value)} required>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Type of business">
          <select className="field" name="businessType" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {businessTypes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Tell us about your idea or problem">
        <textarea className="field min-h-32 resize-y" name="message" required minLength={5} maxLength={2000} placeholder="E.g. I run a clothing store and want customers to order online…" />
      </Field>
      {state.status === "error" && <ErrorNote message={state.message} />}
      <button type="submit" className="btn btn-primary mt-1 w-full" disabled={state.status === "sending"}>
        {state.status === "sending" ? <Spinner /> : "Send enquiry"}
      </button>
      <p className="text-center text-xs text-lavender/45">
        By sending, you agree to our{" "}
        <a href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </a>
        . We never share your details.
      </p>
    </form>
  );
}

function CallbackForm() {
  const { state, setState, submit } = useSubmit("callback");
  if (state.status === "done")
    return (
      <Success
        title="We'll call you soon."
        body="Your callback request is booked. Expect a call from us at your preferred time."
        onReset={() => setState({ status: "idle" })}
      />
    );
  return (
    <form ref={prefill} onSubmit={submit} className="relative grid gap-4">
      <Honeypot />
      <p className="text-sm text-lavender/65">Prefer to talk? Leave your number and we&apos;ll call you back.</p>
      <Field label="Your name">
        <input className="field" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Full name" />
      </Field>
      <Field label="Phone number">
        <input className="field" name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9][0-9\s\-]{6,18}" placeholder="+91 98765 43210" />
      </Field>
      <Field label="Best time to call">
        <select className="field" name="time" defaultValue={callbackTimes[3]}>
          {callbackTimes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="What's it about?" hint="(optional)">
        <input className="field" name="note" maxLength={300} placeholder="E.g. A website for my shop" />
      </Field>
      {state.status === "error" && <ErrorNote message={state.message} />}
      <button type="submit" className="btn btn-primary mt-1 w-full" disabled={state.status === "sending"}>
        {state.status === "sending" ? <Spinner /> : "Request a callback"}
      </button>
    </form>
  );
}

const Spinner = () => (
  <span className="flex items-center gap-2">
    <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Sending…
  </span>
);

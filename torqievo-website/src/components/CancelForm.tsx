"use client";

import { track } from "@/lib/track";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { codeDeliveryMethods, paymentStages } from "@/lib/cancellation";
import { loadContact, saveContact } from "@/lib/remember";
import { whatsappLink } from "@/lib/site";
import { IconCheck } from "./Icons";

type State = { status: "idle" | "sending" | "done" | "error"; message?: string; id?: string };

export function CancelForm() {
  const [state, setState] = useState<State>({ status: "idle" });
  const [method, setMethod] = useState("");
  const started = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const c = loadContact();
    const f = formRef.current;
    if (!f) return;
    for (const key of ["name", "phone", "email", "business"] as const) {
      const el = f.elements.namedItem(key) as HTMLInputElement | null;
      if (el && !el.value && c[key]) el.value = c[key] ?? "";
    }
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "cancellation", page: window.location.pathname, elapsed: Date.now() - started.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; id?: string };
      if (res.ok && json.ok) {
        saveContact(data);
        setState({ status: "done", id: json.id });
        track("cancellation_request");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else setState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "You seem to be offline. Please check your connection and try again." });
    }
  };

  if (state.status === "done")
    return (
      <div className="py-6 text-center" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-400/15 text-green-300">
          <IconCheck className="size-8" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-white">Request received</h2>
        <p className="mx-auto mt-2 max-w-md text-lavender/70">
          Your reference is <strong className="text-white">{state.id}</strong>. We&apos;ll review your request and contact you to confirm the next steps. Nothing is final until we confirm the cancellation in writing.
        </p>
        <a href={whatsappLink(`Hi TORQIEVO, I submitted a project cancellation request (${state.id}).`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
          Follow up on WhatsApp
        </a>
      </div>
    );

  const git = method.startsWith("Git");
  const pen = method.startsWith("Pen");
  const other = method.startsWith("Other");
  const detailsLabel = git ? "Git username or account email" : pen ? "Collection or courier address" : other ? "Describe the delivery method" : "Delivery details";
  const detailsHint = git ? "(required, e.g. GitHub username)" : "(optional)";

  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-6">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Group title="1. Your details">
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Full name"><input className="field" name="name" required minLength={2} maxLength={80} autoComplete="name" /></F>
          <F label="Phone / WhatsApp"><input className="field" name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9][0-9\s\-]{6,18}" placeholder="+91 98765 43210" /></F>
          <F label="Email"><input className="field" name="email" required type="email" inputMode="email" autoComplete="email" /></F>
          <F label="Business name" hint="(optional)"><input className="field" name="business" maxLength={120} autoComplete="organization" /></F>
        </div>
      </Group>

      <Group title="2. Project">
        <div className="grid gap-4 sm:grid-cols-2">
          <F label="Project name"><input className="field" name="project" required minLength={2} maxLength={160} placeholder="E.g. Online store for my clothing shop" /></F>
          <F label="Agreement or invoice number" hint="(if you have it)"><input className="field" name="reference" maxLength={80} placeholder="E.g. TQ-INV-0012" /></F>
          <F label="Payments made so far">
            <select className="field" name="paymentStage" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {paymentStages.map((p) => <option key={p}>{p}</option>)}
            </select>
          </F>
        </div>
        <F label="Reason for cancelling">
          <textarea className="field min-h-28 resize-y" name="reason" required minLength={5} maxLength={2000} placeholder="Tell us why you'd like to cancel. This helps us improve." />
        </F>
      </Group>

      <Group title="3. How should we deliver the completed work?">
        <div className="grid gap-2">
          {codeDeliveryMethods.map((m) => (
            <label key={m} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition-colors ${method === m ? "border-bright bg-royal/20 text-white" : "border-lavender/15 text-lavender/85"}`}>
              <input type="radio" name="deliveryMethod" value={m} required checked={method === m} onChange={() => setMethod(m)} className="size-4 accent-[#9D71E8]" />
              {m}
            </label>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <F label={detailsLabel} hint={detailsHint}>
            <input className="field" name="deliveryDetails" maxLength={300} required={git} />
          </F>
          <F label="Preferred handover date" hint="(final date is confirmed in writing)">
            <input className="field" name="handoverDate" type="date" />
          </F>
        </div>
      </Group>

      <Group title="4. Please confirm">
        <Ack name="ackRefund">I understand that payments made for work that has already started are non-refundable, as per the Refund &amp; Cancellation Policy.</Ack>
        <Ack name="ackCode">I understand that I will receive the work completed up to the cancellation date, as it stands, without further development or support.</Ack>
        <Ack name="ackReview">I understand that this is a request, and the cancellation is final only after TORQIEVO confirms it in writing.</Ack>
      </Group>

      {state.status === "error" && (
        <p role="alert" className="rounded-2xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
          {state.message}{" "}
          <a className="underline underline-offset-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
        </p>
      )}

      <div>
        <button type="submit" className="btn btn-primary w-full" disabled={state.status === "sending"}>
          {state.status === "sending" ? "Sending…" : "Submit cancellation request"}
        </button>
        <p className="mt-2 text-center text-xs text-lavender/50">
          Read the <Link href="/refund-policy" className="underline underline-offset-2">Refund &amp; Cancellation Policy</Link> and{" "}
          <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-4">
      <legend className="mb-1 font-display text-lg font-semibold text-white">{title}</legend>
      {children}
    </fieldset>
  );
}

function F({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-lavender/85">
        {label} {hint && <span className="font-normal text-lavender/45">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function Ack({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-2xl border border-lavender/10 bg-white/[0.03] p-3.5 text-sm leading-relaxed text-lavender/85">
      <input type="checkbox" name={name} required className="mt-1 size-4 shrink-0 accent-[#9D71E8]" />
      <span>{children}</span>
    </label>
  );
}

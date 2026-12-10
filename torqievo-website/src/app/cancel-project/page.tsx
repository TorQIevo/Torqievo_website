import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CancelForm } from "@/components/CancelForm";

export const metadata: Metadata = {
  title: "Project Cancellation Form",
  description: "Request to cancel a TORQIEVO project and tell us how you'd like to receive the work completed so far.",
  alternates: { canonical: "/cancel-project" },
};

const steps = [
  { t: "Submit this form", b: "Tell us about the project and how you'd like to receive the completed work." },
  { t: "We review it", b: "We check your Agreement and payments, and call you to confirm the details." },
  { t: "Written approval", b: "We confirm the cancellation, the delivery method and the handover date in writing." },
  { t: "Handover", b: "We deliver the work completed up to the cancellation date, and you confirm receipt." },
];

export default function CancelProject() {
  return (
    <>
      <Header />
      <main id="main" className="pb-20 pt-[calc(7rem+env(safe-area-inset-top,0px))] sm:pt-36">
        <div className="container-x max-w-3xl">
          <nav className="text-sm text-lavender/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> Project cancellation
          </nav>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Project Cancellation Form</h1>
          <p className="mt-5 text-lg leading-relaxed text-lavender/80">
            We&apos;re sorry to see a project stop. Use this form to request a cancellation and tell us how you&apos;d like to receive the work completed so far. Please read our{" "}
            <Link href="/refund-policy" className="text-bright underline underline-offset-2">Refund &amp; Cancellation Policy</Link> first.
          </p>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.t} className="rounded-2xl border border-lavender/10 bg-white/[0.03] p-4">
                <span className="font-display text-sm font-semibold text-bright">0{i + 1}</span>
                <p className="mt-1 font-semibold text-white">{s.t}</p>
                <p className="mt-1 text-sm text-lavender/70">{s.b}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[1.75rem] border border-lavender/12 bg-gradient-to-b from-deep/60 to-midnight p-5 sm:p-8">
            <CancelForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

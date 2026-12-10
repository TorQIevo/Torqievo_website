"use client";

import Link from "next/link";
import { useRef } from "react";
import { m, useScroll, useTransform, useReducedMotion } from "motion/react";
import { site, whatsappLink } from "@/lib/site";
import { HeroDemo } from "./HeroDemo";
import { IconArrow, IconWhatsApp, IconCheck } from "./Icons";
import { scrollToId } from "./SmoothScroll";

const words = ["Where", "Ideas", "Evolve", "into", "Solutions."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} id="top" className="noise relative isolate overflow-hidden pb-16 pt-[calc(6.5rem+env(safe-area-inset-top,0px))] sm:pb-24 lg:min-h-[100svh] lg:pt-36">
      {/* Background */}
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="absolute -top-40 left-1/2 -z-10 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-royal/30 blur-[120px] lg:left-[70%]" />
      <div className="absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-deep/80 blur-[100px]" />

      <div className="container-x grid gap-12 lg:gap-16">
        <m.div style={{ y: yText, opacity: fade }} className="max-w-3xl">
          <div className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-lavender/15 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[0.78rem] text-lavender" style={{ ["--d" as string]: "0s" }}>
            <span className="animate-pulse-dot size-2 rounded-full bg-green-400" />
            Now taking projects for {site.founded}
          </div>

          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white xs:text-[2.95rem] sm:text-6xl lg:text-[4.4rem]">
            {words.map((w, i) => (
              <span key={w} className="hero-in mr-[0.24em] inline-block" style={{ ["--d" as string]: `${0.08 + i * 0.08}s` }}>
                {i >= 2 ? <span className="text-gradient">{w}</span> : w}
              </span>
            ))}
          </h1>

          <p className="hero-in mt-6 max-w-xl text-[1.05rem] leading-relaxed text-lavender/80 sm:text-lg" style={{ ["--d" as string]: "0.5s" }}>
            We build <strong className="font-semibold text-mist">e-commerce websites, web apps, mobile apps and custom software</strong> for every kind of business, from clothing and fashion stores to accessories, vehicle accessories, clinics and restaurants, so you can sell online, serve customers better and get more done.
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 xs:flex-row" style={{ ["--d" as string]: "0.62s" }}>
            <Link
              href="/#contact"
              onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}
              className="btn btn-primary group"
            >
              Start your project
              <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <IconWhatsApp className="size-[18px]" /> Chat on WhatsApp
            </a>
          </div>

          <ul className="hero-in mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-lavender/70" style={{ ["--d" as string]: "0.74s" }}>
            {["Mobile-first", "Free written quotation", "Support after launch"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <IconCheck className="size-4 text-bright" /> {t}
              </li>
            ))}
          </ul>
        </m.div>

        <m.div style={{ y: yVisual }} className="relative w-full">
          <div className="hero-in" style={{ ["--d" as string]: "0.3s" }}>
            <HeroDemo />
          </div>
        </m.div>
      </div>

      {/* Scroll cue */}
      <div className="hero-in absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-lavender/40 lg:flex" style={{ ["--d" as string]: "1s" }}>
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-lavender/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[float_1.8s_ease-in-out_infinite] bg-bright" />
        </span>
      </div>
    </section>
  );
}

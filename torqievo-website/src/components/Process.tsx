"use client";

import { useRef } from "react";
import { m, useScroll, useSpring } from "motion/react";
import { steps } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ProblemToSolution } from "./ProblemToSolution";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                From idea to launch in <span className="text-gradient">six clear steps</span>
              </>
            }
            intro="No jargon and no surprises. You see regular progress and approve every major decision."
          />
        </div>

        <ol ref={ref} className="relative ml-1 grid gap-8 pl-10 sm:gap-10 sm:pl-14">
          <span className="absolute bottom-2 left-[11px] top-2 w-px bg-lavender/10 sm:left-[15px]" aria-hidden />
          <m.span
            style={{ scaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-bright via-royal to-bright sm:left-[15px]"
            aria-hidden
          />
          {steps.map((p, i) => (
            <li key={p.step} className="relative">
              <span className="absolute -left-10 top-0.5 grid size-6 place-items-center rounded-full border border-bright/60 bg-midnight sm:-left-14 sm:size-8">
                <span className="size-2 rounded-full bg-bright shadow-[0_0_12px_2px_rgb(157_113_232/0.8)]" />
              </span>
              <Reveal delay={i * 0.03}>
                <p className="font-display text-sm font-semibold tracking-widest text-bright">STEP {p.step}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-lavender/70">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <ProblemToSolution />
    </section>
  );
}

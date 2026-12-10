"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { IconPlus } from "./Icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" intro="Can't find what you're looking for? Message us on WhatsApp and we'll reply quickly." />
        <Reveal className="divide-y divide-lavender/10 border-y border-lavender/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="focus-ring flex min-h-16 w-full items-center justify-between gap-4 rounded-lg py-4 text-left font-display text-[1.02rem] font-medium text-mist sm:text-lg"
                  >
                    {f.q}
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full border border-lavender/20 transition-transform duration-500 ${isOpen ? "rotate-45 bg-royal text-white" : "text-lavender"}`}>
                      <IconPlus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 leading-relaxed text-lavender/70">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

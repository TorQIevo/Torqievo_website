import { stats, transformations } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { IconArrow } from "./Icons";

export function HowItHelps() {
  return (
    <section id="how-it-helps" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute left-1/2 top-1/3 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-deep/60 blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Why it matters"
          title={
            <>
              We turn everyday business problems into <span className="text-gradient">simple software</span>
            </>
          }
          intro="Most businesses lose time and customers to calls, notebooks and missed messages. Here's what changes when your business has its own web profile or app."
        />

        <div className="mt-12 grid gap-3 sm:gap-4">
          {transformations.map((t, i) => (
            <Reveal key={t.before} delay={i * 0.06}>
              <div className="grid items-center gap-3 rounded-3xl border border-lavender/10 bg-white/[0.025] p-4 sm:grid-cols-[1fr_auto_1.25fr] sm:gap-6 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-red-400/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-red-300/90">
                    Before
                  </span>
                  <p className="text-lavender/60 line-through decoration-lavender/25">{t.before}</p>
                </div>
                <span className="mx-auto hidden size-10 place-items-center rounded-full bg-royal/20 text-bright sm:grid">
                  <IconArrow className="size-4" />
                </span>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-green-400/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-green-300">
                    After
                  </span>
                  <p className="font-medium text-mist">{t.after}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-lavender/10 bg-lavender/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-midnight p-5 sm:p-8">
              <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                <span className="text-gradient">{s.value}</span>
              </p>
              <p className="mt-2 text-sm leading-snug text-lavender/65">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

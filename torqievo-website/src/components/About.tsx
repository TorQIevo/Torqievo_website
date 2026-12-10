import Image from "next/image";
import { founders, site, values } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Symbol } from "./Symbol";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-mist py-20 text-midnight sm:py-28">
      <div className="absolute -right-40 top-20 size-[520px] rounded-full bg-lavender/60 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="About TORQIEVO"
          title={
            <>
              Built to solve. <span className="text-royal">Driven to evolve.</span>
            </>
          }
        />

        {/* Story */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-deep/80">
            <p className="font-display text-xl font-medium leading-snug text-midnight sm:text-2xl">
              TORQIEVO started with a simple observation: great local businesses were losing customers, not because
              their service was weak, but because they weren&apos;t easy to find, book or reach online.
            </p>
            <p>
              We saw shops taking orders over endless phone calls, clinics managing appointments in notebooks, and
              owners spending their evenings on work a few lines of good software could do for them. The tools that
              could help felt expensive, complicated, or built for someone else.
            </p>
            <p>
              So we built TORQIEVO in Palakkad, Kerala, to close that gap. We build web applications, mobile apps and
              custom software that solve <strong className="text-midnight">real</strong> problems, and we give every
              business its own web profile or app so it can serve customers directly and get more done.
            </p>
            <p>
              We&apos;re passionate about systems that just work: fast on any phone, simple for anyone to use, and
              solid behind the scenes. We sweat the details others skip, because those details are what your
              customers feel.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-4 self-start">
            <div className="rounded-3xl bg-midnight p-6 text-mist sm:p-8">
              <p className="eyebrow">Our mission</p>
              <p className="mt-3 font-display text-lg font-medium leading-snug sm:text-xl">
                To give every business, big or small, software that solves its real problems and helps it grow.
              </p>
            </div>
            <div className="rounded-3xl border border-royal/15 bg-white p-6 sm:p-8">
              <p className="eyebrow !text-royal">What we&apos;re solving</p>
              <ul className="mt-3 space-y-2 text-deep/80">
                <li>• Businesses that are invisible online</li>
                <li>• Hours lost to manual, repetitive work</li>
                <li>• Customers who can&apos;t book, order or pay easily</li>
                <li>• Software that&apos;s too costly or too complex</li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06} className="rounded-3xl border border-royal/10 bg-white/70 p-6">
              <span className="font-display text-sm font-semibold text-royal">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-midnight">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep/70">{v.body}</p>
            </Reveal>
          ))}
        </div>

        {/* Founders */}
        <div className="mt-20">
          <Reveal>
            <p className="eyebrow !text-royal">Leadership</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-midnight sm:text-4xl">Meet the founders</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.08}>
                <article className="group flex h-full flex-col gap-5 rounded-[2rem] bg-midnight p-5 text-mist sm:flex-row sm:items-center sm:p-6">
                  <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-3xl bg-gradient-to-br from-royal via-deep to-midnight sm:w-44">
                    {f.photo ? (
                      <Image
                        src={f.photo}
                        alt={`${f.name}, ${f.role} of TORQIEVO`}
                        fill
                        sizes="(max-width: 640px) 112px, 176px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center">
                        <Symbol variant="mono" className="absolute size-[70%] text-white/[0.06]" title="" />
                        <span className="font-display text-3xl font-semibold tracking-wider text-lavender sm:text-5xl">{f.initials}</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="eyebrow">{f.short} · Co-founder</p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-wide text-white">{f.name}</h4>
                    <p className="text-sm text-lavender/70">{f.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-lavender/75">{f.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Logo meaning */}
        <Reveal className="mt-16 grid items-center gap-8 rounded-[2rem] bg-gradient-to-br from-deep to-midnight p-6 text-mist sm:grid-cols-[auto_1fr] sm:p-10">
          <div className="mx-auto grid size-32 place-items-center rounded-3xl bg-white/[0.04] sm:size-40">
            <Symbol className="size-20 sm:size-24" />
          </div>
          <div>
            <p className="eyebrow">The mark</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">Opening Strength</h3>
            <p className="mt-3 leading-relaxed text-lavender/75">
              Our symbol is an iris that opens into a shield. The opening iris is a new idea coming into focus; the
              shield is the strength and reliability we build around it; the rising chevrons are your business moving
              up. <span className="text-white">TORQ</span> is the force behind the work,{" "}
              <span className="text-bright">QI</span> is the energy we bring to it, and{" "}
              <span className="text-white">EVO</span> is the evolution that follows. Founded {site.founded}.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

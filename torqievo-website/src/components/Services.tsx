import Link from "next/link";
import { services, type ServiceIcon } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { IconCheck, IconMobile, IconProfile, IconSoftware, IconWebApp } from "./Icons";

const icons: Record<ServiceIcon, typeof IconProfile> = {
  profile: IconProfile,
  webapp: IconWebApp,
  mobile: IconMobile,
  software: IconSoftware,
};

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we build"
          title={
            <>
              Technology that works <span className="text-gradient">for your business</span>
            </>
          }
          intro="From a simple web profile to complete custom software, we build what your business needs to serve customers better and work smarter."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.id} delay={(i % 2) * 0.08} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-3xl border border-lavender/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition-colors duration-500 hover:border-bright/40 sm:p-8">
                  <div className="absolute -right-20 -top-20 size-56 rounded-full bg-royal/0 blur-3xl transition-all duration-700 group-hover:bg-royal/25" />
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-royal to-deep text-mist shadow-[0_10px_30px_-10px_rgb(106_47_200/0.9)]">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-sm text-lavender/30">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-6 font-display text-xl font-semibold text-white sm:text-2xl">{s.title}</h3>
                  <p className="relative mt-1 font-medium text-lavender">{s.short}</p>
                  <p className="relative mt-3 leading-relaxed text-lavender/70">{s.body}</p>
                  <ul className="relative mt-5 grid gap-2 text-sm text-mist/85 xs:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-bright" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={s.href} className="relative mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-bright hover:text-white">
                    Learn more<span className="sr-only"> about {s.title}</span> →
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-lavender/70">
          Also: <Link href="/services/ai-automation-solutions" className="text-bright underline underline-offset-2 hover:text-white">AI assistants &amp; automation</Link> ·{" "}
          <Link href="/services/website-maintenance-support" className="text-bright underline underline-offset-2 hover:text-white">Maintenance &amp; support</Link> ·{" "}
          <Link href="/services" className="text-bright underline underline-offset-2 hover:text-white">All services</Link>
        </p>
      </div>
    </section>
  );
}

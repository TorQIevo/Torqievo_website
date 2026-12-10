import { Reveal } from "./Reveal";

const lanes = [
  { label: "E-commerce store (clothing)", stage: "In development" },
  { label: "Business web profile", stage: "Design review" },
  { label: "Custom software", stage: "Discovery" },
];

/** Acknowledges ongoing work without revealing any client information. */
export function Ongoing() {
  return (
    <section aria-labelledby="ongoing-title" className="py-6 sm:py-10">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-lavender/10 bg-gradient-to-br from-[#1a0f3d] via-midnight to-midnight p-6 sm:p-10">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-royal/25 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                <span className="animate-pulse-dot size-2 rounded-full bg-green-400" /> Live in our build lab
              </p>
              <h2 id="ongoing-title" className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                Projects are already in motion
              </h2>
              <p className="mt-3 leading-relaxed text-lavender/70">
                We&apos;re currently designing and building solutions for businesses. Client names and details stay
                confidential until each launch, because we treat your idea with the same care.
              </p>
            </div>
            <ul className="grid gap-3">
              {lanes.map((l, i) => (
                <li key={l.label} className="rounded-2xl border border-lavender/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-mist">Confidential · {l.label}</span>
                    <span className="shrink-0 text-xs text-lavender/60">{l.stage}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-royal to-bright"
                      style={{ animation: `build-bar ${6 + i * 1.5}s ease-in-out ${i * 0.6}s infinite` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

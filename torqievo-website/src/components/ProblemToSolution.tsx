"use client";

import { ProductArt } from "./Products";
import { useEffect, useRef, useState } from "react";
import { m, useScroll, useSpring } from "motion/react";
import { cx } from "./story/kit";

/**
 * "See it in action": one clothing store's journey with TORQIEVO, chapter by chapter.
 * Divya and Threadline Boutique are an illustrative example, not a real client.
 */

type Chapter = {
  k: string;
  title: string;
  lead: string;
  doing: string[];
  give: string[];
  get: string[];
  facts: [string, string][];
  status: ["bad" | "warn" | "good", string];
  Visual: () => React.ReactNode;
};

const s = (i: number) => ({ animation: `word-in .55s ${0.08 + i * 0.14}s both` });

const Pill = ({ tone = "brand", children }: { tone?: "brand" | "good" | "bad" | "warn"; children: React.ReactNode }) => (
  <span
    className={cx(
      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium",
      tone === "brand" && "bg-royal/25 text-lavender",
      tone === "good" && "bg-green-400/15 text-green-300",
      tone === "bad" && "bg-red-400/15 text-red-300",
      tone === "warn" && "bg-amber-400/15 text-amber-200",
    )}
  >
    {children}
  </span>
);

const Box = ({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) => (
  <div style={s(i)} className={cx("rounded-2xl border border-[#2a2048] bg-[#160f2c] p-3 text-[0.78rem]", className)}>
    {children}
  </div>
);

const Head = ({ title, right }: { title: string; right: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-2" style={s(0)}>
    <p className="font-display text-sm font-semibold text-white">{title}</p>
    {right}
  </div>
);

const Check = ({ on, children }: { on: boolean; children: React.ReactNode }) => (
  <p className="flex items-center gap-2 py-0.5 text-[0.75rem]">
    <span className={cx("grid size-4 shrink-0 place-items-center rounded text-[0.6rem] font-bold", on ? "bg-green-400 text-midnight" : "border border-lavender/30 text-red-300")}>
      {on ? "✓" : "✕"}
    </span>
    <span className={on ? "text-mist" : "text-lavender/75"}>{children}</span>
  </p>
);

const Meter = ({ label, note, w, i }: { label: string; note: string; w: number; i: number }) => (
  <div>
    <div className="flex justify-between text-[0.72rem]">
      <span className="text-mist">{label}</span>
      <span className="text-lavender/55">{note}</span>
    </div>
    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#241a45]">
      <span className="block h-full rounded-full bg-gradient-to-r from-royal to-lavender" style={{ width: `${w}%`, animation: `bar-fill 1.6s ${0.3 + i * 0.2}s cubic-bezier(.16,1,.3,1) both` }} />
    </div>
  </div>
);

const Note = ({ icon, title, sub, i, tint = "#9D71E8" }: { icon: string; title: string; sub: string; i: number; tint?: string }) => (
  <div style={s(i)} className="flex items-center gap-2.5 rounded-xl border border-[#2e2450] bg-[#1b1430] px-2.5 py-2 text-[0.74rem]">
    <span className="grid size-7 shrink-0 place-items-center rounded-lg text-sm" style={{ background: `${tint}26` }} aria-hidden>
      {icon}
    </span>
    <span className="min-w-0">
      <span className="block font-semibold text-white">{title}</span>
      <span className="block truncate text-lavender/60">{sub}</span>
    </span>
  </div>
);

const chapters: Chapter[] = [
  {
    k: "The problem",
    title: "Meet Divya. Her clothing store runs on Instagram DMs.",
    lead: "Threadline Boutique sells kurtas, sarees and western wear. Every order comes through DMs and WhatsApp. Stock lives in a notebook, the same size gets sold twice, and payment screenshots get lost in chats.",
    doing: ["Listen before we suggest anything", "Understand how an order really flows today"],
    give: ["A short call", "Screenshots of her chats and stock book"],
    get: ["A clear picture of what's costing her sales"],
    facts: [["DMs", "for every order"], ["Paper", "stock register"], ["No", "customer list"]],
    status: ["bad", "Orders slipping through the cracks"],
    Visual: () => (
      <>
        <Head title="Sale day, 11:20 AM" right={<Pill tone="bad">Rush hour</Pill>} />
        <div className="grid grid-cols-[1.2fr_1fr] gap-2">
          <div className="grid gap-2">
            {[
              ["Priya", "Is this kurta available in M? 😍", "11:14"],
              ["Neha", "Price pls?? And COD?", "11:16"],
              ["Anu", "Sent payment screenshot. Where's my order?? 😡", "11:19"],
            ].map(([n, m, t], i) => (
              <div key={n} style={s(i + 1)} className="flex gap-2 rounded-2xl rounded-tl-sm border border-[#3a2340] bg-[#1b1430] p-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-pink-400 to-amber-400 text-[0.65rem] font-bold text-white">{n[0]}</span>
                <span className="min-w-0 text-[0.72rem]">
                  <span className="flex justify-between gap-2 font-semibold text-white">
                    {n} <span className="font-normal text-lavender/45">{t}</span>
                  </span>
                  <span className="text-lavender/80">{m}</span>
                </span>
              </div>
            ))}
            <div style={s(4)} className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-2 text-[0.7rem] text-red-200">
              <span className="font-bold">27</span> unread chats · 3 orders unconfirmed
            </div>
          </div>
          <div style={s(2)} className="rotate-[-1.5deg] self-start rounded-xl bg-[#f6efd9] p-3 font-[cursive] text-[0.74rem] leading-relaxed text-[#3b2f1a] shadow-[0_14px_30px_-12px_#000]">
            <p className="font-bold underline">Stock (Sat)</p>
            <p>Kurta set M: <s className="text-[#b24a3a]">2</s> 0?? sold twice!</p>
            <p>Red silk saree: 1 (Priya?)</p>
            <p>Denim jkt L: <s className="text-[#b24a3a]">4</s> 3</p>
            <p>COD: Anu, returned ✗</p>
            <p className="text-[#b24a3a]">Who paid?? check GPay</p>
          </div>
        </div>
      </>
    ),
  },
  {
    k: "Discover",
    title: "We map every step of how Divya sells today.",
    lead: "We follow a full day of orders with Divya and her staff, from the first DM to delivery, and write down exactly where time, stock and money are lost.",
    doing: ["Map the order journey end to end", "List must-haves vs nice-to-haves", "Spot the quickest wins"],
    give: ["One working day of access", "Her product list, sizes and delivery partners"],
    get: ["A one-page problem map she signs off"],
    facts: [["4", "bottlenecks found"], ["3", "quick wins"], ["1", "clear goal"]],
    status: ["warn", "Problems mapped, goal agreed"],
    Visual: () => (
      <>
        <Head title="Problem map · Threadline" right={<Pill>Discovery notes</Pill>} />
        <div className="grid grid-cols-2 gap-2">
          <Box i={1}>
            <p className="mb-1 font-semibold text-red-300">Today</p>
            <Check on={false}>Orders only by DM</Check>
            <Check on={false}>Stock in a notebook</Check>
            <Check on={false}>Payment proof by screenshot</Check>
            <Check on={false}>No customer history</Check>
          </Box>
          <Box i={2}>
            <p className="mb-1 font-semibold text-green-300">Goal</p>
            <Check on>Online store, open 24/7</Check>
            <Check on>Live stock by size</Check>
            <Check on>UPI / card / COD checkout</Check>
            <Check on>Know her regulars</Check>
          </Box>
        </div>
        <Box i={3}>
          <div className="flex justify-between">
            <span className="text-mist">Order steps tracked today</span>
            <span className="text-lavender/55">DM → note → pack → ship</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#241a45]">
            <span className="block h-full w-[35%] rounded-full bg-gradient-to-r from-red-400 to-amber-300" style={{ animation: "bar-fill 1.6s .5s both" }} />
          </div>
          <p className="mt-1 text-[0.68rem] text-lavender/55">Most of the journey happens in chats, with no record.</p>
        </Box>
      </>
    ),
  },
  {
    k: "Propose",
    title: "A clear written proposal and quotation, with no surprises.",
    lead: "Divya receives a written proposal: what we'll build, what's included, what isn't, and a private, itemised quotation made for her exact needs.",
    doing: ["Write the scope in plain language", "Prepare an itemised quotation", "Explain third-party costs upfront"],
    give: ["Feedback on the scope", "Approval of the quotation and agreement"],
    get: ["A signed agreement, so both sides know exactly what's coming"],
    facts: [["1", "written scope"], ["0", "hidden charges"], ["✓", "signed"]],
    status: ["warn", "Scope and quotation signed"],
    Visual: () => (
      <>
        <Head title="Proposal · Threadline Boutique" right={<Pill tone="warn">Awaiting sign</Pill>} />
        <Box i={1}>
          <Check on>Online store with sizes & colours</Check>
          <Check on>UPI, card & cash-on-delivery checkout</Check>
          <Check on>WhatsApp order updates</Check>
          <Check on>Stock alerts & owner dashboard</Check>
          <p className="mt-1 flex items-center gap-2 text-[0.72rem] text-lavender/55">
            <span className="grid size-4 place-items-center rounded border border-lavender/30 text-[0.6rem]">–</span>
            Hosting, domain & gateway fees: paid by client
          </p>
        </Box>
        <Box i={2} className="flex items-center justify-between">
          <span className="text-mist">Quotation & payment schedule</span>
          <Pill>Shared privately</Pill>
        </Box>
        <Box i={3} className="flex items-center justify-between">
          <span className="text-mist">✍️ Signed by Divya</span>
          <Pill tone="good">Approved</Pill>
        </Box>
      </>
    ),
  },
  {
    k: "Design",
    title: "Every screen designed and approved before any code.",
    lead: "We turn the plan into real screens. Divya taps through a clickable design on her own phone and asks for changes until it feels like her brand.",
    doing: ["Wireframes for every screen", "Brand colours, photos & lookbook layout", "Clickable prototype on her phone"],
    give: ["Logo, product photos and sizes", "Feedback on the designs"],
    get: ["Approved designs she can show her customers"],
    facts: [["Every", "screen designed"], ["Her", "brand colours"], ["✓", "approved"]],
    status: ["warn", "Designs approved"],
    Visual: () => (
      <>
        <Head title="Wireframe → final design" right={<Pill>Prototype</Pill>} />
        <div className="grid grid-cols-2 gap-2">
          <div style={s(1)} className="grid content-start gap-1.5 rounded-2xl border-[1.5px] border-dashed border-lavender/30 p-2.5">
            <span className="h-6 rounded bg-white/10" />
            <span className="h-2 w-3/4 rounded bg-white/10" />
            <div className="grid grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((i) => <span key={i} className="h-12 rounded bg-white/[0.07]" />)}
            </div>
            <span className="h-5 rounded bg-white/15" />
          </div>
          <div style={s(2)} className="overflow-hidden rounded-2xl border border-[#3b2d66] bg-[#160f2c]">
            <div className="bg-gradient-to-r from-pink-600 to-rose-400 px-2.5 py-2 font-display text-[0.75rem] font-bold text-white">Threadline</div>
            <div className="grid grid-cols-2 gap-1.5 p-2 text-[0.6rem]">
              {(["kurta", "saree", "denim", "lehenga"] as const).map((k, i) => (
                <div key={k}>
                  <ProductArt k={k} className="h-12 rounded-lg" />
                  <p className="mt-0.5 truncate text-mist">{["Kurta set", "Silk saree", "Denim", "Lehenga"][i]}</p>
                </div>
              ))}
            </div>
            <div className="mx-2 mb-2 rounded-lg bg-pink-600 py-1 text-center text-[0.62rem] font-bold text-white">Shop now</div>
          </div>
        </div>
        <Box i={3} className="flex items-center justify-between">
          <span className="text-mist">💬 “Make the product photos bigger”</span>
          <Pill tone="good">Done</Pill>
        </Box>
      </>
    ),
  },
  {
    k: "Build",
    title: "We build it, with a demo link she can try along the way.",
    lead: "Our team builds the store, checkout, WhatsApp updates and dashboard. Divya gets regular demo links to try the latest version on her phone.",
    doing: ["Build catalogue, cart and checkout", "Connect payments, delivery & WhatsApp", "Share regular demo links"],
    give: ["Payment gateway & courier accounts", "Product photos and quick answers"],
    get: ["Watching her store come alive, step by step"],
    facts: [["Regular", "demos"], ["4", "modules"], ["Live", "progress"]],
    status: ["warn", "Store taking shape"],
    Visual: () => (
      <>
        <Head title="Build progress" right={<Pill>Demo link shared</Pill>} />
        <div style={s(1)} className="rounded-2xl border border-[#2a2048] bg-[#07040f] p-3 font-mono text-[0.7rem] leading-relaxed text-lavender/80">
          <p className="text-lavender/40">{"// new order placed"}</p>
          <p>
            <span className="text-[#c4a1ff]">await</span> stock.reduce(<span className="text-green-300">&quot;KURTA-M&quot;</span>, 1)
          </p>
          <p>
            <span className="text-[#c4a1ff]">await</span> whatsapp.send(customer, <span className="text-green-300">&quot;Order confirmed 🛍️&quot;</span>)
          </p>
        </div>
        <Box i={2} className="grid gap-2.5">
          <Meter i={0} label="Catalogue, sizes & colours" note="done" w={100} />
          <Meter i={1} label="UPI, card & COD checkout" note="done" w={100} />
          <Meter i={2} label="WhatsApp & courier updates" note="testing" w={80} />
          <Meter i={3} label="Stock alerts & dashboard" note="building" w={55} />
        </Box>
      </>
    ),
  },
  {
    k: "Launch",
    title: "Tested on every phone, then the store goes live.",
    lead: "We test on Android, iPhone and laptops, connect her domain and go live. She shares the store link on Instagram, and the first online order arrives that evening.",
    doing: ["Test on real phones & slow networks", "Connect domain and Google listing", "Train Divya and her staff"],
    give: ["Domain & hosting (paid by client)", "The go-ahead to launch"],
    get: ["A store that takes orders while she sleeps"],
    facts: [["3", "devices tested"], ["24/7", "ordering"], ["1st", "online order"]],
    status: ["good", "Live and taking orders 24/7"],
    Visual: () => (
      <>
        <Head title="threadline.in" right={<Pill tone="good">● Live</Pill>} />
        <div className="grid grid-cols-[0.9fr_1.1fr] gap-2">
          <div style={s(1)} className="overflow-hidden rounded-2xl border border-[#3b2d66] bg-[#0e0928] p-2">
            <ProductArt k="kurta" className="h-24 rounded-xl" />
            <p className="mt-1.5 text-[0.7rem] font-semibold text-white">Kurta set</p>
            <div className="mt-1 flex gap-1">
              {["S", "M", "L"].map((x, i) => (
                <span key={x} className={cx("rounded-md border px-1.5 text-[0.6rem]", i === 1 ? "border-bright bg-royal/40 text-white" : "border-[#2e2450] text-lavender/60")}>{x}</span>
              ))}
            </div>
            <span className="mt-2 block rounded-lg bg-gradient-to-r from-royal to-bright py-1 text-center text-[0.62rem] font-bold text-white">Buy now</span>
          </div>
          <div className="grid content-start gap-2">
            <div style={s(2)} className="flex flex-wrap gap-1">
              <Pill tone="good">Android ✓</Pill>
              <Pill tone="good">iPhone ✓</Pill>
              <Pill tone="good">Laptop ✓</Pill>
            </div>
            <Note i={3} icon="🛍️" title="First online order!" sub="Kurta set (M) · paid by UPI · 7:42 PM" />
            <Note i={4} icon="💬" tint="#4ade80" title="WhatsApp sent" sub="“Your order is confirmed 🛍️”" />
            <Note i={5} icon="📦" tint="#60a5fa" title="Stock updated" sub="Kurta set (M) · 1 left" />
          </div>
        </div>
      </>
    ),
  },
  {
    k: "Grow & support",
    title: "We stay with her through our maintenance plan.",
    lead: "After launch, our maintenance plan keeps the store secure, fast and backed up. Divya now sees her best sellers, regular customers and stock at a glance, and spends her time on new collections.",
    doing: ["Updates, backups & security checks", "Fix issues and handle small changes", "A regular look at what's working"],
    give: ["A maintenance plan (optional)", "Ideas for what to add next"],
    get: ["Fewer missed orders and more time for her business", "Full code handover on request, under a written agreement"],
    facts: [["Fewer", "missed orders"], ["Known", "regulars"], ["Safe", "& updated"]],
    status: ["good", "Growing, with support behind her"],
    Visual: () => (
      <>
        <Head title="Divya's dashboard" right={<Pill tone="good">Maintenance active</Pill>} />
        <div className="grid grid-cols-2 gap-2">
          <Box i={1}>
            <p className="text-[0.68rem] text-lavender/55">Orders (sample)</p>
            <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="mt-1 h-14 w-full" aria-hidden>
              <defs>
                <linearGradient id="pts-g" x1="0" x2="1">
                  <stop offset="0" stopColor="#6A2FC8" />
                  <stop offset="1" stopColor="#D1B8FF" />
                </linearGradient>
              </defs>
              <path d="M0,62 C40,58 60,52 90,46 S150,32 180,28 S240,14 300,6" fill="none" stroke="url(#pts-g)" strokeWidth="3" strokeDasharray="400" style={{ animation: "dash-in 1.8s .4s both" }} />
            </svg>
            <Pill tone="good">▲ growing</Pill>
          </Box>
          <Box i={2}>
            <p className="text-[0.68rem] text-lavender/55">Best sellers</p>
            {(
              [
                ["kurta", "Kurta sets"],
                ["saree", "Sarees"],
                ["denim", "Denim"],
              ] as const
            ).map(([k, n]) => (
              <div key={k} className="mt-1.5 flex items-center gap-2">
                <ProductArt k={k} still className="size-7 shrink-0 rounded-md" />
                <span className="text-[0.72rem] text-mist">{n}</span>
              </div>
            ))}
          </Box>
        </div>
        <div style={s(3)} className="flex flex-wrap gap-1.5">
          <Pill tone="good">🔒 Backup done</Pill>
          <Pill tone="good">⚡ Speed check ✓</Pill>
          <Pill tone="good">🛡️ Security updated</Pill>
          <Pill>🛠️ New collection page added</Pill>
        </div>
        <Note i={4} icon="🔁" tint="#4ade80" title="Repeat customer" sub="Priya ordered her 4th kurta set" />
      </>
    ),
  },
];

type Lenis = { scrollTo(target: number, opts?: { duration?: number }): void };

/** Scales a fixed-width design to fit its box, so every visual looks the same on any screen. */
function FitBox({ children, design = 420, max = 1.45 }: { children: React.ReactNode; design?: number; max?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      const pad = 16;
      const next = Math.min(max, (o.clientWidth - pad) / design, (o.clientHeight - pad) / Math.max(1, i.offsetHeight));
      setScale((prev) => (Math.abs(prev - next) > 0.005 ? next : prev));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [design, max]);
  return (
    <div ref={outer} className="relative h-full w-full overflow-hidden">
      <div
        ref={inner}
        style={{ width: design, transform: `translate(-50%, -50%) scale(${scale})` }}
        className="absolute left-1/2 top-1/2 flex origin-center flex-col gap-3"
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Scroll-driven story: the visual stays pinned while the chapter cards scroll past it.
 * Whichever card crosses the reading line becomes the active chapter.
 */
export function ProblemToSolution() {
  const [stage, setStage] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardEls = useRef<(HTMLElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: cardsRef, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const c = chapters[stage];

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.i));
        }
      },
      // A thin "reading line" a little below the middle of the screen.
      { rootMargin: "-62% 0px -36% 0px", threshold: 0 },
    );
    cardEls.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (i: number) => {
    const el = cardEls.current[i];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };
  const label = (i: number) => (i === 0 ? chapters[0].k : `${String(i).padStart(2, "0")} · ${chapters[i].k}`);

  return (
    <div className="mt-24">
      <div className="container-x mb-8 text-center">
        <p className="eyebrow">See it in action</p>
        <h3 className="mt-3 font-display text-[1.8rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          From a real problem to a <span className="text-gradient">working solution</span>
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-lavender/70">
          Scroll to follow one clothing store&apos;s journey with TORQIEVO, from DMs and notebooks to an online store.
        </p>
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Pinned visual */}
          <div className="sticky top-[calc(var(--header-h)+env(safe-area-inset-top,0px))] z-10 -mx-5 flex h-[52svh] flex-col gap-2 bg-midnight/95 px-5 pb-3 pt-2 backdrop-blur-md lg:top-[calc(var(--header-h)+1rem)] lg:mx-0 lg:h-[min(calc(100svh-var(--header-h)-2rem),760px)] lg:self-start lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-0 lg:backdrop-blur-none">
            <div className="flex items-center gap-3">
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-lavender/10">
                <m.span className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-red-400 via-bright to-green-400" style={{ scaleX: progress }} />
              </div>
              <span className="shrink-0 rounded-full bg-royal/25 px-2.5 py-0.5 text-xs font-semibold text-lavender">
                {stage + 1} / {chapters.length}
              </span>
            </div>
            <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Chapters">
              {chapters.map((ch, i) => (
                <button
                  key={ch.k}
                  type="button"
                  role="tab"
                  aria-selected={i === stage}
                  onClick={() => jump(i)}
                  ref={(el) => {
                    if (el && i === stage && el.parentElement) {
                      const box = el.parentElement;
                      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
                    }
                  }}
                  className={cx(
                    "min-h-8 shrink-0 rounded-full border px-3 text-[0.72rem] font-medium transition-colors",
                    i === stage ? "border-bright bg-royal/30 text-white" : i < stage ? "border-lavender/15 text-lavender" : "border-lavender/10 text-lavender/50",
                  )}
                >
                  {label(i)}
                </button>
              ))}
            </div>

            <div className="noise relative min-h-0 flex-1 overflow-hidden rounded-[1.5rem] border border-lavender/12 bg-[radial-gradient(ellipse_at_50%_15%,#2a1660_0%,#0f0828_72%)] lg:rounded-[1.75rem]">
              <div className="grid-bg absolute inset-0 opacity-40" />
              <div className="relative flex h-full flex-col p-3 lg:p-5">
                <div className="flex items-center gap-2 border-b border-lavender/10 pb-2 text-[0.68rem] text-lavender/55">
                  <span className="flex gap-1" aria-hidden>
                    <i className="size-2 rounded-full bg-red-400/70" />
                    <i className="size-2 rounded-full bg-amber-300/70" />
                    <i className="size-2 rounded-full bg-green-400/70" />
                  </span>
                  <span className="ml-1 truncate">Threadline Boutique · {c.k}</span>
                  <span
                    className={cx(
                      "ml-auto flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 font-medium",
                      c.status[0] === "bad" ? "bg-red-400/15 text-red-200" : c.status[0] === "warn" ? "bg-amber-300/15 text-amber-100" : "bg-green-400/15 text-green-200",
                    )}
                  >
                    <span className={cx("size-1.5 rounded-full", c.status[0] === "bad" ? "bg-red-400" : c.status[0] === "warn" ? "animate-pulse bg-amber-300" : "bg-green-400")} />
                    <span className="max-w-[11rem] truncate">{c.status[1]}</span>
                  </span>
                </div>
                <div className="min-h-0 flex-1">
                  <FitBox key={stage}>
                    <c.Visual />
                  </FitBox>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter cards that scroll past */}
          <div ref={cardsRef} className="relative mt-4 grid gap-6 pb-[18svh] lg:mt-0 lg:gap-0 lg:pb-[30svh]">
            {chapters.map((ch, i) => (
              <article
                key={ch.k}
                data-i={i}
                ref={(el) => {
                  cardEls.current[i] = el;
                }}
                className="flex lg:min-h-[78svh] lg:items-center"
              >
                <div
                  className={cx(
                    "flex w-full flex-col gap-3 rounded-[1.75rem] border p-4 transition-[border-color,background-color,opacity] duration-500 sm:p-6",
                    i === stage ? "border-bright/40 bg-deep/45" : "border-lavender/10 bg-deep/20 opacity-60",
                  )}
                >
                  <p className="eyebrow">{i === 0 ? "The problem" : `Step ${String(i).padStart(2, "0")} · ${ch.k}`}</p>
                  <h4 className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">{ch.title}</h4>
                  <p className="text-[0.92rem] leading-relaxed text-mist/85">{ch.lead}</p>
                  <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    <InfoList title="What we do" items={ch.doing} />
                    <InfoList title={i === 0 ? "What Divya shares" : "What Divya gives us"} items={ch.give} />
                    <InfoList title="What she gets" items={ch.get} good />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {ch.facts.map(([v, l]) => (
                      <div key={l} className="rounded-xl border border-lavender/8 bg-midnight/55 p-2 text-center">
                        <p className="font-display text-base font-bold text-white">{v}</p>
                        <p className="text-[0.66rem] leading-tight text-lavender/60">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <p className="text-center text-xs text-lavender/45">Divya and Threadline Boutique are an illustrative example.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoList({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  return (
    <div className="rounded-xl border border-lavender/8 bg-midnight/55 p-3">
      <p className={cx("text-[0.66rem] font-semibold uppercase tracking-[0.14em]", good ? "text-green-300" : "text-bright")}>{title}</p>
      <ul className="mt-1.5 grid gap-1 text-[0.8rem] leading-snug text-mist/90">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <span className={cx("mt-[0.45rem] size-1.5 shrink-0 rounded-full", good ? "bg-green-400" : "bg-lavender")} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

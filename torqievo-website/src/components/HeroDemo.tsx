"use client";

import { useEffect, useRef, useState } from "react";
import { ProductArt, type ProductKey } from "./Products";
import { cx, useStages } from "./story/kit";

type Scenario = {
  tab: string;
  biz: string;
  query: string;
  cat: string;
  rating: string;
  reviews: string;
  banner: [string, string];
  items: { k: ProductKey; name: string; price: number }[];
  variant: { label: string; options: string[]; pick: number };
  extra: [string, number];
  tops: { k: ProductKey; name: string; sold: number }[];
  week: number[];
  rev: number;
  orders: number;
  repeat: number;
  visitors: number;
  feed: { icon: string; tint: string; title: string; sub: string }[];
  track: string[];
};

/** Sample numbers for illustration only. */
const scenarios: Scenario[] = [
  {
    tab: "Fashion store",
    biz: "Aira Fashion",
    query: "kurta sets online palakkad",
    cat: "Clothing store · Free delivery",
    rating: "4.8",
    reviews: "312",
    banner: ["New festive collection", "Sizes XS to XXL · Easy returns"],
    items: [
      { k: "kurta", name: "Kurta set", price: 1499 },
      { k: "saree", name: "Silk saree", price: 3450 },
      { k: "denim", name: "Denim jacket", price: 2199 },
      { k: "lehenga", name: "Party lehenga", price: 4999 },
    ],
    variant: { label: "Size", options: ["S", "M", "L", "XL"], pick: 1 },
    extra: ["Matching dupatta", 349],
    tops: [
      { k: "kurta", name: "Kurta sets", sold: 86 },
      { k: "saree", name: "Sarees", sold: 64 },
      { k: "denim", name: "Denim", sold: 48 },
    ],
    week: [8, 11, 10, 15, 19, 26, 31],
    rev: 48250,
    orders: 37,
    repeat: 38,
    visitors: 412,
    feed: [
      { icon: "🛍️", tint: "#9D71E8", title: "New order", sub: "Kurta set (M) · ₹1,848 · UPI" },
      { icon: "⭐", tint: "#fbbf24", title: "New 5★ review", sub: "“Lovely fit, quick delivery”" },
      { icon: "🔁", tint: "#4ade80", title: "Repeat customer", sub: "Meera ordered again" },
      { icon: "📦", tint: "#60a5fa", title: "Low stock", sub: "Kurta set (M) · 3 left" },
      { icon: "💬", tint: "#f472b6", title: "WhatsApp update sent", sub: "Order #A1042 out for delivery" },
    ],
    track: ["Order placed", "Packed", "Out for delivery", "Delivered"],
  },
  {
    tab: "Accessories",
    biz: "Luxe Accessories",
    query: "watches and handbags online",
    cat: "Accessories · Same-city delivery",
    rating: "4.7",
    reviews: "198",
    banner: ["Gifts they'll love", "Watches, bags & jewellery"],
    items: [
      { k: "watch", name: "Classic watch", price: 2899 },
      { k: "handbag", name: "Leather tote", price: 1999 },
      { k: "sunglasses", name: "Aviators", price: 899 },
      { k: "necklace", name: "Ruby pendant", price: 1299 },
    ],
    variant: { label: "Strap", options: ["Black", "Brown", "Steel"], pick: 1 },
    extra: ["Gift wrap", 99],
    tops: [
      { k: "watch", name: "Watches", sold: 72 },
      { k: "handbag", name: "Handbags", sold: 55 },
      { k: "necklace", name: "Jewellery", sold: 41 },
    ],
    week: [6, 9, 8, 12, 14, 22, 27],
    rev: 39600,
    orders: 29,
    repeat: 33,
    visitors: 355,
    feed: [
      { icon: "🛍️", tint: "#9D71E8", title: "New order", sub: "Classic watch · ₹2,998 · Card" },
      { icon: "🎁", tint: "#f472b6", title: "Gift wrap added", sub: "Note: “Happy birthday!”" },
      { icon: "🔁", tint: "#4ade80", title: "Repeat customer", sub: "Rahul ordered again" },
      { icon: "📦", tint: "#60a5fa", title: "Low stock", sub: "Leather tote · 2 left" },
      { icon: "⭐", tint: "#fbbf24", title: "New 5★ review", sub: "“Looks premium, fast delivery”" },
    ],
    track: ["Order placed", "Gift wrapped", "Out for delivery", "Delivered"],
  },
  {
    tab: "Bike & car accessories",
    biz: "MotoGear Hub",
    query: "bike helmet shop near me",
    cat: "Vehicle accessories · Fitting available",
    rating: "4.9",
    reviews: "426",
    banner: ["Ride safe this monsoon", "Search by your vehicle model"],
    items: [
      { k: "helmet", name: "Full-face helmet", price: 3299 },
      { k: "wheel", name: "Alloy wheel", price: 5499 },
      { k: "gloves", name: "Riding gloves", price: 799 },
      { k: "headlight", name: "LED headlight", price: 1199 },
    ],
    variant: { label: "Size", options: ["M", "L", "XL"], pick: 1 },
    extra: ["Anti-fog visor", 449],
    tops: [
      { k: "helmet", name: "Helmets", sold: 91 },
      { k: "headlight", name: "LED lights", sold: 63 },
      { k: "gloves", name: "Gloves", sold: 47 },
    ],
    week: [10, 12, 11, 16, 21, 29, 34],
    rev: 56800,
    orders: 44,
    repeat: 41,
    visitors: 518,
    feed: [
      { icon: "🛍️", tint: "#9D71E8", title: "New order", sub: "Full-face helmet (L) · ₹3,748 · UPI" },
      { icon: "🔧", tint: "#60a5fa", title: "Fitting booked", sub: "LED headlight · Sat 11 AM" },
      { icon: "🔁", tint: "#4ade80", title: "Repeat customer", sub: "Arjun ordered again" },
      { icon: "📦", tint: "#f59e0b", title: "Low stock", sub: "Helmet (L) · 4 left" },
      { icon: "⭐", tint: "#fbbf24", title: "New 5★ review", sub: "“Genuine product, great fit”" },
    ],
    track: ["Order placed", "Packed", "Out for delivery", "Delivered"],
  },
];

const STEPS = ["A customer searches on Google", "Finds your store and browses", "Picks a product and size", "Pays by UPI in seconds", "Order tracked, you get paid"];
const N = STEPS.length;
const STEP_MS = 3000;

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Smoothly counts a number towards its target. */
function useCount(target: number, ms = 900) {
  const [v, setV] = useState(target * 0.3);
  const from = useRef(v);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const a = from.current;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      const next = a + (target - a) * (1 - Math.pow(1 - k, 3));
      from.current = next;
      setV(next);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/** Hero demo: what happens after a TORQIEVO store goes live: the customer's phone and the owner's dashboard, side by side. */
export function HeroDemo() {
  const { ref, stage: t, setStage, visible } = useStages(scenarios.length * N, STEP_MS, N);
  const si = Math.floor(t / N);
  const stage = t % N;
  const sc = scenarios[si];
  const k = (stage + 1) / N;

  return (
    <div ref={ref}>
      {/* Scenario tabs */}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Example businesses">
        {scenarios.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            role="tab"
            aria-selected={i === si}
            onClick={() => setStage(i * N)}
            className={cx(
              "min-h-10 shrink-0 rounded-full border px-4 text-[0.8rem] font-medium transition-colors",
              i === si ? "border-royal bg-royal text-white" : "border-lavender/15 bg-deep/40 text-lavender/80 hover:text-white",
            )}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="noise relative mt-4 overflow-hidden rounded-[1.75rem] border border-lavender/12 bg-[radial-gradient(ellipse_at_30%_0%,#2a1660_0%,#120a30_55%,#0b0720_100%)] p-4 sm:p-6">
        {/* Progress */}
        <div className="flex gap-1" aria-hidden>
          {STEPS.map((s, i) => (
            <span key={s} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-lavender/12">
              <span
                key={`${t}-${i}-${visible}`}
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-royal to-lavender"
                style={i < stage ? { width: "100%" } : i === stage && visible ? { width: 0, animation: `bar-fill ${STEP_MS}ms linear forwards` } : { width: 0 }}
              />
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-[0.8rem] text-lavender">
          <p key={t} className="animate-[word-in_.5s_var(--ease-out-expo)]">
            <strong className="font-semibold text-white">Step {stage + 1}/{N}</strong> · {STEPS[stage]}
          </p>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-bright/30 bg-bright/10 px-2.5 py-1 text-[0.7rem]">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-green-400" /> Live
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[270px_1fr] lg:gap-6">
          <CustomerPhone key={String(visible)} sc={sc} stage={stage} si={si} />
          <OwnerDashboard sc={sc} stage={stage} k={k} />
        </div>

        <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-lavender/50">
          Illustration with sample numbers. Real results depend on your business, and we don&apos;t guarantee any specific revenue.
        </p>
      </div>
    </div>
  );
}

/* ───────── Customer phone ───────── */

function CustomerPhone({ sc, stage, si }: { sc: Scenario; stage: number; si: number }) {
  const p = sc.items[0];
  const total = p.price + sc.extra[1];
  const screen = (i: number) =>
    cx(
      "absolute inset-0 flex flex-col gap-2 px-3 pb-3 pt-9 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
      stage === i ? "opacity-100" : "pointer-events-none translate-y-3 scale-[.98] opacity-0",
    );
  const nav = (on: number) => (
    <div className="mt-auto grid grid-cols-4 border-t border-lavender/10 pt-2 text-center text-[0.55rem] text-lavender/45">
      {["Home", "Shop", "Cart", "Orders"].map((n, j) => (
        <span key={n} className={j === on ? "font-semibold text-lavender" : ""}>
          <span className={cx("mx-auto mb-0.5 block size-1.5 rounded-full", j === on ? "bg-bright" : "bg-lavender/20")} />
          {n}
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative mx-auto aspect-[9/17] w-full max-w-[240px] sm:max-w-[260px] rounded-[2.2rem] border-[6px] border-[#1c1236] bg-[#06040f] shadow-[0_30px_60px_-20px_rgb(106_47_200/0.6),inset_0_0_0_1px_rgb(255_255_255/0.06)]">
      <div className="absolute left-1/2 top-1.5 z-20 h-5 w-[4.5rem] -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute inset-x-5 top-2 z-20 flex justify-between text-[0.6rem] text-lavender/70">
        <span>9:41</span>
        <span>5G ▮▮▮</span>
      </div>
      <div className="relative h-full overflow-hidden rounded-[1.8rem]">
        {/* 0 · Search */}
        <div className={screen(0)}>
          <div className="flex items-center gap-2 rounded-full border border-[#2e2450] bg-[#1b1430] px-3 py-2 text-[0.7rem] text-white">
            <span aria-hidden>🔍</span>
            <span key={`q${si}-${stage}`} className="overflow-hidden whitespace-nowrap" style={{ animation: stage === 0 ? "typing 1.4s steps(26) forwards" : undefined }}>
              {sc.query}
            </span>
            <span className="-ml-1 h-3 w-px bg-bright" style={{ animation: "caret 1s steps(1) infinite" }} />
          </div>
          <div className="flex gap-1.5 text-[0.55rem]">
            {["Open now", "Top rated", "Delivers"].map((c) => (
              <span key={c} className="rounded-full border border-[#2e2450] bg-[#1b1430] px-2 py-0.5 text-lavender/75">{c}</span>
            ))}
          </div>
          <div className="relative h-20 overflow-hidden rounded-xl bg-gradient-to-br from-[#1a1435] to-[#231a45]">
            <div className="absolute inset-0 opacity-60 [background:repeating-linear-gradient(45deg,transparent_0_14px,rgb(157_113_232/0.1)_14px_15px),repeating-linear-gradient(-45deg,transparent_0_22px,rgb(157_113_232/0.08)_22px_23px)]" />
            <span className="absolute left-[30%] top-[38%] size-3.5 -rotate-45 rounded-[50%_50%_50%_0] bg-bright shadow-[0_0_0_6px_rgb(157_113_232/0.25)]" />
            <span className="absolute left-[64%] top-[24%] size-3 -rotate-45 rounded-[50%_50%_50%_0] bg-lavender/30" />
            <span className="absolute left-[76%] top-[60%] size-3 -rotate-45 rounded-[50%_50%_50%_0] bg-lavender/30" />
          </div>
          <div className="rounded-2xl border border-bright bg-[#160f2c] p-2.5 shadow-[0_0_0_3px_rgb(157_113_232/0.18)]">
            <p className="text-[0.8rem] font-semibold text-white">{sc.biz}</p>
            <p className="text-[0.62rem] text-lavender/70">
              <span className="tracking-wider text-amber-300">★★★★★</span> {sc.rating} ({sc.reviews})
            </p>
            <p className="text-[0.62rem] text-lavender/60">{sc.cat}</p>
            <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[0.58rem]">
              <span className="rounded-lg bg-royal py-1 text-white">Shop</span>
              <span className="rounded-lg bg-[#241a45] py-1 text-lavender">Call</span>
              <span className="rounded-lg bg-[#241a45] py-1 text-lavender">Directions</span>
            </div>
          </div>
          <div className="flex gap-2 rounded-2xl border border-[#2e2450] bg-[#160f2c] p-2 opacity-50">
            <ProductArt k={sc.items[2].k} still className="size-10 shrink-0 rounded-lg" />
            <div className="text-[0.62rem]">
              <p className="font-semibold text-white">Other store</p>
              <p className="text-lavender/60">No website · 3.9★</p>
            </div>
          </div>
          <div className="mt-auto rounded-2xl border border-[#2e2450] bg-[#160f2c] p-2.5 text-[0.6rem]">
            <p className="flex justify-between text-lavender/70">
              <span>Popular times</span>
              <span className="text-green-300">Busy now</span>
            </p>
            <div className="mt-1.5 flex h-8 items-end gap-1" aria-hidden>
              {[30, 45, 60, 85, 100, 70, 50, 35].map((h, i) => (
                <span key={i} className={cx("flex-1 rounded-sm", i === 4 ? "bg-bright" : "bg-lavender/20")} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>

        {/* 1 · Store */}
        <div className={screen(1)}>
          <div className="flex items-center justify-between">
            <span className="font-display text-[0.8rem] font-bold text-white">{sc.biz}</span>
            <span className="text-[0.65rem] text-lavender/60">🛒 0</span>
          </div>
          <div className="rounded-xl bg-gradient-to-r from-royal to-bright p-2.5 text-white">
            <p className="text-[0.78rem] font-bold leading-tight">{sc.banner[0]}</p>
            <p className="text-[0.58rem] text-white/85">{sc.banner[1]}</p>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {sc.items.map((it, i) => (
              <div key={it.name} className={cx("rounded-xl border bg-[#160f2c] p-1.5 text-[0.58rem]", i === 0 && stage === 1 ? "border-bright animate-[word-in_.6s_.3s_both]" : "border-[#2a2048]")}>
                <ProductArt k={it.k} still={stage !== 1} className="h-[3.4rem] rounded-lg" />
                <p className="mt-1 truncate font-semibold text-white">{it.name}</p>
                <p className="flex items-center justify-between text-lavender/65">
                  {inr(it.price)} <span className="rounded bg-royal px-1 font-bold text-white">+</span>
                </p>
              </div>
            ))}
          </div>
          {nav(1)}
        </div>

        {/* 2 · Product + cart */}
        <div className={screen(2)}>
          <ProductArt k={p.k} still={stage !== 2} className="h-28 shrink-0 rounded-2xl" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[0.8rem] font-semibold text-white">{p.name}</p>
              <p className="text-[0.62rem] text-green-300">In stock · ships today</p>
            </div>
            <p className="font-display text-[0.85rem] font-semibold text-white">{inr(p.price)}</p>
          </div>
          <div>
            <p className="text-[0.58rem] uppercase tracking-wider text-lavender/50">{sc.variant.label}</p>
            <div className="mt-1 flex gap-1">
              {sc.variant.options.map((o, i) => (
                <span key={o} className={cx("rounded-lg border px-2 py-1 text-[0.6rem]", i === sc.variant.pick ? "border-bright bg-royal/40 text-white" : "border-[#2e2450] text-lavender/70")}>
                  {o}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-[#2a2048] bg-[#160f2c] px-2.5 py-1.5 text-[0.62rem]">
            <Line a={`${p.name} · ${sc.variant.options[sc.variant.pick]}`} b={inr(p.price)} />
            <Line a={sc.extra[0]} b={inr(sc.extra[1])} />
            <Line a="Delivery" b={<span className="text-green-300">Free</span>} />
            <Line a={<strong className="text-white">Total</strong>} b={<strong className="text-white">{inr(total)}</strong>} last />
          </div>
          <span className="rounded-xl bg-gradient-to-r from-royal to-bright py-2 text-center text-[0.7rem] font-bold text-white">Checkout</span>
          {nav(2)}
        </div>

        {/* 3 · Pay */}
        <div className={screen(3)}>
          <p className="font-display text-[0.85rem] font-bold text-white">Pay {inr(total)}</p>
          <div className="grid grid-cols-3 gap-1 text-center text-[0.6rem]">
            {["GPay", "PhonePe", "Paytm"].map((u, i) => (
              <span key={u} className={cx("rounded-lg border py-1.5", i === 0 ? "border-bright bg-royal/30 text-white" : "border-[#2e2450] bg-[#1b1430] text-lavender/70")}>
                {u}
              </span>
            ))}
          </div>
          <div className="flex flex-col items-center gap-1.5 py-2 text-center">
            <span className="grid size-14 place-items-center rounded-full border-2 border-green-400 bg-green-400/15">
              <svg viewBox="0 0 24 24" className="w-7" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12l5 5 9-10" strokeDasharray="30" strokeDashoffset="30" style={{ animation: stage === 3 ? "tick-draw .6s .3s forwards" : undefined }} />
              </svg>
            </span>
            <p className="text-[0.85rem] font-bold text-white">Payment successful</p>
            <p className="text-[0.6rem] text-lavender/60">{inr(total)} paid to {sc.biz}</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#2a2048] bg-[#160f2c] p-2">
            <ProductArt k={p.k} still className="size-10 shrink-0 rounded-lg" />
            <div className="text-[0.6rem]">
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-lavender/60">+ {sc.extra[0]}</p>
            </div>
          </div>
          <p className="rounded-xl border border-[#2a2048] bg-[#160f2c] p-2 text-[0.6rem] text-lavender/80">🧾 Invoice sent on WhatsApp &amp; email</p>
          {nav(2)}
        </div>

        {/* 4 · Tracking */}
        <div className={screen(4)}>
          <div className="flex items-center justify-between">
            <p className="font-display text-[0.85rem] font-bold text-white">Order #A1042</p>
            <span className="rounded-full bg-green-400/15 px-2 py-0.5 text-[0.58rem] text-green-300">On the way</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#2a2048] bg-[#160f2c] p-2">
            <ProductArt k={p.k} still={stage !== 4} className="size-12 shrink-0 rounded-lg" />
            <div className="text-[0.62rem]">
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-lavender/60">{inr(total)} · Paid by UPI</p>
            </div>
          </div>
          <ol className="mt-1">
            {sc.track.map((s, i) => (
              <li key={s} className="relative flex gap-2 pb-2.5 text-[0.65rem]">
                {i < sc.track.length - 1 && <span className="absolute left-[4.5px] top-3.5 h-full w-px bg-[#3b2d66]" />}
                <span
                  className={cx(
                    "mt-1 size-2.5 shrink-0 rounded-full border-2",
                    i < 2 ? "border-green-400 bg-green-400" : i === 2 ? "animate-pulse border-lavender bg-bright" : "border-[#3b2d66] bg-[#2e2450]",
                  )}
                />
                <span>
                  <span className="block font-semibold text-white">{s}</span>
                  <span className="text-lavender/55">{["10:02 AM", "10:40 AM", "Now", "Arriving soon"][i]}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="rounded-xl border border-[#2a2048] bg-[#160f2c] p-2 text-[0.6rem] text-lavender/80">⭐ Rate your order after delivery</p>
          {nav(3)}
        </div>
      </div>
    </div>
  );
}

function Line({ a, b, last }: { a: React.ReactNode; b: React.ReactNode; last?: boolean }) {
  return (
    <div className={cx("flex justify-between gap-2 py-1", !last && "border-b border-dashed border-[#2e2450]")}>
      <span className="truncate text-lavender/75">{a}</span>
      <span className="shrink-0 text-lavender/90">{b}</span>
    </div>
  );
}

/* ───────── Owner dashboard ───────── */

function OwnerDashboard({ sc, stage, k }: { sc: Scenario; stage: number; k: number }) {
  const rev = useCount(sc.rev * (0.35 + 0.65 * k));
  const orders = useCount(sc.orders * (0.35 + 0.65 * k));
  const repeat = useCount(sc.repeat * (0.5 + 0.5 * k));
  const visitors = useCount(sc.visitors * (0.4 + 0.6 * k));

  const days = 3 + stage;
  const max = Math.max(...sc.week) * 1.12;
  const pts = sc.week.slice(0, days).map((v, i) => [i * 50, 120 - (v / max) * 110] as const);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  const last = pts[pts.length - 1];
  const all = sc.week.reduce((a, b) => a + b, 0);
  const weekTotal = (sc.rev * 4 * sc.week.slice(0, days).reduce((a, b) => a + b, 0)) / all;
  const feed = sc.feed.slice(0, stage + 1).reverse().slice(0, 3);

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-[1.4rem] border border-lavender/10 bg-midnight/70 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-semibold text-white">{sc.biz} · dashboard</p>
        <span className="rounded-full border border-bright/30 bg-bright/10 px-2.5 py-0.5 text-[0.7rem] text-lavender">Today</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Kpi label="Revenue" value={inr(rev)} note={`▲ up on last week`} />
        <Kpi label="Orders" value={String(Math.round(orders))} note={`+${2 + stage * 3} in the last hour`} />
        <Kpi label="Repeat customers" value={`${Math.round(repeat)}`} note="came back this month" />
        <Kpi label="Store visitors" value={String(Math.round(visitors))} note="from Google & Instagram" />
      </div>

      <div className="grid gap-3 sm:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 rounded-2xl border border-[#2a2048] bg-[#160f2c] p-3">
          <div className="flex justify-between text-[0.75rem] font-semibold text-lavender">
            <span>Sales this week</span>
            <span className="text-white tabular-nums">{inr(weekTotal)}</span>
          </div>
          <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="mt-2 h-28 w-full" aria-hidden>
            <defs>
              <linearGradient id="hd-line" x1="0" x2="1">
                <stop offset="0" stopColor="#6A2FC8" />
                <stop offset="1" stopColor="#D1B8FF" />
              </linearGradient>
              <linearGradient id="hd-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#9D71E8" stopOpacity=".35" />
                <stop offset="1" stopColor="#9D71E8" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#2a2048" />)}
            <path d={`${d} L${last[0]},120 L0,120Z`} fill="url(#hd-fill)" style={{ transition: "d .8s cubic-bezier(.16,1,.3,1)" }} />
            <path d={d} fill="none" stroke="url(#hd-line)" strokeWidth="2.5" strokeLinecap="round" style={{ transition: "d .8s cubic-bezier(.16,1,.3,1)" }} />
            <circle cx={last[0]} cy={last[1]} r="4" fill="#fff" stroke="#9D71E8" strokeWidth="2" style={{ transition: "cx .8s, cy .8s" }} />
          </svg>
          <div className="flex justify-between text-[0.6rem] text-lavender/45">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#2a2048] bg-[#160f2c] p-3">
          <p className="text-[0.75rem] font-semibold text-lavender">Top sellers</p>
          <ul className="mt-2 grid gap-2.5">
            {sc.tops.map((tp) => {
              const sold = Math.round(tp.sold * (0.5 + 0.5 * k));
              return (
                <li key={tp.name} className="flex items-center gap-2">
                  <ProductArt k={tp.k} still className="size-8 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between text-[0.68rem]">
                      <span className="truncate text-mist">{tp.name}</span>
                      <span className="text-lavender/55">{sold} sold</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#241a45]">
                      <span className="block h-full rounded-full bg-gradient-to-r from-royal to-lavender transition-[width] duration-700" style={{ width: `${tp.sold * (0.55 + 0.45 * k)}%` }} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-[#2a2048] bg-[#160f2c] p-3">
        <div className="flex justify-between text-[0.75rem]">
          <span className="font-semibold text-lavender">Live activity</span>
          <span className="text-lavender/45">auto-updating</span>
        </div>
        <ul className="mt-2 grid gap-1.5">
          {feed.map((f, i) => (
            <li
              key={`${sc.biz}-${f.title}-${f.sub}`}
              className="flex items-center gap-2.5 rounded-xl border border-[#2e2450] bg-[#1b1430] px-2.5 py-2 text-[0.72rem]"
              style={i === 0 ? { animation: "feed-in .5s cubic-bezier(.16,1,.3,1) both" } : undefined}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg text-sm" style={{ background: `${f.tint}22` }} aria-hidden>
                {f.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-white">{f.title}</span>
                <span className="block truncate text-lavender/60">{f.sub}</span>
              </span>
              <span className="shrink-0 text-[0.62rem] text-lavender/45">{i === 0 ? "just now" : `${i * 2} min ago`}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#2a2048] bg-[#160f2c] p-2.5">
      <p className="truncate text-[0.65rem] text-lavender/55">{label}</p>
      <p className="font-display text-lg font-bold tabular-nums text-white sm:text-xl">{value}</p>
      <p className="truncate text-[0.62rem] text-green-300">{note}</p>
    </div>
  );
}

"use client";

import type { StoryKey } from "@/lib/plans";
import { Symbol } from "../Symbol";
import { ProductArt } from "../Products";
import { IconCheck, IconPhone, IconPin, IconWhatsApp } from "../Icons";
import { Bar, Browser, Phone, StoryFrame, Toast, cx, show, useStages } from "./kit";

type P = { captions: string[]; label: string };

export function Story({ story, captions, label }: P & { story: StoryKey }) {
  const map = { profile: ProfileStory, ecommerce: EcommerceStory, mobile: MobileStory, software: SoftwareStory, maintenance: MaintenanceStory };
  const C = map[story];
  return <C captions={captions} label={label} />;
}

function useFrame(captions: string[], interval?: number) {
  const s = useStages(captions.length, interval);
  const frame = (label: string, children: React.ReactNode) => (
    <StoryFrame captions={captions} stage={s.stage} setStage={s.setStage} innerRef={s.ref} label={label}>
      {children}
    </StoryFrame>
  );
  return { ...s, frame };
}

/* ───────────── Business Web Profile ───────────── */
function ProfileStory({ captions, label }: P) {
  const { stage, frame } = useFrame(captions);
  return frame(
    label,
    <div className="absolute inset-0 grid place-items-center p-4">
      {/* Google search */}
      <div className={cx("absolute inset-x-[8%] top-[12%] sm:inset-x-[22%]", show(stage <= 1, "-translate-y-4"))}>
        <div className="rounded-2xl border border-[#2e2450] bg-[#160f2c] p-3 text-mist shadow-2xl">
          <div className="flex items-center gap-2 rounded-full border border-[#2e2450] bg-[#1b1430] px-3 py-2 text-xs">
            <span aria-hidden>🔍</span>
            <span className="overflow-hidden whitespace-nowrap border-r-2 border-[#4285F4] pr-0.5" style={{ animation: stage === 0 ? "typing 1.6s steps(20) forwards" : "none", width: stage === 0 ? undefined : "auto" }}>
              best salon near me
            </span>
          </div>
          <div className="mt-3 grid gap-2">
            <div className={cx("rounded-xl p-2 transition-all duration-500", stage === 1 ? "bg-[#6A2FC8]/10 ring-2 ring-bright" : "")}>
              <p className="text-[0.55rem] text-lavender/50">glowstudio.in</p>
              <p className="text-xs font-semibold text-white">Glow Studio · Salon & Spa, Palakkad</p>
              <p className="text-[0.6rem] text-lavender/70"><span className="text-amber-300">★★★★★</span> · Open now · Book online</p>
            </div>
            <div className="rounded-xl p-2 opacity-50">
              <div className="h-1.5 w-24 rounded bg-white/15" />
              <div className="mt-1.5 h-1.5 w-40 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      {/* Profile on phone */}
      <Phone className={cx("absolute h-[86%] w-[42%] max-w-[210px] sm:w-[26%]", show(stage >= 2, "translate-y-10"))}>
        <div className="h-full overflow-hidden p-2.5 pt-5">
          <div className="h-[30%] rounded-xl bg-gradient-to-br from-[#c86fc9] via-royal to-deep p-2">
            <p className="text-[0.6rem] font-bold text-white">Glow Studio</p>
            <p className="text-[0.5rem] text-white/80">Salon & Spa · Palakkad</p>
          </div>
          <div className={cx("mt-2", show(stage >= 2))} style={{ transitionDelay: "150ms" }}>
            <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-lavender/60">Services</p>
            <div className="mt-1 grid grid-cols-3 gap-1">
              {["Hair", "Spa", "Bridal"].map((t) => (
                <span key={t} className="rounded-md bg-white/[0.07] py-1 text-center text-[0.5rem] text-mist">{t}</span>
              ))}
            </div>
          </div>
          <div className={cx("mt-2 grid grid-cols-3 gap-1", show(stage >= 2))} style={{ transitionDelay: "300ms" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-square rounded-md bg-gradient-to-br from-bright/40 to-deep" />
            ))}
          </div>
          <p className={cx("mt-2 text-[0.55rem] text-amber-300", show(stage >= 2))} style={{ transitionDelay: "450ms" }}>
            ★★★★★ <span className="text-lavender/60">“Loved it!”</span>
          </p>
          <div className="absolute inset-x-2.5 bottom-2.5 grid grid-cols-3 gap-1">
            {[
              { i: <IconPhone className="size-3" />, c: "bg-white/10" },
              { i: <IconWhatsApp className="size-3" />, c: "bg-green-500" },
              { i: <IconPin className="size-3" />, c: "bg-royal" },
            ].map((b, k) => (
              <span key={k} className={cx("grid h-7 place-items-center rounded-lg text-white transition-transform duration-500", b.c, stage === 3 && "scale-110 animate-pulse")}>
                {b.i}
              </span>
            ))}
          </div>
        </div>
      </Phone>
      <Toast on={stage === 4} title="New enquiry · Anjali" sub="Bridal makeup on 14 Feb?" className="right-[4%] top-[14%] sm:right-[14%]" tone="good" />
      <Toast on={stage >= 2 && stage < 4} title="Built by TORQIEVO" sub="Mobile-first & Google-ready" className="bottom-[8%] left-[4%] sm:left-[12%]" tone="brand" />
    </div>,
  );
}

/* ───────────── Web Apps & E-commerce ───────────── */
function EcommerceStory({ captions, label }: P) {
  const { stage, frame } = useFrame(captions, 2800);
  const items = [
    { k: "kurta" as const, n: "Kurta set", p: "₹1,499" },
    { k: "saree" as const, n: "Silk saree", p: "₹3,450" },
    { k: "denim" as const, n: "Denim jacket", p: "₹2,199" },
    { k: "sneakers" as const, n: "Sneakers", p: "₹1,899" },
  ];
  const orders = [
    { n: "Priya · Kurta set (M)", s: "UPI · Packed", on: stage >= 3 },
    { n: "Rahul · Denim jacket (L)", s: "COD · Shipped", on: stage >= 3 },
    { n: "Meera · Silk saree", s: "Card · Delivered", on: stage >= 4 },
  ];
  return frame(
    label,
    <div className="absolute inset-0 p-3 sm:p-6">
      {/* Shopper phone */}
      <Phone className={cx("absolute left-[4%] top-[6%] h-[88%] w-[46%] max-w-[210px] sm:left-[8%] sm:w-[30%]", show(true))}>
        <div className="relative h-full p-2 pt-5">
          {/* catalogue */}
          <div className={cx("absolute inset-2 top-5", show(stage <= 1, "-translate-x-4"))}>
            <p className="text-[0.6rem] font-bold text-white">Aira Fashion</p>
            <div className="mt-1 rounded-md bg-gradient-to-r from-royal to-bright px-1.5 py-1 text-[0.48rem] font-semibold text-white">New festive collection</div>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              {items.map((it, i) => (
                <div key={it.n} className={cx("rounded-md border bg-white/[0.04] p-1 transition-colors duration-500", i === 0 && stage === 1 ? "border-bright" : "border-transparent")}>
                  <ProductArt k={it.k} still={stage > 1} className="h-10 rounded" />
                  <p className="mt-0.5 truncate text-[0.45rem] text-mist">{it.n}</p>
                  <p className="text-[0.45rem] text-lavender/60">{it.p}</p>
                </div>
              ))}
            </div>
            <div className={cx("mt-1.5 flex gap-1", show(stage === 1))}>
              {["S", "M", "L", "XL"].map((z) => (
                <span key={z} className={cx("rounded px-1.5 py-0.5 text-[0.45rem]", z === "M" ? "bg-royal text-white" : "bg-white/10 text-lavender/70")}>{z}</span>
              ))}
              <span className="ml-auto rounded bg-green-500 px-1.5 py-0.5 text-[0.45rem] font-semibold text-white">Added ✓</span>
            </div>
          </div>
          {/* checkout */}
          <div className={cx("absolute inset-2 top-5", show(stage >= 2, "translate-x-4"))}>
            <p className="text-[0.6rem] font-bold text-white">Checkout</p>
            <div className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1">
              <ProductArt k="kurta" still className="size-8 shrink-0 rounded" />
              <span className="text-[0.48rem] text-mist">Kurta set · M<br /><span className="text-lavender/60">₹1,499</span></span>
            </div>
            <div className="mt-1.5 grid gap-1">
              {["UPI", "Card", "Cash on delivery"].map((m, i) => (
                <span key={m} className={cx("rounded-md border px-1.5 py-1 text-[0.48rem]", i === 0 ? "border-bright bg-royal/30 text-white" : "border-white/10 text-lavender/70")}>{m}</span>
              ))}
            </div>
            <span className={cx("mt-2 block rounded-md py-1 text-center text-[0.5rem] font-semibold text-white transition-colors", stage >= 3 ? "bg-green-500" : "bg-royal")}>
              {stage >= 3 ? "Paid ✓ · Order #A1042" : "Pay ₹1,499"}
            </span>
          </div>
        </div>
      </Phone>

      {/* Owner dashboard */}
      <Browser className={cx("absolute bottom-[6%] right-[3%] top-[10%] w-[50%] sm:right-[6%] sm:w-[56%]", show(stage >= 2, "translate-x-6"))} url="admin.airafashion.in">
        <div className="grid gap-1.5 p-2 sm:p-3">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-white/[0.05] p-1.5">
              <p className="text-[0.5rem] text-lavender/60">Orders today</p>
              <p className="font-display text-sm font-semibold text-white sm:text-lg">{18 + Math.max(0, stage - 1) * 3}</p>
            </div>
            <div className="rounded-lg bg-white/[0.05] p-1.5">
              <p className="text-[0.5rem] text-lavender/60">Sales (sample)</p>
              <p className="font-display text-sm font-semibold text-white sm:text-lg">₹{(26400 + Math.max(0, stage - 1) * 1499).toLocaleString("en-IN")}</p>
            </div>
          </div>
          <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-lavender/60">Latest orders</p>
          {orders.map((o) => (
            <div key={o.n} className={cx("flex items-center justify-between rounded-md bg-white/[0.05] px-1.5 py-1", show(o.on, "-translate-x-3"))}>
              <span className="truncate text-[0.5rem] text-mist">{o.n}</span>
              <span className="shrink-0 rounded-full bg-green-500/20 px-1 text-[0.42rem] text-green-300">{o.s}</span>
            </div>
          ))}
        </div>
      </Browser>
      <Toast on={stage === 2} title="Payment received" sub="₹1,499 via UPI · Priya" className="right-[4%] top-[2%] sm:right-[10%]" />
      <Toast on={stage === 4} title="Low stock: Kurta set (M)" sub="3 left · reorder now" className="bottom-[2%] right-[4%] sm:right-[10%]" tone="warn" />
    </div>,
  );
}

/* ───────────── Mobile App ───────────── */
function MobileStory({ captions, label }: P) {
  const { stage, frame } = useFrame(captions);
  return frame(
    label,
    <div className="absolute inset-0 grid place-items-center">
      {/* Design wireframes */}
      <div className={cx("absolute flex gap-3", show(stage === 0, "scale-90"))}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 w-20 rounded-xl border border-dashed border-lavender/40 p-2 sm:h-52 sm:w-28" style={{ transform: `rotate(${(i - 1) * 6}deg)` }}>
            <Bar w="60%" />
            <div className="mt-2 h-10 rounded-md border border-dashed border-lavender/30" />
            <Bar w="80%" className="mt-2" />
            <Bar w="50%" className="mt-1.5" />
          </div>
        ))}
      </div>

      {/* Android + iOS */}
      <div className={cx("absolute flex items-end gap-4", show(stage >= 1 && stage <= 2, "translate-y-8"))}>
        {["Android", "iOS"].map((os) => (
          <div key={os} className="text-center">
            <Phone className="h-44 w-24 sm:h-56 sm:w-28">
              <div className="p-2 pt-5">
                <div className="h-14 rounded-lg bg-gradient-to-br from-[#ff8a3d] to-[#e0453a] p-1.5">
                  <p className="text-[0.55rem] font-bold text-white">Spice Garden</p>
                  <p className="text-[0.45rem] text-white/80">Order in 2 taps</p>
                </div>
                {[0, 1, 2].map((r) => (
                  <div key={r} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/[0.06] p-1">
                    <span className="size-5 rounded bg-white/15" />
                    <Bar w="55%" />
                  </div>
                ))}
              </div>
            </Phone>
            <p className="mt-2 text-[0.65rem] text-lavender/70">{os}</p>
          </div>
        ))}
      </div>
      <div className={cx("absolute bottom-[10%] flex gap-2", show(stage === 2, "translate-y-4"))}>
        {["Google Play", "App Store"].map((s) => (
          <span key={s} className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-black px-3 py-1.5 text-[0.6rem] font-semibold text-white">
            <IconCheck className="size-3 text-green-400" /> Live on {s}
          </span>
        ))}
      </div>

      {/* Home screen + notification */}
      <Phone className={cx("absolute h-[80%] w-[40%] max-w-[190px] sm:w-[22%]", show(stage >= 3, "translate-y-10"))}>
        <div className="grid grid-cols-4 gap-2 p-3 pt-8">
          {Array.from({ length: 12 }).map((_, i) =>
            i === 5 ? (
              <span key={i} className="grid aspect-square place-items-center rounded-xl bg-gradient-to-br from-[#ff8a3d] to-[#e0453a] text-[0.5rem] font-bold text-white ring-2 ring-white/60">SG</span>
            ) : (
              <span key={i} className="aspect-square rounded-xl bg-white/[0.08]" />
            ),
          )}
        </div>
        <div className={cx("absolute inset-x-2 top-6 rounded-xl bg-white/90 p-2 text-[#111]", show(stage >= 3, "-translate-y-6"))}>
          <p className="text-[0.55rem] font-bold">Spice Garden · now</p>
          <p className="text-[0.5rem]">New arrivals are here! Tap to shop 🛍️</p>
        </div>
      </Phone>
      <Toast on={stage === 4} title="New order · ₹640" sub="From the push notification" className="right-[4%] top-[10%] sm:right-[14%]" />
    </div>,
  );
}

/* ───────────── Custom Software ───────────── */
function SoftwareStory({ captions, label }: P) {
  const { stage, frame } = useFrame(captions);
  const chaos = [
    { t: "Stock? ask Ravi", c: "bg-amber-200 text-black", x: "left-[8%] top-[12%]", r: "-6deg" },
    { t: "Invoice #231 ??", c: "bg-pink-200 text-black", x: "right-[10%] top-[16%]", r: "5deg" },
    { t: "Excel v7_final", c: "bg-green-200 text-black", x: "left-[14%] bottom-[18%]", r: "4deg" },
    { t: "Call supplier!!", c: "bg-sky-200 text-black", x: "right-[14%] bottom-[14%]", r: "-5deg" },
  ];
  const flow = ["Order", "Billing", "Stock", "Report"];
  return frame(
    label,
    <div className="absolute inset-0">
      {chaos.map((n, i) => (
        <div
          key={n.t}
          className={cx("absolute rounded-md px-2.5 py-2 text-[0.65rem] font-semibold shadow-lg transition-all duration-700", n.c, n.x, stage === 0 ? "opacity-100" : "scale-50 opacity-0")}
          style={{ transform: stage === 0 ? `rotate(${n.r})` : undefined, transitionDelay: `${i * 60}ms` }}
        >
          {n.t}
        </div>
      ))}
      <div className={cx("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center", show(stage === 0))}>
        <p className="font-display text-3xl font-bold text-red-300/90">😩</p>
        <p className="text-xs text-lavender/70">Hours lost every day</p>
      </div>

      {/* Mapping the flow */}
      <div className={cx("absolute inset-x-[6%] top-1/2 flex -translate-y-1/2 items-center justify-between sm:inset-x-[14%]", show(stage >= 1 && stage <= 2))}>
        {flow.map((f, i) => (
          <div key={f} className="flex flex-1 items-center">
            <div className={cx("grid size-14 place-items-center rounded-2xl border text-[0.62rem] font-semibold transition-all duration-700 sm:size-16", stage >= 2 ? "border-bright bg-royal/40 text-white" : "border-dashed border-lavender/40 text-lavender")} style={{ transitionDelay: `${i * 120}ms` }}>
              {f}
            </div>
            {i < flow.length - 1 && <div className={cx("mx-1 h-px flex-1 transition-all duration-700", stage >= 2 ? "bg-bright" : "bg-lavender/25")} />}
          </div>
        ))}
      </div>

      {/* Automated system */}
      <Browser className={cx("absolute inset-x-[6%] top-[10%] bottom-[12%] sm:inset-x-[16%]", show(stage >= 3, "scale-95"))} url="ops.yourbusiness.in">
        <div className="grid gap-2 p-3">
          {["Invoice #232 generated & sent on WhatsApp", "Low stock alert: Basmati rice (5 kg left)", "Daily sales report emailed to owner", "Supplier reorder created automatically"].map((t, i) => (
            <div key={t} className={cx("flex items-center gap-2 rounded-lg bg-white/[0.05] px-2.5 py-2 text-[0.62rem] text-mist", show(stage >= 3, "-translate-x-4"))} style={{ transitionDelay: `${i * 150}ms` }}>
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-green-500/20 text-green-300"><IconCheck className="size-3" /></span>
              {t}
              <span className="ml-auto text-[0.5rem] text-lavender/50">auto</span>
            </div>
          ))}
        </div>
      </Browser>
      <Toast on={stage === 4} title="Hours saved every day" sub="Your team focuses on customers" className="bottom-[4%] left-1/2 -translate-x-1/2" tone="good" />
    </div>,
  );
}

/* ───────────── Maintenance ───────────── */
function MaintenanceStory({ captions, label }: P) {
  const { stage, frame } = useFrame(captions);
  const checks = [
    { t: "Security updates", s: "12 patches installed" },
    { t: "Backup", s: "Saved · 2.4 GB" },
    { t: "Uptime", s: "Online all month" },
    { t: "Your requests", s: "Prices updated · 15 min" },
  ];
  return frame(
    label,
    <div className="absolute inset-0 grid place-items-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-lavender/15 bg-midnight/70 p-4 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Symbol className="size-6" title="" />
            <p className="font-display text-sm font-semibold text-white">Health monitor</p>
          </div>
          <span className={cx("rounded-full px-2 py-0.5 text-[0.6rem] font-semibold transition-colors duration-700", stage === 4 ? "bg-green-500/20 text-green-300" : "bg-amber-400/15 text-amber-200")}>
            {stage === 4 ? "All healthy" : "Checking…"}
          </span>
        </div>
        {/* Heartbeat */}
        <svg viewBox="0 0 300 40" className="mt-3 h-10 w-full text-bright" aria-hidden>
          <path d="M0 20 H90 L100 6 L112 34 L122 12 L130 20 H190 L200 6 L212 34 L222 12 L230 20 H300" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="420" style={{ animation: "dash 2.4s linear infinite" }} />
        </svg>
        <ul className="mt-2 grid gap-2">
          {checks.map((c, i) => {
            const done = stage > i || stage === 4;
            const active = stage === i;
            return (
              <li key={c.t} className={cx("flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-500", active ? "bg-royal/25" : "bg-white/[0.04]")}>
                <span className={cx("grid size-6 shrink-0 place-items-center rounded-full transition-all duration-500", done ? "bg-green-500/25 text-green-300" : active ? "animate-spin border-2 border-bright/30 border-t-bright" : "bg-white/10")}>
                  {done && <IconCheck className="size-3.5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.7rem] font-semibold text-mist">{c.t}</span>
                  <span className="block text-[0.6rem] text-lavender/60">{done ? c.s : active ? "Working…" : "Scheduled"}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>,
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Symbol } from "../Symbol";
import { IconCheck } from "../Icons";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Fade/slide visibility helper for stage-based scenes. */
export const show = (on: boolean, from = "translate-y-3") =>
  cx("transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]", on ? "opacity-100 scale-100" : cx("opacity-0 pointer-events-none", from));

/**
 * Advances a stage counter while the element is on screen.
 * - Starts the moment a good part of it is on screen, from step 1, so visitors never land in the middle.
 * - Every time it comes back after leaving the screen, it restarts from the beginning of the current block.
 * - Pauses when off-screen or when the browser tab is hidden, to save battery.
 */
export function useStages(count: number, interval = 2600, block = count) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // "In view" = a good part of the animation is on screen (40% of it, or 40% of the screen for tall ones).
    // It restarts from the beginning each time it comes back after leaving the screen completely.
    let left = true;
    const io = new IntersectionObserver(
      ([e]) => {
        const vh = window.innerHeight || 1;
        const need = Math.min(e.boundingClientRect.height, vh) * 0.4;
        const inView = e.isIntersecting && e.intersectionRect.height >= need;
        if (!e.isIntersecting) left = true;
        if (inView && left) {
          left = false;
          setStage((st) => st - (st % block));
        }
        setVisible(inView);
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(el);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [block]);

  useEffect(() => {
    if (!visible || tabHidden || reduce) return;
    const t = setTimeout(() => setStage((st) => (st + 1) % count), interval);
    return () => clearTimeout(t);
  }, [stage, visible, tabHidden, reduce, count, interval]);

  return { ref, stage, setStage, visible, reduce: !!reduce };
}

export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("rounded-[1.6rem] border border-lavender/20 bg-gradient-to-b from-[#1b1040] to-midnight p-1.5 shadow-[0_30px_70px_-20px_rgb(106_47_200/0.6)]", className)}>
      <div className="relative h-full overflow-hidden rounded-[1.25rem] bg-[#0e0928]">
        <div className="absolute left-1/2 top-1.5 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/15" />
        {children}
      </div>
    </div>
  );
}

export function Browser({ children, className, url = "yourbusiness.com" }: { children: React.ReactNode; className?: string; url?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-2xl border border-lavender/15 bg-[#0e0928] shadow-[0_30px_70px_-25px_rgb(106_47_200/0.6)]", className)}>
      <div className="flex items-center gap-1.5 border-b border-lavender/10 px-3 py-2">
        <span className="size-2 rounded-full bg-red-400/70" />
        <span className="size-2 rounded-full bg-amber-300/70" />
        <span className="size-2 rounded-full bg-green-400/70" />
        <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.06] px-2 py-0.5 text-[0.6rem] text-lavender/60">🔒 {url}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function Toast({ on, title, sub, className, tone = "good" }: { on: boolean; title: string; sub?: string; className?: string; tone?: "good" | "brand" | "warn" }) {
  const toneCls = tone === "good" ? "bg-green-500/20 text-green-300" : tone === "warn" ? "bg-amber-400/20 text-amber-200" : "bg-bright/20 text-lavender";
  return (
    <div className={cx("glass absolute z-20 flex items-center gap-2 rounded-2xl !bg-midnight/80 px-3 py-2 shadow-xl", show(on, "translate-y-4 scale-95"), className)}>
      <span className={cx("grid size-7 shrink-0 place-items-center rounded-full", toneCls)}>
        {tone === "brand" ? <Symbol className="size-4" title="" /> : <IconCheck className="size-4" />}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[0.68rem] font-semibold leading-tight text-mist">{title}</p>
        {sub && <p className="truncate text-[0.6rem] leading-tight text-lavender/60">{sub}</p>}
      </div>
    </div>
  );
}

export const Bar = ({ w, className }: { w: string; className?: string }) => (
  <div className={cx("h-1.5 rounded-full bg-white/15", className)} style={{ width: w }} />
);

/** Frame + caption + progress dots shared by every story. */
export function StoryFrame({
  captions,
  stage,
  setStage,
  innerRef,
  children,
  label,
}: {
  captions: string[];
  stage: number;
  setStage: (n: number) => void;
  innerRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <figure ref={innerRef} className="relative">
      <div
        className="noise relative aspect-[4/3.4] overflow-hidden rounded-[2rem] border border-lavender/12 bg-[radial-gradient(ellipse_at_50%_30%,#2a1660_0%,#0b0720_70%)] sm:aspect-[16/10]"
        role="img"
        aria-label={`${label}: ${captions.join(", ")}`}
      >
        <div className="grid-bg absolute inset-0 opacity-60" />
        {children}
      </div>
      <figcaption className="mt-4 flex flex-col items-center gap-3 text-center">
        <p key={stage} className="min-h-[2.75rem] animate-[word-in_.6s_var(--ease-out-expo)] font-display text-base font-medium text-mist sm:text-lg">
          <span className="mr-2 text-bright">{String(stage + 1).padStart(2, "0")}</span>
          {captions[stage]}
        </p>
        <div className="flex gap-1.5" role="tablist" aria-label="Story steps">
          {captions.map((c, i) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={i === stage}
              aria-label={`Step ${i + 1}: ${c}`}
              onClick={() => setStage(i)}
              className="grid h-6 place-items-center px-0.5"
            >
              <span className={cx("block h-1.5 rounded-full transition-all duration-500", i === stage ? "w-8 bg-bright" : "w-3 bg-lavender/25")} />
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

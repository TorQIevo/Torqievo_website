"use client";

import { Symbol } from "./Symbol";

/**
 * Splash screen. Rendered on the server so it covers the page from the very first paint.
 * It plays with CSS only (no JavaScript wait), shows once per browser session and can be tapped to skip.
 * The inline script in layout.tsx decides whether it shows and unlocks scrolling.
 */
export function Splash() {
  const skip = () => document.documentElement.classList.add("splash-done");
  return (
    <div className="splash" onClick={skip} aria-hidden="true">
      <div className="relative flex flex-col items-center">
        <span className="splash-ring" style={{ top: "-12%" }} />
        <Symbol className="splash-mark" bladeClassName="splash-blade" chevronClassName="splash-chevron" animated />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark-dark.svg" alt="" className="splash-word" width={260} height={45} />
        <p className="splash-tag eyebrow !text-[0.62rem] !tracking-[0.32em] text-lavender/80">
          Where Ideas Evolve into Solutions
        </p>
      </div>
    </div>
  );
}

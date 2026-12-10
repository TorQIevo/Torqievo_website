"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { IconPhone, IconWhatsApp } from "./Icons";
import { scrollToId } from "./SmoothScroll";

/** One-tap actions pinned to the bottom of phones once the visitor scrolls past the hero. */
export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const inContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 && contact.getBoundingClientRect().bottom > 0 : false;
      setShow(window.scrollY > window.innerHeight * 0.6 && !inContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+var(--safe-bottom))] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${
        show ? "translate-y-0" : "translate-y-[130%]"
      }`}
    >
      <div className="glass grid grid-cols-[auto_auto_1fr] gap-2 rounded-full !bg-midnight/80 p-1.5 shadow-[0_20px_50px_-10px_rgb(0_0_0/0.8)]">
        <a href={site.phoneHref} aria-label="Call TORQIEVO" className="grid size-12 place-items-center rounded-full bg-white/[0.06] text-mist">
          <IconPhone className="size-5" />
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp TORQIEVO" className="grid size-12 place-items-center rounded-full bg-green-500/90 text-white">
          <IconWhatsApp className="size-5" />
        </a>
        <Link href="/#contact" onClick={(e) => { if (location.pathname === "/") { e.preventDefault(); scrollToId("contact"); } }} className="btn btn-primary !min-h-12 !text-sm">
          Start a project
        </Link>
      </div>
    </div>
  );
}

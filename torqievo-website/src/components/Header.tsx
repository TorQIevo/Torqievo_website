"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site, whatsappLink } from "@/lib/site";
import { IconClose, IconMenu, IconPhone, IconWhatsApp } from "./Icons";
import { scrollToId } from "./SmoothScroll";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    if (!onHome) return;
    const ids = nav.map((n) => n.href.split("#")[1]).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    const id = href.split("#")[1];
    if (onHome && id) {
      e.preventDefault();
      setOpen(false);
      // Wait for the menu to close before scrolling.
      setTimeout(() => scrollToId(id), open ? 280 : 0);
      history.replaceState(null, "", `#${id}`);
    } else setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "bg-midnight/75 shadow-[0_1px_0_rgb(209_184_255/0.08)] backdrop-blur-xl" : "bg-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" className="focus-ring -ml-1 flex items-center rounded-lg p-1" aria-label="TORQIEVO home" onClick={(e) => {
            if (onHome) { e.preventDefault(); setOpen(false); const l = (window as unknown as { __lenis?: { scrollTo(t: number): void } }).__lenis; if (l) l.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" }); }
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-horizontal-dark.svg" alt="TORQIEVO" width={170} height={34} className="h-7 w-auto sm:h-8" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((n) => {
              const hash = n.href.split("#")[1];
              const isActive = hash ? onHome && active === hash : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  className={`focus-ring relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors ${
                    isActive ? "text-white" : "text-lavender/70 hover:text-white"
                  }`}
                >
                  {isActive && <span className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]" />}
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/#contact" onClick={(e) => go(e, "/#contact")} className="btn btn-primary !hidden !min-h-[42px] !px-5 !text-sm sm:!inline-flex">
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="focus-ring grid size-11 place-items-center rounded-full border border-lavender/15 bg-white/[0.04] text-mist lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <IconClose className="size-5" /> : <IconMenu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-midnight/95 backdrop-blur-2xl transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div className="relative flex h-full flex-col overflow-y-auto px-6 pb-[calc(2rem+var(--safe-bottom))] pt-[calc(6rem+env(safe-area-inset-top,0px))]">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => go(e, n.href)}
                className="group flex items-center justify-between border-b border-lavender/10 py-4 font-display text-[1.65rem] font-semibold text-mist transition-all duration-500"
                style={{
                  transitionDelay: open ? `${80 + i * 50}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(16px)",
                }}
              >
                {n.label}
                <span className="text-sm font-normal text-bright/70">0{i + 1}</span>
              </Link>
            ))}
          </nav>
          <div
            className="mt-auto grid gap-3 pt-10 transition-all duration-500"
            style={{ transitionDelay: open ? "420ms" : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(16px)" }}
          >
            <Link href="/#contact" tabIndex={open ? 0 : -1} onClick={(e) => go(e, "/#contact")} className="btn btn-primary w-full">
              Start a project
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={site.phoneHref} tabIndex={open ? 0 : -1} className="btn btn-ghost w-full">
                <IconPhone className="size-4" /> Call
              </a>
              <a href={whatsappLink()} tabIndex={open ? 0 : -1} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                <IconWhatsApp className="size-4" /> WhatsApp
              </a>
            </div>
            <p className="pt-2 text-center text-xs text-lavender/50">{site.tagline}</p>
          </div>
        </div>
      </div>
    </>
  );
}

import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { industryPages, locationPages, servicePages } from "@/lib/landing";
import { ProductHuntBadge } from "./ProductHuntBadge";
import { IconFacebook, IconInstagram, IconLinkedIn, IconMail, IconPhone, IconPin, IconWhatsApp, IconXSocial, IconYouTube } from "./Icons";
import { Symbol } from "./Symbol";

const socialIcons = {
  instagram: { Icon: IconInstagram, label: "Instagram" },
  facebook: { Icon: IconFacebook, label: "Facebook" },
  linkedin: { Icon: IconLinkedIn, label: "LinkedIn" },
  youtube: { Icon: IconYouTube, label: "YouTube" },
  x: { Icon: IconXSocial, label: "X" },
} as const;

export function Footer() {
  const socials = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((k) => site.social[k]);
  return (
    <footer className="relative overflow-hidden border-t border-lavender/10 bg-midnight pb-[calc(6rem+var(--safe-bottom))] pt-16 lg:pb-10">
      <Symbol variant="mono" title="" className="pointer-events-none absolute -bottom-24 -right-16 size-[340px] text-white/[0.025] sm:size-[460px]" />
      <div className="container-x relative">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-lavender/10 bg-gradient-to-r from-deep via-[#2d1660] to-royal/70 p-6 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-semibold text-white sm:text-3xl">Have an idea? Let&apos;s evolve it.</p>
            <p className="mt-2 text-lavender/80">A free consultation, and a reply within one working day.</p>
          </div>
          <div className="flex w-full flex-col gap-3 xs:flex-row md:w-auto">
            <Link href="/#contact" className="btn bg-white !text-midnight hover:bg-mist">
              Start a project
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !border-white/30">
              <IconWhatsApp className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr_1.1fr_1.3fr]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-horizontal-dark.svg" alt="TORQIEVO" width={190} height={38} className="h-8 w-auto" loading="lazy" />
            <p className="mt-4 font-display text-sm font-medium text-lavender">{site.tagline}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-lavender/60">
              A software company in Palakkad, Kerala, founded by senior software engineers. Websites, e-commerce, apps and custom software for businesses across India and worldwide.
            </p>
            <div className="mt-5"><ProductHuntBadge /></div>
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-2">
                {socials.map((k) => {
                  const { Icon, label } = socialIcons[k];
                  return (
                    <li key={k}>
                      <a href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={`TORQIEVO on ${label}`} className="focus-ring grid size-11 place-items-center rounded-full border border-lavender/15 text-lavender transition-colors hover:border-bright hover:text-white">
                        <Icon />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <FooterCol title="Company">
            <FooterLink href="/about">About us</FooterLink>
            <FooterLink href="/our-story">Our story</FooterLink>
            <FooterLink href="/founders">Founders</FooterLink>
            <FooterLink href="/#pricing">Packages</FooterLink>
            <FooterLink href="/guides">Guides</FooterLink>
            <FooterLink href="/facts">At a glance</FooterLink>
            <FooterLink href="/#faq">FAQ</FooterLink>
            <FooterLink href="/#contact">Contact</FooterLink>
          </FooterCol>

          <FooterCol title="Services">
            {servicePages.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Industries">
            {industryPages.map((p) => (
              <FooterLink key={p.slug} href={`/industries/${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Locations">
            {locationPages.map((p) => (
              <FooterLink key={p.slug} href={`/locations/${p.slug}`}>
                {p.slug === "palakkad" ? "Software company in Palakkad" : p.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Get in touch" className="col-span-2 md:col-span-1">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2.5 py-1.5 text-sm text-lavender/70 hover:text-white">
                <IconPhone className="size-4 text-bright" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 py-1.5 text-sm text-lavender/70 hover:text-white">
                <IconMail className="size-4 text-bright" /> {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 py-1.5 text-sm text-lavender/70">
              <IconPin className="mt-0.5 size-4 shrink-0 text-bright" />
              <span>
                {site.address.locality}, {site.address.region} {site.address.postalCode}, {site.address.country}
              </span>
            </li>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-lavender/10 pt-6 text-xs text-lavender/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.founded} TORQIEVO. All rights reserved. · Est. {site.founded} · Made with care in Kerala, India.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund &amp; Cancellation</Link></li>
            <li><Link href="/cancel-project" className="hover:text-white">Cancel a project</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">{title}</p>
      <ul className="mt-4">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-block py-1.5 text-sm text-lavender/70 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}

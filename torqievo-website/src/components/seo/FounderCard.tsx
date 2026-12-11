import Image from "next/image";
import Link from "next/link";
import type { Founder } from "@/lib/site";
import { IconArrow } from "@/components/Icons";

/** Founder photo card linking to the founder's profile page. */
export function FounderCard({ f, priority }: { f: Founder; priority?: boolean }) {
  return (
    <Link href={`/founders/${f.slug}`} className="group block overflow-hidden rounded-[2rem] border border-lavender/10 bg-midnight transition-colors hover:border-bright/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-mist to-lavender">
        <Image
          src={f.photo}
          alt={`${f.displayName}, ${f.role} and co-founder of TORQIEVO`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p className="eyebrow !text-lavender">{f.short} · Co-founder</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-wide text-white">{f.name}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-lavender/75">{f.role}. Senior software engineer.</p>
        <IconArrow className="size-5 shrink-0 text-bright transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

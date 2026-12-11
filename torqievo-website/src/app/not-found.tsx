import Link from "next/link";
import { Symbol } from "@/components/Symbol";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <Symbol className="mx-auto size-20" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">This page hasn&apos;t evolved yet.</h1>
        <p className="mt-3 text-lavender/70">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
        <p className="mt-8 text-sm text-lavender/60">
          Or try: <Link href="/services" className="text-bright underline underline-offset-2">Services</Link> ·{" "}
          <Link href="/about" className="text-bright underline underline-offset-2">About us</Link> ·{" "}
          <Link href="/guides" className="text-bright underline underline-offset-2">Guides</Link> ·{" "}
          <Link href="/#contact" className="text-bright underline underline-offset-2">Contact</Link>
        </p>
      </div>
    </main>
  );
}

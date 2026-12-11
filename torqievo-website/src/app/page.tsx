import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Explore } from "@/components/Explore";
import { faqLd, graph, webPageLd } from "@/lib/seo";
import { faqs, site } from "@/lib/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { HowItHelps } from "@/components/HowItHelps";
import { Process } from "@/components/Process";
import { Ongoing } from "@/components/Ongoing";
import { Pricing } from "@/components/Pricing";
import { About } from "@/components/About";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <HowItHelps />
        <Process />
        <Ongoing />
        <Pricing />
        <About />
        <Explore />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <JsonLd data={graph(webPageLd({ path: "/", name: `${site.name} · ${site.tagline}`, description: site.description }), faqLd(faqs))} />
    </>
  );
}

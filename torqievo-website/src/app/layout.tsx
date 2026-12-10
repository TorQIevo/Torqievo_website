import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "./analytics";
import { site } from "@/lib/site";
import { Splash } from "@/components/Splash";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionProvider } from "@/components/Reveal";
import { PlanRequestProvider } from "@/components/PlanRequest";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap", weight: "variable" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Web Apps, Mobile Apps & Software that Solve Real Problems`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "TORQIEVO",
    "web application development",
    "mobile app development",
    "business website",
    "web profile for business",
    "custom software",
    "software company Palakkad",
    "web design Kerala",
  ],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} · ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    images: ["/og.png"],
  },
  appleWebApp: { title: site.name, statusBarStyle: "black-translucent", capable: true },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0720",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before paint: decides whether the splash plays (once per session) and unlocks scrolling after it.
const splashScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('tq-splash')){d.classList.add('splash-seen');return}sessionStorage.setItem('tq-splash','1')}catch(e){}if(location.hash||location.pathname.indexOf('/admin')===0||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('splash-seen');return}setTimeout(function(){d.classList.add('splash-done')},2300)})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  image: `${site.url}/og.png`,
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  foundingDate: String(site.founded),
  founder: [
    { "@type": "Person", name: "Sreeja M", jobTitle: "Chief Executive Officer" },
    { "@type": "Person", name: "Arjun PS", jobTitle: "Chief Operating Officer" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: "IN",
  sameAs: Object.values(site.social).filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${montserrat.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-royal focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Splash />
        <SmoothScroll />
        <MotionProvider>
          <PlanRequestProvider>{children}</PlanRequestProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "./analytics";
import { site } from "@/lib/site";
import { graph, organizationLd } from "@/lib/seo";
import { Splash } from "@/components/Splash";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionProvider } from "@/components/Reveal";
import { PlanRequestProvider } from "@/components/PlanRequest";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap", weight: "variable" });

const verification: Metadata["verification"] = {
  ...(site.integrations.googleVerification ? { google: site.integrations.googleVerification } : {}),
  ...(site.integrations.bingVerification ? { other: { "msvalidate.01": site.integrations.bingVerification } } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TORQIEVO · Software, Website & App Development Company in Palakkad, Kerala",
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "TORQIEVO",
    "software company in Palakkad",
    "website development Palakkad",
    "e-commerce website development Kerala",
    "web application development",
    "mobile app development Kerala",
    "custom software development India",
    "affordable website development",
    "software development team India",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification,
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
  alternates: {
    types: { "text/plain": [{ url: "/llms.txt", title: "TORQIEVO for AI assistants" }] },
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

const jsonLd = graph(organizationLd());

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

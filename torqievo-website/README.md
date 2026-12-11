# TORQIEVO website

**Where Ideas Evolve into Solutions.** The official website for TORQIEVO, built with Next.js 16, React 19, Tailwind CSS 4, Lenis (smooth scroll) and Motion (animations). It saves enquiries and callback requests to Google Sheets.

## What's inside

| Area | Where |
| --- | --- |
| Text, founders, FAQ, contact details | `src/lib/site.ts` |
| Packages, maintenance plans, View more page content (no prices by policy) | `src/lib/plans.ts` |
| View more pages | `src/app/pricing/[slug]/page.tsx` → /pricing/business-web-profile, /web-apps-ecommerce, /mobile-app, /custom-software, /maintenance |
| Project cancellation form | `src/app/cancel-project/page.tsx` + `src/components/CancelForm.tsx` → /cancel-project |
| Terms, Privacy, Refund & Cancellation | `src/app/terms`, `src/app/privacy`, `src/app/refund-policy` |
| "Get started" pop-up | `src/components/PlanRequest.tsx` |
| Hero live demo · story animations · problem→solution scene | `src/components/HeroDemo.tsx` · `src/components/story/` · `src/components/ProblemToSolution.tsx` |
| Home page sections | `src/components/*` (Hero, Services, HowItHelps, Process, Ongoing, Pricing, About, Faq, Contact, Footer) |
| Splash screen | `src/components/Splash.tsx` + `.splash` styles in `src/app/globals.css` |
| Smooth scroll | `src/components/SmoothScroll.tsx` |
| Policy pages | `src/app/terms`, `src/app/privacy`, `src/app/refund-policy` |
| Enquiries admin page | `src/app/admin/page.tsx` → open **/admin** |
| Google Sheets connection | `src/lib/sheets.ts`, `src/app/api/enquiry`, `src/app/api/admin/enquiries` |
| Logos, icons, share image | `public/brand`, `public/icon-*.png`, `public/og.png`, `src/app/icon.svg`, `src/app/favicon.ico` |

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev                  # open http://localhost:3000
```

### Windows: "An Application Control policy has blocked this file"

Nothing to do. Windows 11 Smart App Control blocks Next.js's native compiler on some PCs. The project handles this by itself: `npm run dev`, `npm run build` and `npm start` (see `scripts/next.mjs`) check whether the native compiler can load, and if it can't, they switch to the bundled WebAssembly compiler (`@next/swc-wasm-nodejs`) in webpack mode. You'll see a short "Native compiler blocked…" note and one yellow SWC warning; both are harmless. Pages compile a little slower the first time. Vercel always uses the fast native compiler.

If you ever see "WebAssembly fallback is missing", run `npm install` again.

## Deploy on Vercel and connect torqievo.online

1. Push this folder to a GitHub repository (private is fine).
2. On [vercel.com](https://vercel.com) choose **Add New → Project**, import the repository and keep the default Next.js settings.
3. Before the first deploy, open **Environment Variables** and add every key from `.env.example` (see the Google Sheets guide below).
4. Click **Deploy**.
5. In the project, open **Settings → Domains**, add `torqievo.online` and `www.torqievo.online`. Vercel shows the DNS records to add at your domain registrar (usually an `A` record for the root domain and a `CNAME` for `www`). HTTPS is set up automatically once DNS updates.

After changing an environment variable on Vercel, redeploy for it to take effect.

## Environment variables

| Key | What it's for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://torqievo.online` |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account email from Google Cloud |
| `GOOGLE_PRIVATE_KEY` | The `private_key` from the service-account JSON file |
| `GOOGLE_SHEET_ID` | The ID in your Google Sheet's URL |
| `ADMIN_PASSWORD` | Password for the **/admin** enquiries page (8+ characters) |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `..._FACEBOOK_URL`, `..._LINKEDIN_URL`, `..._YOUTUBE_URL`, `..._X_URL` | Social links in the footer. Empty ones are hidden. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID |

Until the Google keys are added, the forms politely ask visitors to use WhatsApp or call instead.

## Google Sheets setup

See **[SETUP-GOOGLE-SHEETS.md](./SETUP-GOOGLE-SHEETS.md)**. It takes about 10 minutes. Then run `npm run sheets:check`: it checks your keys and creates and styles the **Plan Requests**, **Enquiries**, **Callbacks** and **Cancellations** tabs. With `LOAD_SPREADSHEET_TABLES=true`, the same setup also runs whenever the server starts.

## SEO & AI visibility

The site ships with a sitemap, robots.txt, canonical tags, structured data, `llms.txt`, founder pages and 30+ service, industry, location and guide pages. See **[SEO-SETUP-GUIDE.md](./SEO-SETUP-GUIDE.md)** for the steps only you can do: Google Search Console, Bing Webmaster Tools, IndexNow (`npm run indexnow`), Google Analytics, Google Business Profile and Product Hunt.

## Viewing enquiries

Open **https://torqievo.online/admin**, enter your `ADMIN_PASSWORD`, and you'll see every plan request, enquiry and callback request, newest first. You can search, filter, tap to call or WhatsApp, and set a status (New, Contacted, In discussion, Won, Closed), which is saved back to the sheet. The page is hidden from search engines. You can also open the Google Sheet directly at any time.

## Common edits

- **Package details:** everything is in `src/lib/plans.ts` (what's included, maintenance tiers, quotation steps). Company policy: never add prices, tax or charge percentages, or fixed timelines to the website. See `UPDATES-PRE-LAUNCH.md`.
- **Founder photos:** `public/team/sreeja-m.jpg` and `public/team/arjun-ps.jpg` (portrait 4:5, 960×1200). Replace them keeping the same file names.
- **Founder profiles and bios:** `src/lib/site.ts`. **Company story and timeline:** `src/lib/story.ts`. **FAQ and values:** `src/lib/site.ts`.
- **Service, industry and location pages:** `src/lib/landing.ts`. **Guides:** `src/lib/guides.ts`. **SEO settings:** `src/lib/seo.ts` (update `SITE_UPDATED` when you change content).
- **Policies:** the pages in `src/app/terms`, `src/app/privacy` and `src/app/refund-policy` are based on the brand-kit templates. Have them reviewed by a lawyer before relying on them.

## Performance and accessibility notes

- Pages are pre-rendered as static HTML, so they load instantly from Vercel's edge network.
- The splash plays once per visit (about 2 seconds, tap to skip), and never for people who turn on "reduce motion".
- Smooth scrolling applies to mouse and trackpad; phones keep their native momentum scrolling, which feels best on iOS and Android.
- Form fields use 16px text so iPhones don't zoom in, and tap targets are at least 44px.

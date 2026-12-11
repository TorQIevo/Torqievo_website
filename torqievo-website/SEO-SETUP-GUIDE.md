# TORQIEVO: SEO & AI Visibility Setup Guide

The website now does everything it can do on its own: a sitemap, robots.txt, canonical tags, unique titles and descriptions, structured data for Google, `llms.txt` for AI assistants, founder profile pages, and service, industry and location pages.

This guide covers the steps **only you can do**, because they need your Google, Microsoft and social accounts. Do them in order. Most take only a few minutes each.

> **Honest expectation:** nobody can guarantee a #1 ranking. A brand-new domain usually takes **2 to 6 months** to build trust with Google. What moves you up is: the setup below, a strong Google Business Profile, real reviews, mentions on other websites, and adding useful pages over time.

---

## 0. Before you start: environment variables

Fill these in `.env.local` (for your computer) **and** in **Vercel → Project → Settings → Environment Variables** (for the live site). Redeploy after changing them.

| Variable | What it is | Where you get it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://torqievo.online` | Already set |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console code | Step 2 |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools code | Step 3 |
| `INDEXNOW_KEY` | Any random text, 8 to 128 letters, numbers or dashes | Step 3 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID, `G-XXXXXXXXXX` | Step 4 |
| `NEXT_PUBLIC_PRODUCTHUNT_POST_ID` / `_URL` | Product Hunt badge | Step 7 |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, etc. | Company social pages | Step 6 |
| `NEXT_PUBLIC_SREEJA_LINKEDIN_URL`, `NEXT_PUBLIC_ARJUN_LINKEDIN_URL`, etc. | Founders' personal profiles | Step 6 |

Any variable left empty is simply hidden. Nothing breaks.

---

## 1. Domain on Vercel (do this first)

1. Open **Vercel → your project → Settings → Domains**.
2. Add `torqievo.online` and `www.torqievo.online`.
3. Set **`torqievo.online` as the primary domain**, and let `www` **redirect** to it. This keeps one version of every page, which Google prefers.
4. Make sure HTTPS works (the padlock shows) on both addresses.
5. Open these and check that they load:
   - `https://torqievo.online/robots.txt`
   - `https://torqievo.online/sitemap.xml`
   - `https://torqievo.online/llms.txt`

---

## 2. Google Search Console (most important)

This is how Google finds, reads and reports on your site.

1. Go to **https://search.google.com/search-console** and sign in with the TORQIEVO Google account.
2. Click **Add property**.
   - **Recommended:** choose **Domain** and type `torqievo.online`. Google gives you a **TXT record**. Add it in your domain provider's DNS settings (or in Vercel → Domains, if Vercel manages your DNS). Click **Verify**. It can take a few minutes to an hour.
   - **Easier option:** choose **URL prefix** → `https://torqievo.online` → **HTML tag**. Copy only the `content="..."` value into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, add it in Vercel, redeploy, then click **Verify**.
3. **Submit your sitemap:** left menu → **Sitemaps** → type `sitemap.xml` → **Submit**. The status should become **Success**.
4. **Ask Google to index your key pages now:** paste each URL into the search bar at the top (**URL inspection**), then click **Request indexing**. Do these first:
   - `https://torqievo.online/`
   - `https://torqievo.online/about`
   - `https://torqievo.online/our-story`
   - `https://torqievo.online/founders/sreeja-m`
   - `https://torqievo.online/founders/arjun-ps`
   - `https://torqievo.online/locations/palakkad`
   - `https://torqievo.online/services/ecommerce-website-development`
   - `https://torqievo.online/services/custom-software-development`
   - `https://torqievo.online/services/business-website-design`
   - `https://torqievo.online/locations/india`
5. **After 1 to 2 weeks, check:**
   - **Pages:** most pages should show as *Indexed*. *Discovered, currently not indexed* is normal for a new site. Give it time.
   - **Enhancements:** FAQ, Breadcrumbs and Profile page should show as valid.
   - **Performance:** shows which searches bring people to the site.
6. **Settings → Users and permissions:** add your co-founder as an owner, so you don't depend on one account.

---

## 3. Bing Webmaster Tools + IndexNow

Bing powers search in Microsoft Copilot, DuckDuckGo, Yahoo and parts of ChatGPT search, so it matters for AI visibility.

1. Go to **https://www.bing.com/webmasters** and sign in.
2. Choose **Import from Google Search Console**. This is the fastest option, and it copies your site and sitemap.
   - **Or:** add the site manually, choose the **Meta tag** method, put the `content` value in `NEXT_PUBLIC_BING_SITE_VERIFICATION`, redeploy and verify.
3. **Sitemaps → Submit sitemap:** `https://torqievo.online/sitemap.xml`.
4. **IndexNow** tells Bing and others about new or changed pages instantly:
   1. Put any random key in `INDEXNOW_KEY`, for example a UUID from https://www.uuidgenerator.net. Add it in Vercel too, then redeploy.
   2. Check that `https://torqievo.online/indexnow.txt` shows your key.
   3. On your computer, in the project folder, run: `npm run indexnow`. It sends every page in your sitemap.
   4. Run it again whenever you add or change pages.

---

## 4. Google Analytics 4

1. Go to **https://analytics.google.com** → **Admin → Create → Property** → name it *TORQIEVO*, time zone *India*, currency *INR*.
2. Create a **Web** data stream for `https://torqievo.online`.
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`) into `NEXT_PUBLIC_GA_ID`, add it in Vercel and redeploy.
4. The website already sends these events:

   | Event | When it fires |
   |---|---|
   | `generate_lead` | Someone sends the contact form, a callback request or a plan request |
   | `click_call` | Someone taps the phone number |
   | `click_whatsapp` | Someone taps a WhatsApp button |
   | `click_email` | Someone taps the email address |
   | `cancellation_request` | Someone sends the cancel-project form |

5. In **Admin → Events** (after the first events arrive), mark `generate_lead`, `click_whatsapp` and `click_call` as **Key events**. These are your enquiries.
6. **Admin → Product links → Search Console links:** link your Search Console property, so search data appears in Analytics.
7. **Privacy:** your Privacy Policy already mentions analytics. If you later target EU or UK clients heavily, add a cookie consent banner.

---

## 5. Google Business Profile (the key to "Palakkad" and "near me" searches)

For searches like *"software company in Palakkad"* or *"website developers near me"*, Google shows the **map pack** first. Only a Google Business Profile gets you there.

1. Go to **https://business.google.com** → **Add your business**.
2. **Name:** `TORQIEVO`. Use exactly this, with no keywords added. Google suspends profiles that stuff keywords into the name.
3. **Category:**
   - **Primary:** *Software company*.
   - **Additional:** *Website designer*, plus any that fit, such as *Internet marketing service* or *Computer consultant*. Start typing and pick from Google's list.
4. **Location:**
   - If clients can visit you, add the address.
   - If you work from home or visit clients, choose **service-area business** and hide the address. Then add the service areas: Palakkad, Thrissur, Coimbatore, Kerala, India.
5. **Phone:** `+91 94478 17945`. **Website:** `https://torqievo.online`.
6. **Verify.** Google may ask for a video of your workplace, a phone call or a postcard. Follow its steps.
7. **Complete everything:**
   - Description: paste the first paragraph from `/facts`.
   - Hours: Mon to Sat, 9:30 AM to 7:00 PM.
   - Services: add each service.
   - Photos: logo, cover, both founders and your workspace.
   - Opening date: 2027.
8. **Posts:** add a post every 1 to 2 weeks, for example a new project, a tip, an offer or a guide link.
9. **Reviews:** these are the single biggest local ranking factor.
   - Ask every happy client for a review. Use the *Ask for reviews* link from your profile and send it on WhatsApp.
   - Reply to every review.
   - Never buy reviews or write them yourself.
10. **Keep your name, address and phone exactly the same** everywhere (website, Google, JustDial, LinkedIn and so on). Google checks this consistency.

---

## 6. Social profiles and founder profiles (helps Google and AI know who you are)

Google and AI assistants connect the company to its founders through matching profiles. The website already tells them this with structured data. Your profiles should say the same thing.

**Company pages:**
- Create a **LinkedIn company page** called *TORQIEVO*. Add the website, the tagline, Palakkad, Kerala and founded 2027.
- Create Instagram, Facebook, X and YouTube pages as you need them.
- Put each URL in its `NEXT_PUBLIC_*_URL` variable.

**Founders' personal profiles:**

LinkedIn matters most here. Do these on each founder's own profile:
- **Experience:** add *TORQIEVO, Co-founder & CEO* (or *Co-founder & COO*), linked to the company page.
- **Headline:** for example *Co-founder & CEO at TORQIEVO | Senior Software Engineer*.
- **About:** a short version of your story, ending with a link to `https://torqievo.online/founders/sreeja-m` (or `/arjun-ps`).
- **Contact info → Website:** `https://torqievo.online`.
- Put your LinkedIn, GitHub, Instagram and X links in `NEXT_PUBLIC_SREEJA_*` and `NEXT_PUBLIC_ARJUN_*`. They then appear on your founder pages and are linked for Google, which helps it understand that you are the same person everywhere.

**Use the same names everywhere:** *Sreeja M* and *Arjun PS*, with the same photos as on the website.

---

## 7. Product Hunt launch and badge

1. Create maker accounts for both founders at **https://www.producthunt.com**.
2. Prepare the launch:
   - Name: *TORQIEVO*.
   - Tagline: *Where Ideas Evolve into Solutions.*
   - A short description, 4 or 5 images from the site, and a first comment telling your story.
3. **Launch day:** Product Hunt days start at 12:01 AM Pacific Time, which is 1:31 PM IST (12:31 PM IST during US summer time). Share the link with your network and reply to every comment.
4. After the launch, open your product page → **Share / Embed** → **Badges** and copy the badge code. Find `post_id=123456` in it.
5. Put the number in `NEXT_PUBLIC_PRODUCTHUNT_POST_ID` and the product page URL in `NEXT_PUBLIC_PRODUCTHUNT_URL`, then redeploy.
6. The **live upvote badge** then appears in the website footer and on `/about`. It updates its score automatically.

---

## 8. Directories and listings (backlinks and trust)

List TORQIEVO on these, using **the same name, phone, email, address and website** every time:

| Site | Why it helps |
|---|---|
| **LinkedIn company page** | Trust, and founder connection |
| **JustDial** | Very popular for local searches in Kerala |
| **IndiaMART** | Buyers across India |
| **Sulekha** | Local services in India |
| **Clutch** (clutch.co) | Top source for "best software development company" lists, and used by AI tools |
| **GoodFirms** | Same as Clutch |
| **DesignRush** | Agency rankings |
| **Crunchbase** | Company facts that AI tools and journalists read |
| **Wellfound** (AngelList) | Startup profile, and hiring later |
| **GitHub organisation** | Shows engineering credibility |

Ask your first clients if you can mention them (or a case study) on these sites and on your website. Real case studies are among the most powerful ranking and trust signals.

---

## 9. Check your work (5 minutes)

| Tool | What to check |
|---|---|
| **Rich Results Test**: https://search.google.com/test/rich-results | Test `/`, `/about`, `/founders/arjun-ps` and `/services/ecommerce-website-development`. You should see Organization, FAQ, Breadcrumb and Profile page. |
| **Schema validator**: https://validator.schema.org | Paste any page URL. It should show no errors. |
| **PageSpeed Insights**: https://pagespeed.web.dev | Test the home page on mobile. Aim for green. |
| **Share preview** | Paste a page link into WhatsApp or LinkedIn. You should see the branded preview image. |
| **AI check** | After a few weeks, ask ChatGPT, Perplexity, Gemini and Copilot: *"Who founded TORQIEVO?"*, *"Software company in Palakkad"*, *"E-commerce website developers in Kerala"*. |

---

## 10. Monthly checklist (30 minutes a month)

- [ ] **Search Console:** look at Performance (top searches and pages) and fix anything under *Pages → Not indexed* that should be indexed.
- [ ] **Google Business Profile:** add 2 to 4 posts, add new photos and reply to reviews.
- [ ] **Ask 2 or more happy clients** for a Google review.
- [ ] **Add one new useful page:** a guide in `src/lib/guides.ts`, or a case study.
- [ ] **When you change content**, update `SITE_UPDATED` in `src/lib/seo.ts`, deploy, then run `npm run indexnow`.
- [ ] **Analytics:** check your key events (enquiries) and which pages they came from.
- [ ] **Keep all listings consistent** (phone, address, hours).

---

## 11. Keyword map: which page targets which searches

| Page | Main searches it targets |
|---|---|
| `/` | TORQIEVO, software company Palakkad, website and app development Kerala |
| `/locations/palakkad` | software company in Palakkad, website development Palakkad, app development Palakkad, customised software Palakkad, IT company Palakkad |
| `/locations/kerala` | software company Kerala, web design Kerala, app development company Kerala |
| `/locations/coimbatore` | website development Coimbatore, software company near Coimbatore |
| `/locations/thrissur` | website development Thrissur, jewellery website Thrissur |
| `/locations/india` | software development company India, affordable website development India, best software development team India |
| `/locations/international` | offshore software development India, outsource web or app development India |
| `/services/ecommerce-website-development` | e-commerce website development, online store development Kerala |
| `/services/web-application-development` | web application development, booking system, customer portal |
| `/services/mobile-app-development` | mobile app development Kerala, Android and iOS app development |
| `/services/custom-software-development` | custom software development, customised software Palakkad, ERP and CRM development |
| `/services/business-website-design` | website design Palakkad, affordable website creating team, small business website |
| `/services/ai-automation-solutions` | AI chatbot for business, AI assistant development India |
| `/services/website-maintenance-support` | website maintenance services, app maintenance India |
| `/industries/*` | clothing e-commerce website, jewellery website, spare parts website, restaurant ordering system, clinic booking system, salon booking, school website, real estate website, MVP development |
| `/about`, `/our-story`, `/founders/*`, `/facts` | who founded TORQIEVO, Sreeja M, Arjun PS, TORQIEVO CEO and COO, TORQIEVO story |
| `/guides/how-to-choose-a-software-development-team` | best software development team, affordable website creating team, how to choose a software company |
| `/guides/website-or-online-store-for-my-shop` | do I need a website for my shop, website vs online store |
| `/guides/software-for-small-businesses-in-kerala` | software for small business Kerala |

---

## 12. What's built into the website (for reference)

- **`/sitemap.xml`:** all 46 public pages, with last-modified dates and founder images.
- **`/robots.txt`:** open to all search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot and others). Only `/admin` and `/api/` are blocked.
- **No `noindex` anywhere** except the private `/admin` page.
- **Canonical tag on every page**, pointing to `https://torqievo.online/...`.
- **A unique title, description and share image on every page.** Share images are generated at `/og`, and founder pages show their photo.
- **Structured data (JSON-LD):**
  - Organization and ProfessionalService, with founders, address and service areas
  - WebSite
  - Person (both founders)
  - ProfilePage, AboutPage, Service, FAQPage, BreadcrumbList and Article
- **`/llms.txt` and `/llms-full.txt`:** plain summaries for AI assistants and agents.
- **Internal links:** a large footer, an "Explore" section on the home page, breadcrumbs, related services, industries and locations, and links to the founders and the story from every service page.
- **Where to edit content:**

  | Content | File |
  |---|---|
  | Founders | `src/lib/site.ts` |
  | Story and timeline | `src/lib/story.ts` |
  | Service, industry and location pages | `src/lib/landing.ts` |
  | Guides | `src/lib/guides.ts` |
  | SEO settings | `src/lib/seo.ts` |

**Things to avoid:**
- Buying backlinks or reviews.
- Copying text from other websites.
- Creating dozens of near-identical city pages.
- Stuffing keywords into your Google Business name.

Each of these can get the site penalised.

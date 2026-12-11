/**
 * Search landing pages: services, industries and locations.
 * Each page has its own title, description, text and FAQs so Google and AI tools can match it to real searches.
 * Company policy: no prices, percentages or fixed timelines.
 */

export type Faq = { q: string; a: string };
export type Feature = { title: string; body: string };

export type Landing = {
  slug: string;
  /** Short name used in menus and links. */
  name: string;
  /** Meta title (keep it under ~60 characters; " · TORQIEVO" is added). */
  title: string;
  /** Meta description (keep it around 150 to 160 characters). */
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  lead: string;
  body: string[];
  featuresTitle: string;
  features: Feature[];
  problemsTitle?: string;
  problems?: string[];
  faqs: Faq[];
  /** Plan used when the visitor taps "Get a free quotation". */
  plan: string;
  /** Package page under /pricing that fits this page best. */
  packageSlug?: string;
  related: { services?: string[]; industries?: string[]; locations?: string[] };
};

/* ───────────────────────────── Services ───────────────────────────── */

export const servicePages: Landing[] = [
  {
    slug: "ecommerce-website-development",
    name: "E-commerce Websites",
    title: "E-commerce Website Development Company in Kerala, India",
    description:
      "TORQIEVO builds mobile-first e-commerce websites and online stores for clothing, fashion, accessories, spare parts and retail businesses across India and worldwide.",
    keywords: ["e-commerce website development", "online store development", "e-commerce website Kerala", "e-commerce website Palakkad", "Shopify alternative custom store", "affordable e-commerce website India"],
    eyebrow: "E-commerce websites",
    h1: "E-commerce websites that sell, built around your business",
    lead: "Your own online store with catalogue, cart, payments, orders, stock and delivery tracking, designed first for the phones your customers actually use.",
    body: [
      "Most small and growing businesses in India still sell through phone calls, WhatsApp messages and Instagram DMs. It works until it doesn't: orders get missed, stock goes wrong and the owner ends up answering the same questions late into the night.",
      "TORQIEVO builds e-commerce websites that take that load off you. Customers browse, choose sizes and colours, pay online and track their order on their own. You see every order, payment and product in one simple dashboard, on your phone or your computer.",
      "We build custom stores, not template copies. That means your brand, your categories, your delivery rules and your way of working, with room to grow into a mobile app, a loyalty programme or a wholesale portal later.",
    ],
    featuresTitle: "What your online store includes",
    features: [
      { title: "Catalogue that sells", body: "Categories, filters, size and colour variants, rich photos and search that helps customers find things fast." },
      { title: "Cart and online payments", body: "UPI, cards, net banking and wallets through a payment gateway you choose, plus cash on delivery if you need it." },
      { title: "Orders and delivery", body: "Order status updates, invoices and courier tracking, so customers stop calling to ask where their parcel is." },
      { title: "Stock and products", body: "Add products, change prices and manage stock from a simple admin panel, without calling a developer." },
      { title: "Customer accounts", body: "Saved addresses, order history, wishlists and repeat ordering that bring customers back." },
      { title: "Found on Google", body: "Fast pages, clean structure and product details that search engines and shopping results understand." },
    ],
    problemsTitle: "Problems an online store solves",
    problems: [
      "Orders lost in WhatsApp chats and phone calls",
      "Stock that never matches what was sold",
      "Customers asking for prices, sizes and photos one by one",
      "No way to take payments when the shop is closed",
      "Depending fully on marketplaces and their rules",
    ],
    faqs: [
      { q: "Do you build e-commerce websites for small businesses?", a: "Yes. Many of our clients are small and growing businesses. We start with what you need now and build it so it can grow with you." },
      { q: "Which payment methods can my store accept?", a: "Through a payment gateway such as Razorpay, Cashfree, PhonePe or Stripe, your store can accept UPI, cards, net banking and wallets. Gateway fees are paid by you directly to the provider." },
      { q: "Can I manage products and orders myself?", a: "Yes. You get an admin dashboard to add products, update stock, see orders and payments, and we train you and your team to use it." },
      { q: "How much does an e-commerce website cost?", a: "It depends on your products, features and integrations. We understand your needs first, then send a free, itemised written quotation with no obligation." },
    ],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    related: { services: ["web-application-development", "mobile-app-development", "website-maintenance-support"], industries: ["clothing-fashion", "accessories-jewellery", "vehicle-accessories-spare-parts"] },
  },
  {
    slug: "web-application-development",
    name: "Web Applications",
    title: "Web Application Development Company in Palakkad, Kerala",
    description:
      "Custom web applications for bookings, orders, portals, dashboards and business operations. Built by senior software engineers in Palakkad for clients across India.",
    keywords: ["web application development", "web app development company Kerala", "custom web app Palakkad", "booking system development", "business dashboard development", "customer portal development"],
    eyebrow: "Web applications",
    h1: "Web applications that run your business from one screen",
    lead: "Booking systems, order management, customer portals, dashboards and workflows that replace notebooks, spreadsheets and endless phone calls.",
    body: [
      "A web application is software your team and customers open in a browser, on any phone, tablet or computer, with nothing to install. It is the fastest way to bring a business process online.",
      "TORQIEVO designs and builds web apps around the way your business actually works. We sit with you, map out the daily work, find where time and money are being lost, and build the tool that fixes exactly that.",
      "Everything is secure, role-based and built to scale, so the system that serves your first hundred customers keeps working when you have many thousands.",
    ],
    featuresTitle: "Web apps we build",
    features: [
      { title: "Booking and appointment systems", body: "Online booking, reminders, staff calendars and payments for clinics, salons, services and rentals." },
      { title: "Order and inventory management", body: "Orders, stock, suppliers and billing in one place, with reports you can actually read." },
      { title: "Customer and partner portals", body: "Secure logins where customers, dealers or partners can place orders, track work and download documents." },
      { title: "Dashboards and reports", body: "Live numbers for sales, payments, staff and stock, on your phone wherever you are." },
      { title: "Workflow automation", body: "Approvals, notifications, invoices and follow-ups that happen on their own." },
      { title: "Integrations", body: "Payment gateways, WhatsApp, SMS, email, accounting tools, maps and courier services connected together." },
    ],
    problemsTitle: "Signs you need a web application",
    problems: [
      "Your team updates the same data in several places",
      "Bookings or orders come in over calls and get missed",
      "You can't see today's numbers without asking someone",
      "Spreadsheets have become too big and fragile",
    ],
    faqs: [
      { q: "What is the difference between a website and a web application?", a: "A website mainly shows information. A web application lets people do things: log in, book, order, pay, manage records and see reports. Many businesses need both, and we build both." },
      { q: "Will my web app work on mobile phones?", a: "Yes. Everything we build is mobile-first, so it works smoothly on phones, tablets and computers." },
      { q: "Is my business data secure?", a: "We use secure logins, role-based access, encrypted connections and regular backups, and we follow good security practice at every step." },
      { q: "Can you add features later?", a: "Yes. We build in stages, so you can start with what matters most and add features as your business grows." },
    ],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    related: { services: ["ecommerce-website-development", "custom-software-development", "ai-automation-solutions"], industries: ["clinics-healthcare", "salons-spas", "education-coaching"] },
  },
  {
    slug: "mobile-app-development",
    name: "Mobile Apps",
    title: "Mobile App Development Company in Kerala: Android & iOS",
    description:
      "TORQIEVO builds Android and iOS mobile apps with logins, notifications, payments and a connected admin panel, and publishes them on the Play Store and App Store.",
    keywords: ["mobile app development Kerala", "android app development Palakkad", "iOS app development India", "app development company Kerala", "business app development"],
    eyebrow: "Mobile apps",
    h1: "Mobile apps that keep your business in your customers' pockets",
    lead: "Android and iOS apps with logins, push notifications, payments and a connected admin panel, published under your own brand.",
    body: [
      "A mobile app is the most direct line between your business and your regular customers. One tap to reorder, book again or check an offer, and a notification that reaches them without paying for ads.",
      "TORQIEVO builds apps for both Android and iOS from a single, well-engineered codebase, so you get both platforms without doubling the work. Every app comes with an admin panel so you can manage content, orders and users yourself.",
      "We handle the technical side of publishing on the Google Play Store and Apple App Store, and we keep your app updated and working after launch.",
    ],
    featuresTitle: "What your app can do",
    features: [
      { title: "Android and iOS", body: "One app, built for both platforms, with a smooth native feel." },
      { title: "Push notifications", body: "Offers, order updates and reminders that reach customers instantly." },
      { title: "Logins and profiles", body: "Phone number or email sign-in, saved details and order history." },
      { title: "Payments", body: "In-app payments through the gateway you choose." },
      { title: "Admin panel", body: "Manage products, bookings, users and content from the web." },
      { title: "Store publishing", body: "We prepare and publish your app on the Play Store and App Store." },
    ],
    faqs: [
      { q: "Do I need a website before building an app?", a: "Not always. Many businesses start with a website or web app and add a mobile app later. We'll recommend what makes sense for your customers." },
      { q: "Will you publish the app on the Play Store and App Store?", a: "Yes. We prepare the listing and handle publishing. The developer account fees are paid by you directly to Google and Apple." },
      { q: "Can the app and website share the same data?", a: "Yes. We connect your app, website and admin panel to the same system, so everything stays in sync." },
    ],
    plan: "Mobile App",
    packageSlug: "mobile-app",
    related: { services: ["web-application-development", "ecommerce-website-development", "website-maintenance-support"], industries: ["restaurants-cafes", "retail-shops-supermarkets", "education-coaching"] },
  },
  {
    slug: "custom-software-development",
    name: "Custom Software",
    title: "Custom Software Development Company in Palakkad, Kerala",
    description:
      "Custom software built around your real business problem: internal tools, ERP and CRM-style systems, automation and integrations, by experienced senior engineers.",
    keywords: ["custom software development", "customised software company Palakkad", "software company in Palakkad", "custom software Kerala", "ERP development Kerala", "CRM development India", "best software development team"],
    eyebrow: "Custom software",
    h1: "Custom software, shaped around the problem you actually have",
    lead: "When ready-made tools don't fit, we study your business with you and engineer software that does: internal tools, management systems, automations and integrations.",
    body: [
      "Off-the-shelf software forces your business to change how it works. Custom software works the other way around. It follows your process, speaks your language and grows with you.",
      "TORQIEVO was founded by senior software engineers who have spent years building large, business-critical systems for companies across many sectors. We bring that same engineering discipline to businesses of every size, from a single shop to a multi-branch company.",
      "Every custom project starts with discovery. We map your workflow, agree on what success looks like and build in clear stages, showing you working software regularly so there are no surprises.",
    ],
    featuresTitle: "What we build",
    features: [
      { title: "Management systems", body: "ERP and CRM-style systems for sales, purchases, stock, staff, billing and customers." },
      { title: "Internal tools", body: "Tools your team uses every day, built to remove repetitive work." },
      { title: "Automation", body: "Reports, reminders, invoices and approvals that run on their own." },
      { title: "Integrations", body: "Connect the tools you already use so data flows without copy-paste." },
      { title: "Role-based access", body: "Every person sees and does only what they should, with full activity history." },
      { title: "Training and handover", body: "We train your team and stay with you through maintenance." },
    ],
    faqs: [
      { q: "Why choose custom software over a ready-made tool?", a: "Ready-made tools are good for common needs. When your process is unique, or you are paying for many tools that don't talk to each other, custom software usually fits better and lasts longer." },
      { q: "Do you work with businesses outside Palakkad?", a: "Yes. We are based in Palakkad, Kerala, and work with clients across India and overseas through video calls, shared demos and regular updates." },
      { q: "Who owns the software?", a: "This is written clearly in your agreement. If you'd like the full codebase, we hand it over on request under a written code handover agreement." },
    ],
    plan: "Custom Software",
    packageSlug: "custom-software",
    related: { services: ["web-application-development", "ai-automation-solutions", "website-maintenance-support"], industries: ["retail-shops-supermarkets", "real-estate", "startups"] },
  },
  {
    slug: "business-website-design",
    name: "Business Websites",
    title: "Business Website Design in Palakkad, Kerala | Web Profiles",
    description:
      "Fast, mobile-first business websites and web profiles with WhatsApp, call, map and enquiry buttons. Website design for shops, clinics, services and startups.",
    keywords: ["website design Palakkad", "website development Kerala", "business website design", "affordable website creating team", "small business website India", "web design company Palakkad"],
    eyebrow: "Business websites",
    h1: "A business website that brings customers to your door",
    lead: "A fast, beautiful website that tells people who you are, what you offer and how to reach you, with one tap to call, chat on WhatsApp, get directions or enquire.",
    body: [
      "Today, almost every customer searches before they visit, call or buy. If your business is hard to find online, or your page looks outdated, they quietly choose someone else.",
      "TORQIEVO builds business websites and web profiles that load quickly on any phone, look professional and are set up properly for Google. Clear services, real photos, reviews, and the buttons that matter: call, WhatsApp, directions and enquiry.",
      "It is the simplest, most affordable way to start your business's online presence, and it can grow into an online store, booking system or app whenever you are ready.",
    ],
    featuresTitle: "What your website includes",
    features: [
      { title: "Mobile-first design", body: "Designed for phones first, then tablets and computers." },
      { title: "One-tap contact", body: "Call, WhatsApp, directions and enquiry forms where customers expect them." },
      { title: "Services, gallery and reviews", body: "Show what you do, with real photos and what customers say." },
      { title: "Ready for Google", body: "Titles, descriptions, structured data, sitemap and speed set up properly." },
      { title: "Your own domain", body: "A professional address and email setup guidance." },
      { title: "Easy updates", body: "Change text, photos and offers yourself, or ask us." },
    ],
    faqs: [
      { q: "Do you make affordable websites for small businesses?", a: "Yes. We quote based on what you actually need, so a small business only pays for what it uses. The quotation is free, itemised and in writing." },
      { q: "Will my website show on Google?", a: "We set up everything Google needs to understand and index your site, and guide you through Google Search Console and Google Business Profile. Rankings depend on many factors, so no one can honestly guarantee a position." },
      { q: "Can I update the website myself?", a: "Yes. We can give you a simple way to update text, photos and offers, and we're always available through our maintenance plans." },
    ],
    plan: "Business Web Profile",
    packageSlug: "business-web-profile",
    related: { services: ["ecommerce-website-development", "website-maintenance-support", "web-application-development"], industries: ["clinics-healthcare", "salons-spas", "restaurants-cafes"] },
  },
  {
    slug: "ai-automation-solutions",
    name: "AI & Automation",
    title: "AI Assistants & Business Automation Solutions in India",
    description:
      "AI-powered assistants, chatbots and automation for businesses: answer customer questions, handle enquiries and remove repetitive work. Built by TORQIEVO, Kerala.",
    keywords: ["AI chatbot for business", "AI assistant development India", "business automation Kerala", "AI software development company", "AI agents for small business"],
    eyebrow: "AI & automation",
    h1: "AI assistants and automation that take repetitive work off your plate",
    lead: "Practical AI for real businesses: assistants that answer customer questions, sort enquiries, draft replies and keep your records up to date.",
    body: [
      "AI is only useful when it solves a real problem. We don't add AI for the sake of it. We look at where you and your team lose the most time, and decide together whether AI, simple automation or both is the right answer.",
      "TORQIEVO builds AI assistants that work inside your website, app or internal tools, connected to your own products, policies and data, with clear limits on what they can and cannot do.",
      "Everything is designed with privacy and control in mind: you decide what the assistant knows, what it is allowed to do, and when a person should take over.",
    ],
    featuresTitle: "Where AI and automation help",
    features: [
      { title: "Customer assistants", body: "Answer common questions about products, orders, timings and policies, any time of day." },
      { title: "Enquiry handling", body: "Collect details, qualify leads and pass them to your team with a clear summary." },
      { title: "Smart search", body: "Help customers find the right product or answer in plain language." },
      { title: "Document and data work", body: "Read, sort and summarise documents, forms and messages." },
      { title: "Automated follow-ups", body: "Reminders, updates and reports that run on schedule." },
      { title: "Human handover", body: "The assistant knows when to bring in a real person." },
    ],
    faqs: [
      { q: "Is AI right for a small business?", a: "Often, yes, when it is used for a clear job such as answering common questions or sorting enquiries. We'll tell you honestly if simple automation would serve you better." },
      { q: "Is my business data safe with AI?", a: "We design every assistant with privacy in mind, limit what data it can access, and use reputable AI providers. We explain exactly how your data is used before we build." },
      { q: "Can AI be added to my existing website or app?", a: "Usually, yes. We review what you have and suggest the simplest way to add it." },
    ],
    plan: "Custom Software",
    packageSlug: "custom-software",
    related: { services: ["custom-software-development", "web-application-development", "ecommerce-website-development"], industries: ["startups", "education-coaching", "clinics-healthcare"] },
  },
  {
    slug: "website-maintenance-support",
    name: "Maintenance & Support",
    title: "Website & App Maintenance and Support Services in India",
    description:
      "Website, app and software maintenance: updates, security, backups, fixes and small changes, with a team that stays with you after launch. TORQIEVO, Kerala.",
    keywords: ["website maintenance services", "app maintenance India", "website support Kerala", "software maintenance company", "website security and backups"],
    eyebrow: "Maintenance & support",
    h1: "We stay with you long after launch",
    lead: "Updates, security, backups, monitoring, fixes and small changes, so your website, app or software keeps working while you focus on your business.",
    body: [
      "Launching is only the beginning. Software needs care: security updates, backups, small changes, new content and quick help when something isn't right.",
      "TORQIEVO's maintenance plans keep everything we build healthy and up to date. You get a team that already knows your system, responds quickly and explains things in plain language.",
      "We can also take over maintenance of websites and apps built by someone else, after a review of the code and setup.",
    ],
    featuresTitle: "What maintenance covers",
    features: [
      { title: "Security updates", body: "Keep software, libraries and servers patched and safe." },
      { title: "Backups", body: "Regular backups so your data can be restored if anything goes wrong." },
      { title: "Monitoring", body: "Watch uptime and errors, and act before customers notice." },
      { title: "Fixes and small changes", body: "Text, images, offers and minor features updated for you." },
      { title: "Performance", body: "Keep pages fast as your content and traffic grow." },
      { title: "Friendly support", body: "Reach us by WhatsApp, phone or email." },
    ],
    faqs: [
      { q: "Do you maintain websites built by other developers?", a: "Yes, after we review the code and hosting. We'll tell you honestly what condition it is in and what we recommend." },
      { q: "Can I cancel a maintenance plan?", a: "Yes. Maintenance payments are refundable if you cancel within 15 days, as described in our Refund & Cancellation Policy." },
    ],
    plan: "Maintenance: Standard",
    packageSlug: "maintenance",
    related: { services: ["business-website-design", "ecommerce-website-development", "mobile-app-development"] },
  },
];

/* ───────────────────────────── Industries ───────────────────────────── */

type IndustrySeed = {
  slug: string;
  name: string;
  who: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  body: string[];
  problems: string[];
  features: Feature[];
  faqs: Faq[];
  plan: string;
  packageSlug: string;
  services: string[];
};

const industry = (i: IndustrySeed): Landing => ({
  slug: i.slug,
  name: i.name,
  title: i.title,
  description: i.description,
  keywords: i.keywords,
  eyebrow: `For ${i.who}`,
  h1: i.h1,
  lead: i.lead,
  body: i.body,
  featuresTitle: "What we build for you",
  features: i.features,
  problemsTitle: "Problems we solve",
  problems: i.problems,
  faqs: i.faqs,
  plan: i.plan,
  packageSlug: i.packageSlug,
  related: { services: i.services, locations: ["palakkad", "india", "international"] },
});

export const industryPages: Landing[] = [
  industry({
    slug: "clothing-fashion",
    name: "Clothing & Fashion",
    who: "clothing & fashion brands",
    title: "E-commerce Website for Clothing & Fashion Stores",
    description: "Online stores for clothing, boutiques and fashion brands: size and colour variants, lookbooks, UPI payments, orders and stock in one dashboard. TORQIEVO, Kerala.",
    keywords: ["clothing e-commerce website", "boutique website development", "fashion store website Kerala", "online clothing store India", "saree kurta online store website"],
    h1: "Online stores for clothing boutiques and fashion brands",
    lead: "Turn Instagram enquiries and WhatsApp orders into a proper online store, with sizes, colours, payments, orders and stock handled for you.",
    body: [
      "Fashion sells on photos, trust and speed. Customers want to see the fit, check sizes, pay easily and know exactly when their order will arrive.",
      "We are currently building an e-commerce platform for a growing clothing business, so we understand the real day-to-day problems: size charts, colour variants, returns, festive rushes and stock that changes every week.",
    ],
    problems: ["Answering 'price?' and 'size available?' on every post", "Stock mismatches between the shop and online", "Orders and payments tracked in chats and notebooks", "No repeat-customer system"],
    features: [
      { title: "Size & colour variants", body: "Clear options, size charts and stock per variant." },
      { title: "Lookbooks & collections", body: "New arrivals, festive edits and sale collections." },
      { title: "UPI & card payments", body: "Fast checkout through the gateway you choose, plus COD if needed." },
      { title: "Orders & returns", body: "Status updates, invoices, exchanges and returns." },
      { title: "Instagram & WhatsApp", body: "Share products and take customers straight to checkout." },
      { title: "Owner dashboard", body: "Today's sales, top sellers and low stock at a glance." },
    ],
    faqs: [
      { q: "Can customers order from Instagram?", a: "Yes. Every product gets its own link you can share on Instagram and WhatsApp, taking customers straight to the product and checkout." },
      { q: "Can I manage both my shop and online stock?", a: "Yes. We can keep one stock list for your physical shop and your online store, so you never sell something you don't have." },
    ],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["ecommerce-website-development", "mobile-app-development", "website-maintenance-support"],
  }),
  industry({
    slug: "accessories-jewellery",
    name: "Accessories & Jewellery",
    who: "accessories & jewellery stores",
    title: "Website & Online Store for Accessories and Jewellery",
    description: "E-commerce websites for jewellery, watches, bags and accessories stores: zoomable photos, variants, secure payments and order tracking. Built by TORQIEVO.",
    keywords: ["jewellery website development", "accessories online store", "jewellery e-commerce Kerala", "watch store website", "handbag online store India"],
    h1: "Online stores for jewellery and accessories",
    lead: "Beautiful, trustworthy product pages with zoomable photos, variants, secure payments and order tracking, so customers buy with confidence.",
    body: [
      "Accessories and jewellery are bought on detail and trust. Customers want to zoom in, compare, read about materials and feel safe paying online.",
      "We build stores that make small products look premium on a phone screen, with the trust signals buyers look for and a simple dashboard behind the scenes.",
    ],
    problems: ["Products look flat in chat photos", "Buyers hesitate to pay without trust signals", "Hard to manage many small items and variants"],
    features: [
      { title: "Zoom & gallery", body: "Sharp, zoomable photos and short videos." },
      { title: "Variants & materials", body: "Sizes, finishes, colours and material details." },
      { title: "Trust signals", body: "Reviews, certificates, policies and secure checkout." },
      { title: "Gift options", body: "Gift notes, wrapping and occasion collections." },
      { title: "Orders & tracking", body: "Courier tracking and status updates." },
      { title: "Stock dashboard", body: "Many SKUs, managed simply." },
    ],
    faqs: [{ q: "Can I show certificates and material details?", a: "Yes. Each product can show materials, weights, certificates and care instructions." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["ecommerce-website-development", "business-website-design", "mobile-app-development"],
  }),
  industry({
    slug: "vehicle-accessories-spare-parts",
    name: "Vehicle Accessories & Spare Parts",
    who: "vehicle accessories & spare parts",
    title: "E-commerce for Bike & Car Accessories and Spare Parts",
    description: "Online stores for bike and car accessories and spare parts with search by vehicle model, compatibility details, stock and orders. TORQIEVO, Kerala, India.",
    keywords: ["spare parts website development", "bike accessories online store", "car accessories e-commerce", "auto parts website India", "vehicle accessories shop Kerala"],
    h1: "Online stores for bike and car accessories and spare parts",
    lead: "Let customers find the right part for their exact vehicle, check stock and order online, without calling the shop.",
    body: [
      "In vehicle parts, the biggest question is always: will it fit my model? A good store answers that instantly.",
      "We build catalogues organised by brand, model and year, with compatibility details, stock levels and fitting information, plus tools for dealers and workshops if you sell wholesale.",
    ],
    problems: ["Endless calls asking 'is this available for my model?'", "Thousands of parts tracked manually", "Separate prices for retail and dealers"],
    features: [
      { title: "Search by vehicle", body: "Brand, model and year filters that show only parts that fit." },
      { title: "Compatibility details", body: "Clear fitment information on every product." },
      { title: "Large catalogues", body: "Manage thousands of parts and bulk updates." },
      { title: "Dealer pricing", body: "Separate logins and pricing for workshops and dealers." },
      { title: "Orders & dispatch", body: "Packing, courier and tracking in one flow." },
      { title: "Stock alerts", body: "Know what's running low before it runs out." },
    ],
    faqs: [{ q: "Can I sell to both customers and dealers?", a: "Yes. We can add separate dealer accounts with their own pricing and ordering, alongside your retail store." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["ecommerce-website-development", "web-application-development", "custom-software-development"],
  }),
  industry({
    slug: "restaurants-cafes",
    name: "Restaurants & Cafés",
    who: "restaurants & cafés",
    title: "Website, Online Ordering & Apps for Restaurants and Cafés",
    description: "Restaurant websites with menus, direct online ordering, table booking and QR menus, plus apps and dashboards. Built for restaurants and cafés by TORQIEVO.",
    keywords: ["restaurant website development", "online ordering system for restaurant", "QR menu", "cafe website Kerala", "restaurant app India"],
    h1: "Websites, ordering and apps for restaurants and cafés",
    lead: "Your menu, online ordering, table booking and QR menus on your own website, so more orders come directly to you.",
    body: [
      "Food aggregators bring orders, but they also take a large share and own the customer relationship. Your own ordering channel lets regular customers order directly from you.",
      "We build restaurant websites and ordering systems that are quick on a phone, easy to update and connected to your kitchen workflow.",
    ],
    problems: ["Depending fully on aggregator apps", "Printed menus that are always out of date", "Phone orders written down and missed"],
    features: [
      { title: "Digital menu", body: "Photos, prices and availability you can update instantly." },
      { title: "Direct online ordering", body: "Pickup and delivery orders straight to your kitchen." },
      { title: "Table booking", body: "Reservations with reminders." },
      { title: "QR menus", body: "Scan-to-order at the table." },
      { title: "Offers & loyalty", body: "Bring regulars back with offers." },
      { title: "Google presence", body: "Show up for 'restaurants near me' searches." },
    ],
    faqs: [{ q: "Can I take orders without paying aggregator commissions?", a: "Yes. A direct ordering system on your own website or app lets customers order from you directly. Payment gateway fees still apply." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["web-application-development", "mobile-app-development", "business-website-design"],
  }),
  industry({
    slug: "clinics-healthcare",
    name: "Clinics & Healthcare",
    who: "clinics & healthcare",
    title: "Clinic Website & Appointment Booking System Development",
    description: "Websites and appointment booking systems for clinics, dentists, physiotherapy and diagnostic centres, with reminders and patient records. TORQIEVO, Kerala.",
    keywords: ["clinic website development", "doctor appointment booking system", "dental clinic website Kerala", "hospital software India", "patient management system"],
    h1: "Websites and booking systems for clinics and healthcare",
    lead: "Online appointments, reminders, doctor schedules and simple patient records, so your front desk spends less time on the phone.",
    body: [
      "Patients today want to check timings, choose a doctor and book a slot without waiting on hold.",
      "We build clinic websites and booking systems that reduce no-shows and phone traffic, while keeping patient information private and secure.",
    ],
    problems: ["Appointment books and phone queues", "Missed appointments and no-shows", "Patient details spread across paper files"],
    features: [
      { title: "Online booking", body: "Patients choose doctor, date and slot." },
      { title: "Reminders", body: "SMS, WhatsApp or email reminders that reduce no-shows." },
      { title: "Doctor schedules", body: "Manage availability, leave and multiple branches." },
      { title: "Patient records", body: "Simple, secure records with role-based access." },
      { title: "Services & doctors pages", body: "Clear information that builds trust." },
      { title: "Local search", body: "Set up to be found by nearby patients." },
    ],
    faqs: [{ q: "Is patient data kept private?", a: "Yes. We use secure logins, role-based access and encrypted connections, and collect only what the clinic needs." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["web-application-development", "business-website-design", "ai-automation-solutions"],
  }),
  industry({
    slug: "salons-spas",
    name: "Salons & Spas",
    who: "salons & spas",
    title: "Salon & Spa Website with Online Booking System",
    description: "Websites and booking apps for salons, beauty parlours and spas: services menu, online booking, reminders, staff schedules and memberships. By TORQIEVO.",
    keywords: ["salon booking website", "beauty parlour website Kerala", "spa booking system", "salon app development India"],
    h1: "Online booking and websites for salons and spas",
    lead: "Show your services and let clients book their favourite stylist online, any time, with reminders and memberships built in.",
    body: [
      "Salons run on appointments and repeat visits. Every missed call is a missed booking.",
      "We build salon websites and booking systems that keep your chairs full and your regulars coming back.",
    ],
    problems: ["Bookings lost while the team is busy", "No-shows and double bookings", "No record of regular clients' preferences"],
    features: [
      { title: "Services menu", body: "Services, durations and photos." },
      { title: "Online booking", body: "Pick a service, stylist and time." },
      { title: "Reminders", body: "Automatic reminders reduce no-shows." },
      { title: "Staff schedules", body: "Manage shifts and availability." },
      { title: "Memberships & packages", body: "Reward and retain regulars." },
      { title: "Reviews & gallery", body: "Show your best work." },
    ],
    faqs: [{ q: "Can clients choose a specific stylist?", a: "Yes. Clients can pick a stylist and see only that person's free slots." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["web-application-development", "business-website-design", "mobile-app-development"],
  }),
  industry({
    slug: "retail-shops-supermarkets",
    name: "Retail Shops & Supermarkets",
    who: "retail shops & supermarkets",
    title: "Software, Billing & Online Ordering for Retail Shops",
    description: "Online ordering, billing, stock and customer software for retail shops, supermarkets and wholesalers. Custom-built by TORQIEVO in Palakkad, Kerala.",
    keywords: ["retail shop software", "supermarket online ordering", "billing and inventory software Kerala", "grocery app development", "wholesale ordering portal"],
    h1: "Online ordering and smart software for retail shops",
    lead: "Online orders, billing, stock, suppliers and customer records connected in one system built around your shop.",
    body: [
      "Neighbourhood shops and supermarkets know their customers better than any big platform. The right software lets you serve them faster, online and in store.",
      "We build ordering websites, delivery apps and management systems that fit how your shop runs today.",
    ],
    problems: ["Phone and WhatsApp orders written by hand", "Stock counts that never match", "No view of which products really sell"],
    features: [
      { title: "Online ordering", body: "Customers order for pickup or home delivery." },
      { title: "Stock & suppliers", body: "Track stock, purchases and suppliers." },
      { title: "Billing", body: "Fast billing connected to stock." },
      { title: "Customer records", body: "Credit, history and offers per customer." },
      { title: "Reports", body: "Sales, margins and fast movers." },
      { title: "Delivery management", body: "Assign and track deliveries." },
    ],
    faqs: [{ q: "Can you connect online orders to my existing billing?", a: "Often, yes. We review your current setup and suggest the simplest way to connect them, or build a system that does both." }],
    plan: "Custom Software",
    packageSlug: "custom-software",
    services: ["custom-software-development", "ecommerce-website-development", "mobile-app-development"],
  }),
  industry({
    slug: "education-coaching",
    name: "Education & Coaching",
    who: "schools, colleges & coaching centres",
    title: "Websites & Software for Schools and Coaching Centres",
    description: "Websites, admission forms, student portals, fee tracking and learning apps for schools, colleges, tuition and coaching centres. TORQIEVO, Kerala.",
    keywords: ["school website development Kerala", "coaching centre app", "student management system", "tuition centre website", "online admission system India"],
    h1: "Websites, portals and apps for education and coaching",
    lead: "Admissions, student portals, attendance, fees and learning materials online, for schools, colleges, tuition and coaching centres.",
    body: [
      "Parents and students expect to find courses, apply and stay updated online.",
      "We build education websites and systems that save staff time and keep everyone informed.",
    ],
    problems: ["Admissions on paper forms", "Fee reminders sent one by one", "Notes and updates scattered in group chats"],
    features: [
      { title: "Admissions online", body: "Enquiry and application forms with document upload." },
      { title: "Student portal", body: "Timetables, materials, results and notices." },
      { title: "Fee tracking", body: "Dues, receipts and reminders." },
      { title: "Attendance", body: "Simple attendance with parent updates." },
      { title: "Learning app", body: "Videos, notes and tests on mobile." },
      { title: "Course pages", body: "Clear course pages that show up in search." },
    ],
    faqs: [{ q: "Can parents get updates automatically?", a: "Yes. Attendance, fees and announcements can be sent automatically by SMS, WhatsApp or email." }],
    plan: "Web Apps & E-commerce",
    packageSlug: "web-apps-ecommerce",
    services: ["web-application-development", "mobile-app-development", "ai-automation-solutions"],
  }),
  industry({
    slug: "real-estate",
    name: "Real Estate & Builders",
    who: "real estate & builders",
    title: "Real Estate Website & Property Listing Development",
    description: "Property listing websites, lead capture and CRM-style systems for real estate agents, builders and developers. Built by TORQIEVO, Palakkad, Kerala.",
    keywords: ["real estate website development", "property listing website Kerala", "builder website design", "real estate CRM India"],
    h1: "Property websites and lead systems for real estate",
    lead: "Listings with photos, maps and enquiry forms, plus a system to track every lead from first call to site visit.",
    body: [
      "Property buyers research online long before they call.",
      "We build listing websites and lead management tools that present your projects well and make sure no enquiry is forgotten.",
    ],
    problems: ["Leads scattered across calls, portals and chats", "Listings that are hard to browse on phones", "No follow-up system"],
    features: [
      { title: "Property listings", body: "Filters, photos, floor plans and maps." },
      { title: "Project pages", body: "Amenities, progress updates and brochures." },
      { title: "Lead capture", body: "Enquiry and site-visit forms." },
      { title: "Lead tracking", body: "Follow-ups, notes and status for every lead." },
      { title: "WhatsApp connect", body: "Instant chat from every listing." },
      { title: "Local search", body: "Built to be found in local searches." },
    ],
    faqs: [{ q: "Can I track leads from different sources?", a: "Yes. Leads from your website, calls and other sources can be collected in one place with follow-up reminders." }],
    plan: "Custom Software",
    packageSlug: "custom-software",
    services: ["web-application-development", "custom-software-development", "business-website-design"],
  }),
  industry({
    slug: "startups",
    name: "Startups & New Ventures",
    who: "startups & founders",
    title: "MVP, App & Software Development for Startups",
    description: "Build your startup's MVP, web app or mobile app with experienced senior engineers who are founders themselves. Product thinking first. TORQIEVO, India.",
    keywords: ["MVP development India", "startup app development", "software development for startups", "tech partner for startup Kerala"],
    h1: "Build your startup's product with engineers who are founders too",
    lead: "From idea to MVP to scale: product thinking, design and engineering from a team that is building its own startup.",
    body: [
      "We know the startup road because we are on it. TORQIEVO's founders left senior engineering roles to build their own company, so we understand tight budgets, changing priorities and the need to ship.",
      "We help you shape the idea, cut it down to a strong first version, and build it on a foundation that can scale when it works.",
    ],
    problems: ["An idea but no technical co-founder", "Unsure what to build first", "Worried an MVP won't scale"],
    features: [
      { title: "Idea to scope", body: "Shape the idea into a clear, buildable first version." },
      { title: "Design", body: "Screens and flows tested before code." },
      { title: "MVP build", body: "Web or mobile, built to be extended." },
      { title: "Launch support", body: "Analytics, feedback and quick improvements." },
      { title: "Scale up", body: "Architecture that grows with your users." },
      { title: "Code handover", body: "Your codebase on request, under a written agreement." },
    ],
    faqs: [{ q: "Can you help if I only have an idea?", a: "Yes. That's exactly where we like to start. We'll help you turn it into a clear plan with a free consultation." }],
    plan: "Custom Software",
    packageSlug: "custom-software",
    services: ["custom-software-development", "mobile-app-development", "ai-automation-solutions"],
  }),
];

/* ───────────────────────────── Locations ───────────────────────────── */

export const locationPages: Landing[] = [
  {
    slug: "palakkad",
    name: "Palakkad",
    title: "Software, Website & App Development Company in Palakkad",
    description:
      "TORQIEVO is a software company in Palakkad, Kerala building websites, e-commerce stores, mobile apps and custom software for local businesses. Free consultation.",
    keywords: ["software company in Palakkad", "website development Palakkad", "app development Palakkad", "web design company Palakkad", "IT company Palakkad", "customized software Palakkad", "e-commerce website Palakkad"],
    eyebrow: "Palakkad, Kerala",
    h1: "Your software, website and app development team in Palakkad",
    lead: "TORQIEVO is a Palakkad-based software company founded by senior software engineers. We build websites, online stores, mobile apps and custom software for businesses in Palakkad and beyond.",
    body: [
      "Palakkad is home to thousands of hard-working businesses: textile and clothing shops, spare parts dealers, clinics, schools, restaurants, rice mills and traders. Many of them are excellent at what they do but still hard to find, book or buy from online.",
      "TORQIEVO was started here to change that. We are local, so we can meet you in person, see how your business works and build software that genuinely fits. And because our founders spent years building large systems for IT companies, you get the same engineering quality that bigger cities offer, without leaving Palakkad.",
      "Whether you are in Palakkad town, Ottapalam, Shoranur, Mannarkkad, Chittur, Alathur or Pattambi, we're a call or a short drive away.",
    ],
    featuresTitle: "What we do for Palakkad businesses",
    features: [
      { title: "Business websites", body: "Get found on Google and Google Maps with a fast, professional site." },
      { title: "E-commerce stores", body: "Sell across Kerala and India from your own online store." },
      { title: "Mobile apps", body: "Android and iOS apps for your regular customers." },
      { title: "Custom software", body: "Billing, stock, bookings and management systems." },
      { title: "AI & automation", body: "Assistants and automations that save time." },
      { title: "Local support", body: "Meet us in person and get help when you need it." },
    ],
    faqs: [
      { q: "Where is TORQIEVO located?", a: "TORQIEVO is based in Palakkad, Kerala (PIN 678612), India. We meet local clients in person and work with clients across India and overseas online." },
      { q: "Can you meet us at our shop or office in Palakkad?", a: "Yes. For clients in and around Palakkad, we're happy to visit, understand how you work and discuss your project in person." },
      { q: "Do you build affordable websites for small businesses in Palakkad?", a: "Yes. We quote based on exactly what you need, with a free, itemised written quotation and no hidden charges." },
    ],
    plan: "Not sure yet",
    related: { services: ["business-website-design", "ecommerce-website-development", "custom-software-development", "mobile-app-development"], industries: ["clothing-fashion", "vehicle-accessories-spare-parts", "clinics-healthcare", "retail-shops-supermarkets"], locations: ["kerala", "coimbatore", "thrissur"] },
  },
  {
    slug: "kerala",
    name: "Kerala",
    title: "Website, App & Software Development Company in Kerala",
    description:
      "TORQIEVO builds websites, e-commerce stores, mobile apps and custom software for businesses across Kerala, from Kasaragod to Thiruvananthapuram. Based in Palakkad.",
    keywords: ["software company Kerala", "website development Kerala", "app development company Kerala", "e-commerce website Kerala", "web design Kerala"],
    eyebrow: "Across Kerala",
    h1: "Software and app development for businesses across Kerala",
    lead: "From our base in Palakkad, we build websites, online stores, mobile apps and custom software for businesses in every district of Kerala.",
    body: [
      "Kerala's businesses are ambitious, digital-savvy and increasingly selling beyond their own town. The right website or app lets a shop in Thrissur sell across India, or a clinic in Kozhikode fill its appointment book online.",
      "We work with clients in Kochi, Thrissur, Kozhikode, Malappuram, Kannur, Kottayam, Thiruvananthapuram and every district in between, meeting in person where it helps and working online the rest of the time.",
    ],
    featuresTitle: "What we build for Kerala businesses",
    features: [
      { title: "Business websites", body: "Fast, mobile-first and ready for Google." },
      { title: "E-commerce", body: "Sell clothing, accessories, spices, handicrafts and more online." },
      { title: "Mobile apps", body: "Android and iOS apps under your brand." },
      { title: "Custom software", body: "Systems built around your workflow." },
      { title: "AI & automation", body: "Practical AI that saves time." },
      { title: "Maintenance", body: "Support that continues after launch." },
    ],
    faqs: [
      { q: "Do you work with businesses outside Palakkad?", a: "Yes. We work with businesses across Kerala, India and overseas. Most work happens through video calls, shared demo links and WhatsApp, with in-person meetings where useful." },
    ],
    plan: "Not sure yet",
    related: { services: ["ecommerce-website-development", "web-application-development", "mobile-app-development"], locations: ["palakkad", "thrissur", "india"] },
  },
  {
    slug: "coimbatore",
    name: "Coimbatore",
    title: "Website & Software Development for Coimbatore Businesses",
    description:
      "Just across the border from Palakkad, TORQIEVO builds websites, e-commerce stores, apps and custom software for textile, manufacturing and retail businesses in Coimbatore.",
    keywords: ["website development Coimbatore", "software company near Coimbatore", "app development Coimbatore", "textile e-commerce website Tamil Nadu"],
    eyebrow: "Coimbatore, Tamil Nadu",
    h1: "Software and website development for Coimbatore businesses",
    lead: "Palakkad and Coimbatore are neighbours. We build websites, online stores, apps and custom software for Coimbatore's textile, manufacturing, retail and service businesses.",
    body: [
      "Coimbatore is one of South India's great business cities, known for textiles, engineering, manufacturing and education. Many of these businesses still run on phone calls, spreadsheets and paper.",
      "TORQIEVO is close enough to meet you in person and experienced enough to build the systems your business needs: dealer portals, order management, e-commerce and more.",
    ],
    featuresTitle: "How we help Coimbatore businesses",
    features: [
      { title: "Textile & garment e-commerce", body: "Retail and wholesale online stores." },
      { title: "Dealer & distributor portals", body: "Orders, pricing and stock for your network." },
      { title: "Manufacturing tools", body: "Orders, production tracking and reports." },
      { title: "Business websites", body: "Professional, fast and ready for Google." },
      { title: "Mobile apps", body: "Apps for customers, staff or dealers." },
      { title: "Maintenance", body: "Ongoing support." },
    ],
    faqs: [{ q: "Can you visit our office in Coimbatore?", a: "Yes. Coimbatore is close to our base in Palakkad, so in-person meetings are easy to arrange." }],
    plan: "Not sure yet",
    related: { services: ["custom-software-development", "ecommerce-website-development", "web-application-development"], locations: ["palakkad", "india"] },
  },
  {
    slug: "thrissur",
    name: "Thrissur",
    title: "Website, App & Software Development for Thrissur Businesses",
    description:
      "TORQIEVO builds websites, online stores for jewellery and textiles, apps and custom software for businesses in Thrissur, Kerala. Based next door in Palakkad.",
    keywords: ["website development Thrissur", "software company Thrissur", "jewellery website Thrissur", "app development Thrissur"],
    eyebrow: "Thrissur, Kerala",
    h1: "Software and website development for Thrissur businesses",
    lead: "Thrissur's jewellery, textile, education and healthcare businesses deserve software as strong as their reputation. We're right next door in Palakkad.",
    body: [
      "Thrissur, Kerala's cultural capital, is known for its jewellery, textiles, banking, education and hospitals.",
      "We help Thrissur businesses build trust online and serve customers faster, with professional websites, secure online stores and custom systems.",
    ],
    featuresTitle: "How we help Thrissur businesses",
    features: [
      { title: "Jewellery & textile stores", body: "Premium e-commerce with trust built in." },
      { title: "Clinic & hospital booking", body: "Appointments and reminders online." },
      { title: "Education portals", body: "Admissions, students and fees online." },
      { title: "Business websites", body: "Fast, professional and ready for Google." },
      { title: "Custom software", body: "Systems built around your workflow." },
      { title: "Maintenance", body: "Ongoing support." },
    ],
    faqs: [{ q: "Do you meet clients in Thrissur?", a: "Yes. Thrissur is close to Palakkad, so we can meet in person when it helps." }],
    plan: "Not sure yet",
    related: { services: ["ecommerce-website-development", "business-website-design", "web-application-development"], industries: ["accessories-jewellery", "clothing-fashion"], locations: ["palakkad", "kerala"] },
  },
  {
    slug: "india",
    name: "All of India",
    title: "Website, App & Custom Software Development Company in India",
    description:
      "TORQIEVO works with businesses across India, building e-commerce websites, web apps, mobile apps and custom software remotely, with clear updates and demos.",
    keywords: ["software development company India", "website development company India", "app development company India", "affordable website development India", "best software development team India", "remote software development team"],
    eyebrow: "Across India",
    h1: "A software development team for businesses across India",
    lead: "Wherever you are in India, from Bengaluru and Chennai to Mumbai, Delhi and Hyderabad, we can build your website, app or software together, online.",
    body: [
      "TORQIEVO is based in Palakkad, Kerala, and works with clients all over India. Modern software projects don't need everyone in one room. They need clear communication, regular demos and a team that does what it says.",
      "That's how we work: a video discovery call, a written proposal and quotation, design approval before development, a private demo link to watch progress, and support after launch.",
      "Our founders are senior software engineers who have built software for businesses across many sectors. That experience is now available directly to businesses of every size.",
    ],
    featuresTitle: "What we build",
    features: [
      { title: "E-commerce websites", body: "Online stores built for Indian payments and delivery." },
      { title: "Web applications", body: "Bookings, portals, dashboards and workflows." },
      { title: "Mobile apps", body: "Android and iOS, published under your brand." },
      { title: "Custom software", body: "Systems shaped around your business." },
      { title: "AI & automation", body: "Practical AI for real work." },
      { title: "Maintenance", body: "Support after launch." },
    ],
    faqs: [
      { q: "Can we work together if we're not in Kerala?", a: "Yes. We work with clients across India through video calls, WhatsApp, email and a private demo link where you can see progress at any time." },
      { q: "Which payment methods do you accept?", a: "UPI, bank transfer and cheque. The payment schedule and applicable taxes are written in your quotation, agreement and invoice." },
    ],
    plan: "Not sure yet",
    related: { services: ["ecommerce-website-development", "web-application-development", "mobile-app-development", "custom-software-development"], locations: ["kerala", "international"] },
  },
  {
    slug: "international",
    name: "International clients",
    title: "Offshore Software Development Team in India for Global Clients",
    description:
      "Work with TORQIEVO, a software company in Kerala, India, on web apps, e-commerce, mobile apps and custom software. Clear communication across time zones.",
    keywords: ["offshore software development India", "hire software team in India", "outsource web development India", "outsource app development Kerala", "Indian software company for international clients"],
    eyebrow: "Worldwide",
    h1: "Your software development partner in India, wherever you are",
    lead: "We work with businesses and founders outside India on web apps, e-commerce stores, mobile apps and custom software, with clear communication and real engineering quality.",
    body: [
      "Outsourcing works when you have a team you can trust: honest about scope, clear about progress and serious about quality. That is the kind of company we set out to build.",
      "TORQIEVO's founders are senior software engineers with years of experience building software for businesses. We communicate in clear English, plan overlap hours across time zones, share progress through a private demo link and document everything in writing.",
      "We're happy to work with clients in the Middle East, UK, Europe, USA, Canada, Australia, Singapore and anywhere else.",
    ],
    featuresTitle: "How we work with international clients",
    features: [
      { title: "Clear scope", body: "A written proposal, quotation and agreement before work starts." },
      { title: "Overlap hours", body: "Calls and updates planned around your time zone." },
      { title: "Regular demos", body: "A private demo link to see progress any time." },
      { title: "Secure handover", body: "Code handover on request under a written agreement." },
      { title: "Invoices", body: "Proper invoices, with payment terms in your agreement." },
      { title: "After-launch support", body: "Maintenance plans that keep things running." },
    ],
    faqs: [
      { q: "Do you work with clients outside India?", a: "Yes. We'd love to work with clients overseas. Get in touch by email or WhatsApp and we'll arrange a call at a time that suits you." },
      { q: "How do we communicate across time zones?", a: "We agree on regular call times that overlap with your working day, share written updates, and keep a private demo link always up to date." },
    ],
    plan: "Not sure yet",
    related: { services: ["web-application-development", "custom-software-development", "mobile-app-development", "ai-automation-solutions"], locations: ["india"] },
  },
];

export const getService = (slug: string) => servicePages.find((p) => p.slug === slug);
export const getIndustry = (slug: string) => industryPages.find((p) => p.slug === slug);
export const getLocation = (slug: string) => locationPages.find((p) => p.slug === slug);

export const hubs = {
  services: { path: "/services", label: "Services", pages: servicePages },
  industries: { path: "/industries", label: "Industries", pages: industryPages },
  locations: { path: "/locations", label: "Locations", pages: locationPages },
} as const;

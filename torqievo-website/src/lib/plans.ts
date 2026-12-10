/**
 * Package information shown on each "View more" page (/pricing/<slug>) and used by the "Get started" pop-up.
 *
 * IMPORTANT (company policy): this website never shows prices, quotation amounts, tax or charge percentages,
 * payment-split percentages or fixed delivery timelines. Those are shared privately in the quotation,
 * agreement and invoice. Keep it that way when you edit this file.
 */

export type StoryKey = "profile" | "ecommerce" | "mobile" | "software" | "maintenance";

export type PlanSection = { title: string; intro?: string; items: (string | { label: string; detail: string })[] };

export type PlanDetail = {
  slug: string;
  category: "Package" | "Maintenance";
  name: string;
  story: StoryKey;
  tagline: string;
  summary: string;
  bestFor: string[];
  /** Short line shown on the package card. */
  cardNote: string;
  storyCaption: string[];
  sections: PlanSection[];
  example?: { title: string; lines: string[]; note: string };
};

/* ───────── Shared sections ───────── */

export const quoteSteps = [
  { title: "Tell us what you need", body: "Fill in the Get started form, call us or message us on WhatsApp." },
  { title: "Free discovery call", body: "We understand your business, your customers and the problem to solve." },
  { title: "Written quotation", body: "You get an itemised quotation with scope, payment schedule and applicable taxes." },
  { title: "Agreement & kick-off", body: "Once you approve and sign the agreement, we start building." },
];

const quoteSection: PlanSection = {
  title: "How you get your quotation",
  intro: "Every business is different, so we don't list prices on the website. Your quotation is free and there's no obligation.",
  items: quoteSteps.map((s) => ({ label: s.title, detail: s.body })),
};

const paymentSection: PlanSection = {
  title: "How payment works",
  items: [
    { label: "Milestone payments", detail: "The project is paid in stages: an advance to start, then payments at agreed milestones. The exact schedule is written in your quotation and agreement." },
    { label: "Taxes", detail: "Applicable taxes (such as GST) are charged at the rate in force on the invoice date and are shown on your quotation and invoice." },
    { label: "Payment methods", detail: "UPI, bank transfer or cheque. You receive an invoice and a receipt for every payment." },
    { label: "Refunds", detail: "Payments are non-refundable once work has started. See our Refund & Cancellation Policy for details." },
  ],
};

const thirdPartySection: PlanSection = {
  title: "Third-party costs (paid by you)",
  intro: "These are charged by other companies, are not part of our quotation, and are paid directly by you. We help you set them up.",
  items: [
    "Hosting and server charges",
    "Domain name registration and renewal",
    "Payment gateway fees on every transaction",
    "Google Play and Apple App Store developer accounts",
    "Analytics, email, SMS or WhatsApp service charges and any paid tools or plugins",
  ],
};

const afterLaunchSection: PlanSection = {
  title: "After launch & your code",
  items: [
    { label: "Bug fixes", detail: "Anything we built that doesn't work as agreed is fixed free during the bug-fix period stated in your agreement." },
    { label: "We stay with you", detail: "Our maintenance plans keep your product updated, secure and backed up, so you don't need a technical team." },
    { label: "Full code handover", detail: "If you'd like the complete codebase, we hand it over on request under a written handover agreement, once all payments are cleared." },
  ],
};

const timelineSection: PlanSection = {
  title: "How long will it take?",
  items: [
    "Timelines depend on your business requirements, the features you choose and how quickly content and approvals come in.",
    "We share an estimated schedule in your proposal after the discovery call.",
    "Bigger projects can be delivered in phases, so you start using the most important parts first.",
  ],
};

const resultsSection: PlanSection = {
  title: "About results",
  items: [
    "We build tools that make it easier for customers to find you, buy from you and come back.",
    "Sales and growth depend on many things outside our control (your products, pricing, marketing and market), so we don't guarantee any specific revenue, profit or growth.",
  ],
};

const promise: PlanSection = {
  title: "Our no-hidden-charges promise",
  items: [
    "Everything we'll build is listed in your written quotation before any work starts.",
    "Nothing is added later without a written Change Request that you approve first.",
    "Third-party costs are explained upfront, so there are no surprises.",
  ],
};

/* ───────── Plans ───────── */

export const plans: PlanDetail[] = [
  {
    slug: "business-web-profile",
    category: "Package",
    name: "Business Web Profile",
    story: "profile",
    tagline: "Your business, online and open 24/7.",
    summary:
      "A fast, professional website that tells customers who you are, what you offer and how to reach you, with one tap to call, WhatsApp, get directions or send an enquiry.",
    bestFor: ["Shops & retail", "Clinics & doctors", "Salons & studios", "Restaurants & cafés", "Service businesses"],
    cardNote: "Quoted for your business",
    storyCaption: [
      "A customer searches for your service on Google",
      "Your TORQIEVO web profile shows up",
      "It builds trust: services, photos and reviews",
      "One tap to call, WhatsApp or get directions",
      "A new enquiry lands on your phone",
    ],
    sections: [
      {
        title: "What's included",
        items: [
          "A custom design in your brand colours and logo (not a template)",
          "A fast-scrolling page with the sections your business needs",
          "Mobile-first layout that works on every phone, tablet and computer",
          "Tap-to-call, WhatsApp chat and Google Maps directions buttons",
          "An enquiry or booking form that sends details straight to you",
          "Basic SEO setup: page title, description, sitemap and Google indexing",
          "SSL security (the padlock) and a share preview for WhatsApp and social media",
          "A round of revisions after you see the first version",
          "A free bug-fix period after launch, as stated in your agreement",
        ],
      },
      {
        title: "Typical sections",
        intro: "Most businesses choose these, but you can swap or add any of them:",
        items: [
          { label: "Home", detail: "Your name, what you do, your best photo and the main call-to-action." },
          { label: "Services or Products", detail: "What you offer, with short descriptions." },
          { label: "Gallery", detail: "Photos of your work, shop, team or products." },
          { label: "Reviews", detail: "Customer reviews, or a link to your Google reviews." },
          { label: "Contact", detail: "Address, map, opening hours, phone, WhatsApp and the enquiry form." },
        ],
      },
      {
        title: "What we need from you",
        items: [
          "Your logo, if you have one",
          "Photos of your business, work or products",
          "Your list of services or products",
          "Contact details, address and opening hours",
          "A few customer reviews, if you have them",
        ],
      },
      {
        title: "Not included",
        items: ["Online payments, customer logins or admin dashboards (that's Web Apps & E-commerce)", "Professional photography"],
      },
      timelineSection,
      quoteSection,
      paymentSection,
      thirdPartySection,
      afterLaunchSection,
      promise,
    ],
  },
  {
    slug: "web-apps-ecommerce",
    category: "Package",
    name: "Web Apps & E-commerce",
    story: "ecommerce",
    tagline: "Sell online and run your business from one dashboard.",
    summary:
      "Online stores and web apps built around how your business works. Customers browse, order and pay online, and you manage products, orders, stock and customers from one dashboard.",
    bestFor: ["Clothing & fashion stores", "Accessories & jewellery", "Motor vehicle accessories", "Retail & supermarkets", "Bookings & customer portals"],
    cardNote: "Quoted for your requirements",
    storyCaption: [
      "Shoppers browse your catalogue on any phone",
      "They pick a size and add to cart",
      "Checkout with UPI, card or cash on delivery",
      "You track every order and dispatch",
      "Stock alerts and repeat customers on your dashboard",
    ],
    sections: [
      {
        title: "E-commerce stores for every kind of business",
        intro: "We build online stores for any business that sells products:",
        items: [
          { label: "Clothing & fashion", detail: "Boutiques, sarees, ethnic wear, kidswear and fashion labels, with sizes, colours and lookbooks." },
          { label: "Accessories & jewellery", detail: "Bags, watches, footwear, jewellery and gift stores." },
          { label: "Motor vehicle accessories", detail: "Car and bike accessories, spare parts and fitments, searchable by vehicle model." },
          { label: "Retail & more", detail: "Supermarkets, electronics, home décor, bakeries and any other store." },
        ],
      },
      {
        title: "What an online store can include",
        intro: "You choose the features you need. Each one is listed in your quotation:",
        items: [
          { label: "Product catalogue", detail: "Photos, sizes, colours, variants, categories, search and filters." },
          { label: "Cart & checkout", detail: "Smooth mobile checkout, coupons and offers." },
          { label: "Payments", detail: "UPI, cards, wallets and cash on delivery through a payment gateway." },
          { label: "Orders & delivery", detail: "Order tracking, invoices, courier or shipping integration." },
          { label: "Stock & inventory", detail: "Live stock counts, low-stock alerts and size-wise inventory." },
          { label: "Customers", detail: "Accounts, wishlists, order history and repeat-customer insights." },
          { label: "Notifications", detail: "WhatsApp, SMS and email updates for you and your customers." },
          { label: "Owner dashboard", detail: "Sales, top products, orders and reports, downloadable as Excel." },
        ],
      },
      {
        title: "Web applications",
        intro: "Not selling products? We also build web apps for services and operations:",
        items: [
          "Booking and appointment systems",
          "Customer portals and membership apps",
          "Staff, inventory and workflow tools",
          "Admin dashboards and reports",
        ],
      },
      {
        title: "What you always get",
        items: [
          "Brand setup: your logo, colours and fonts across the store or app",
          "A dedicated contact and regular progress updates with a private demo link",
          "Mobile-first, responsive design for every screen",
          "Secure setup with SSL and deployment to your domain",
          "Training and a short how-to guide for you and your staff",
        ],
      },
      timelineSection,
      quoteSection,
      paymentSection,
      thirdPartySection,
      afterLaunchSection,
      resultsSection,
      promise,
    ],
    example: {
      title: "Example: an online store for a clothing shop",
      lines: ["Product catalogue with sizes & colours", "Cart, UPI & cash-on-delivery checkout", "Order tracking with WhatsApp updates", "Stock alerts & owner dashboard"],
      note: "Every feature is listed and priced in your private quotation before work begins.",
    },
  },
  {
    slug: "mobile-app",
    category: "Package",
    name: "Mobile App",
    story: "mobile",
    tagline: "Your service, in your customers' pockets.",
    summary:
      "Android and iOS apps under your own brand, with logins, push notifications and an admin panel, published on the Play Store and App Store.",
    bestFor: ["Shopping & e-commerce apps", "Delivery & ordering", "Loyalty & rewards", "Field staff apps", "Community & membership"],
    cardNote: "Quoted for your requirements",
    storyCaption: [
      "We design your app screen by screen",
      "Built for Android and iOS",
      "Published on the Play Store & App Store",
      "Push notifications bring customers back",
      "Your brand, on their home screen",
    ],
    sections: [
      {
        title: "What you always get",
        items: [
          "Brand setup: app icon, splash screen, colours and fonts",
          "Test builds you can install on your own phone during development",
          "A dedicated contact and regular progress updates",
          "Store listing setup: screenshots, description and submission",
          "Training and a short how-to guide",
        ],
      },
      {
        title: "Features you can choose",
        intro: "You only pay for what you need. Each feature is listed in your quotation:",
        items: [
          { label: "Platforms", detail: "Android, iOS or both." },
          { label: "Login & profiles", detail: "Phone OTP, email or Google sign-in." },
          { label: "Shopping", detail: "Catalogue, cart, payments and order tracking." },
          { label: "Push notifications", detail: "Offers, reminders and order updates." },
          { label: "Admin panel", detail: "A web dashboard to manage the app's content, orders and users." },
          { label: "Maps & location", detail: "Store finder, delivery tracking or check-ins." },
          { label: "Chat & support", detail: "In-app chat or WhatsApp support." },
          { label: "Offline mode", detail: "Keep working without internet and sync later." },
        ],
      },
      timelineSection,
      quoteSection,
      paymentSection,
      thirdPartySection,
      afterLaunchSection,
      resultsSection,
      promise,
    ],
    example: {
      title: "Example: a shopping app for a fashion store",
      lines: ["Android + iOS", "Catalogue, cart & UPI payment", "Push notifications for new arrivals", "Admin panel for orders & stock"],
      note: "Every feature is listed and priced in your private quotation before work begins.",
    },
  },
  {
    slug: "custom-software",
    category: "Package",
    name: "Custom Software",
    story: "software",
    tagline: "Software shaped around a real-world problem.",
    summary:
      "When off-the-shelf tools don't fit, we study the problem with you and build software that does exactly what your business needs: internal tools, automations and integrations.",
    bestFor: ["Billing & inventory", "Workflow automation", "Multi-branch operations", "Reports & dashboards", "Replacing spreadsheets"],
    cardNote: "Quoted after a discovery call",
    storyCaption: [
      "Notebooks, spreadsheets and endless follow-ups",
      "We map how your work really flows",
      "We design one system around it",
      "Repetitive tasks run automatically",
      "Hours saved, every single day",
    ],
    sections: [
      {
        title: "What you always get",
        items: [
          "A discovery workshop to understand the problem and how your team works",
          "Solution design: a written plan of modules, screens and data",
          "Regular demos while we build",
          "Secure setup with backups and role-based access",
          "Staff training and a written user guide",
        ],
      },
      {
        title: "Modules you can choose",
        items: [
          { label: "Custom modules", detail: "Billing, inventory, HR, CRM, scheduling or anything your work needs." },
          { label: "Automations", detail: "Reminders, invoices, reports and approvals that run on their own." },
          { label: "Integrations", detail: "Accounting tools, Google Workspace, WhatsApp, payment gateways or existing software." },
          { label: "Data migration", detail: "Moving records from Excel, notebooks or old software." },
          { label: "Multi-branch & roles", detail: "Separate access for branches, managers and staff." },
          { label: "Offline or desktop use", detail: "When internet is unreliable or a desktop app is needed." },
        ],
      },
      timelineSection,
      quoteSection,
      paymentSection,
      thirdPartySection,
      afterLaunchSection,
      resultsSection,
      promise,
    ],
    example: {
      title: "Example: billing & stock for a 2-branch shop",
      lines: ["Billing with tax invoices", "Stock tracking for both branches", "Daily sales report on WhatsApp"],
      note: "Every module is listed and priced in your private quotation before work begins.",
    },
  },
  {
    slug: "maintenance",
    category: "Maintenance",
    name: "Maintenance & Support",
    story: "maintenance",
    tagline: "We stay with you after your website or app goes live.",
    summary:
      "Maintenance keeps your website, store or app safe, backed up and working, and gives you support for small changes every month. New features are quoted separately.",
    bestFor: ["Peace of mind", "Regular content & product updates", "Business-critical stores and apps"],
    cardNote: "Monthly, quarterly or yearly plans",
    storyCaption: [
      "Security updates installed",
      "Backups saved safely",
      "Uptime watched around the clock",
      "Your change requests handled",
      "Everything healthy, every month",
    ],
    sections: [
      {
        title: "What maintenance covers",
        items: [
          { label: "Updates", detail: "We install security patches and software updates so your site stays safe and fast." },
          { label: "Backups", detail: "We save copies of your website or app and its data. If anything goes wrong, we restore it." },
          { label: "Uptime monitoring", detail: "Your site is checked automatically. If it goes down, we're alerted and we fix it." },
          { label: "Support time", detail: "Time each month for small edits: text, products, prices, photos, timings and so on." },
          { label: "Response time", detail: "How quickly we start on your request after you message us. Higher plans get faster responses." },
        ],
      },
      {
        title: "Basic: Keep it running",
        intro: "For a simple web profile that rarely changes.",
        items: ["Regular security & software updates", "Regular backups", "Support time for small edits", "Standard response time"],
      },
      {
        title: "Standard: Keep it growing",
        intro: "For an online store, web app, or a profile you update often.",
        items: ["Everything in Basic", "More frequent backups", "Uptime monitoring with alerts", "More support time each month", "Faster response time", "A short monthly health report"],
      },
      {
        title: "Premium: Priority partner",
        intro: "For stores and apps your business depends on every day.",
        items: ["Everything in Standard", "Our most frequent backups", "The most support time each month", "Priority response", "Regular speed & security checks"],
      },
      {
        title: "Fix or new feature?",
        items: [
          { label: "A fix", detail: "Something we built isn't working as agreed. Covered free during your bug-fix period, and by your maintenance plan after it." },
          { label: "A small change", detail: "Update text, products, photos or settings. Uses your plan's support time." },
          { label: "A new feature", detail: "Something new, like a new page, payment option or module. Quoted before we start." },
        ],
      },
      {
        title: "Plan rules",
        items: [
          "Exact support time, response times and fees are written in your maintenance agreement",
          "Billed monthly, quarterly or yearly in advance, plus applicable taxes",
          "Hosting, domain and other third-party costs are paid separately by you",
          "Unused support time doesn't carry over",
          "Cancel within 15 days of a payment for a refund of that payment. After 15 days, that payment is non-refundable",
          "Cancel any time before your next billing cycle. No lock-in",
        ],
      },
    ],
  },
];

export const maintenanceTiers = [
  { name: "Basic", tag: "Keep it running", for: "Simple web profiles that rarely change", features: ["Regular security updates", "Regular backups", "Support for small edits", "Standard response"] },
  { name: "Standard", tag: "Keep it growing", for: "Online stores, web apps and busy profiles", features: ["Everything in Basic", "More frequent backups & uptime monitoring", "More support time", "Faster response", "Monthly health report"], featured: true },
  { name: "Premium", tag: "Priority partner", for: "Stores and apps your business runs on", features: ["Everything in Standard", "Most frequent backups", "Most support time", "Priority response", "Regular speed & security checks"] },
];

export const getPlan = (slug: string) => plans.find((p) => p.slug === slug);
export const packagePlans = plans.filter((p) => p.category === "Package");

/** Options for the plan request pop-up. */
export const planOptions = [
  ...packagePlans.map((p) => ({ category: "Package", name: p.name })),
  ...maintenanceTiers.map((t) => ({ category: "Maintenance", name: `Maintenance: ${t.name}` })),
];

export const businessTypes = [
  "Clothing / Fashion",
  "Accessories / Jewellery",
  "Motor vehicle accessories / Spare parts",
  "Shop / Retail / Supermarket",
  "Restaurant / Café / Bakery",
  "Clinic / Healthcare",
  "Salon / Spa / Fitness",
  "Education / Coaching",
  "Real estate",
  "Services / Agency",
  "Manufacturing / Trading",
  "Startup / New idea",
  "Other",
];

export const timelines = ["As soon as possible", "In the next few weeks", "In the next few months", "Just exploring"];

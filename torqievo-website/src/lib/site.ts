/**
 * TORQIEVO site content and settings.
 * Edit this file to change text, founders and links across the whole website.
 * Company policy: never show prices, tax/charge percentages or fixed timelines on the website.
 */

const env = (value: string | undefined, fallback = "") => (value && value.trim()) || fallback;

export const site = {
  name: "TORQIEVO",
  tagline: "Where Ideas Evolve into Solutions.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "https://torqievo.online"),
  description:
    "Software company in Palakkad, Kerala, founded by senior software engineers. E-commerce websites, web apps, mobile apps and custom software for India and worldwide.",
  founded: 2027,
  email: "torqievo@gmail.com",
  phone: "+91 94478 17945",
  phoneHref: "tel:+919447817945",
  whatsapp: "919447817945",
  whatsappMessage: "Hi TORQIEVO, I'd like to talk about a project.",
  address: {
    locality: "Palakkad",
    region: "Kerala",
    postalCode: "678612",
    country: "India",
  },
  hours: "Mon to Sat, 9:30 AM to 7:00 PM IST",
  /**
   * Social links. Set them in .env (NEXT_PUBLIC_*) or type them here.
   * Any link left empty is hidden automatically.
   */
  social: {
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    x: env(process.env.NEXT_PUBLIC_X_URL),
    github: env(process.env.NEXT_PUBLIC_GITHUB_URL),
    producthunt: env(process.env.NEXT_PUBLIC_PRODUCTHUNT_URL),
  },
  /** Search engine and launch-site settings. All optional; see SEO-SETUP-GUIDE.md. */
  integrations: {
    googleVerification: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
    bingVerification: env(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION),
    gaId: env(process.env.NEXT_PUBLIC_GA_ID),
    /** Product Hunt: the numeric post ID shows the live upvote badge in the footer and on /about. */
    productHuntPostId: env(process.env.NEXT_PUBLIC_PRODUCTHUNT_POST_ID),
    productHuntUrl: env(process.env.NEXT_PUBLIC_PRODUCTHUNT_URL),
    indexNowKey: env(process.env.INDEXNOW_KEY),
  },
};

export const whatsappLink = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-helps", label: "Why it matters" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export type ServiceIcon = "profile" | "webapp" | "mobile" | "software";

export const services: {
  id: string;
  href: string;
  icon: ServiceIcon;
  title: string;
  short: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "web-profile",
    href: "/services/business-website-design",
    icon: "profile",
    title: "Business Web Profiles",
    short: "Your business, online and open 24/7.",
    body: "A fast, beautiful page that tells customers who you are, what you offer and how to reach you, with one tap to call, chat on WhatsApp, get directions or book.",
    points: ["Services, gallery & reviews", "WhatsApp, call & map buttons", "Enquiry and booking forms", "SEO-ready, loads in a blink"],
  },
  {
    id: "web-app",
    href: "/services/ecommerce-website-development",
    icon: "webapp",
    title: "Web Apps & E-commerce",
    short: "Sell online and run your business from one dashboard.",
    body: "Online stores for clothing, fashion, accessories, motor vehicle accessories and any other business, plus web apps for bookings, orders and operations, built around the way you actually work.",
    points: ["Catalogue, cart & online payments", "Orders, stock & delivery tracking", "Customer accounts & admin dashboard", "Bookings, portals & custom workflows"],
  },
  {
    id: "mobile-app",
    href: "/services/mobile-app-development",
    icon: "mobile",
    title: "Mobile Apps",
    short: "Your service, in your customers' pockets.",
    body: "Android and iOS apps with logins, notifications and a connected admin panel, published on the Play Store and App Store under your brand.",
    points: ["Android & iOS", "Push notifications", "Connected admin panel", "Store publishing handled"],
  },
  {
    id: "custom-software",
    href: "/services/custom-software-development",
    icon: "software",
    title: "Custom Software",
    short: "Software shaped around a real-world problem.",
    body: "When off-the-shelf tools don't fit, we study the problem with you and engineer a solution: internal tools, automations, integrations and more.",
    points: ["Discovery workshop", "Custom modules & integrations", "Role-based access & security", "Staff training"],
  },
];

/** "Why it matters": the before → after story that explains what TORQIEVO does. */
export const transformations = [
  {
    before: "Customers can't find you online",
    after: "A branded web profile that shows up on Google and loads in under a second",
  },
  {
    before: "Bookings and orders over endless calls",
    after: "Customers book, order and pay on their own, 24/7",
  },
  {
    before: "Records scattered across notebooks and chats",
    after: "One dashboard with every customer, order and payment in one place",
  },
  {
    before: "Repeating the same tasks every day",
    after: "Automations that free up hours for the work that matters",
  },
];

export const stats = [
  { value: "24/7", label: "Your business stays open online" },
  { value: "Any", label: "Phone, tablet or computer: mobile-first" },
  { value: "Free", label: "Consultation and written quotation" },
  { value: "Always", label: "With you after launch through maintenance" },
];

export const steps = [
  { step: "01", title: "Discover", body: "We understand your business and the exact problem worth solving." },
  { step: "02", title: "Propose", body: "You receive a clear proposal, quotation and scope. No surprises." },
  { step: "03", title: "Design", body: "We design every screen for your review and approval before building." },
  { step: "04", title: "Build", body: "We develop it and share progress regularly with a private demo link." },
  { step: "05", title: "Launch", body: "We test it together, then go live on your domain." },
  { step: "06", title: "Support", body: "We train your team and keep everything running through our maintenance plans." },
];

export type Founder = {
  slug: string;
  name: string;
  /** Name written normally, used for Google and AI (for example "Sreeja M"). */
  displayName: string;
  role: string;
  short: string;
  photo: string;
  initials: string;
  bio: string;
  /** Longer profile shown on /founders/<slug>. */
  story: string[];
  leads: string[];
  quote: string;
  /** Personal profile links. Set them in .env (see .env.example). Empty links are hidden. */
  links: { linkedin: string; github: string; instagram: string; x: string; website: string };
};

export const founders: Founder[] = [
  {
    slug: "sreeja-m",
    name: "SREEJA M",
    displayName: "Sreeja M",
    role: "Chief Executive Officer",
    short: "CEO",
    /** Portrait photo, 4:5 (960×1200). Replace public/team/sreeja-m.jpg and keep the same file name. */
    photo: "/team/sreeja-m.jpg",
    initials: "SM",
    bio: "Sreeja is a senior software engineer and the co-founder and CEO of TORQIEVO. She leads the company's vision and every client relationship, making sure each project starts with the right question: what problem are we really solving, and for whom?",
    story: [
      "Sreeja M is the co-founder and Chief Executive Officer of TORQIEVO, a software company based in Palakkad, Kerala. Before TORQIEVO, she spent years as a senior software engineer in IT companies, building and scaling software for businesses across many sectors.",
      "Along the way she also mentored and taught engineers who were just starting out, and learned that the best software comes from truly understanding the people who will use it. She saw how often businesses were handed tools that looked impressive but did not solve their everyday problems.",
      "At TORQIEVO, Sreeja leads the company's direction, its partnerships and every client relationship. She sits with business owners to understand how they actually work, so that what TORQIEVO builds fits their business rather than the other way around.",
    ],
    leads: ["Company vision and strategy", "Client relationships and discovery", "Partnerships and growth", "Team culture and mentoring"],
    quote: "We started TORQIEVO to build what real businesses need, with the care we always wanted to give.",
    links: {
      linkedin: env(process.env.NEXT_PUBLIC_SREEJA_LINKEDIN_URL),
      github: env(process.env.NEXT_PUBLIC_SREEJA_GITHUB_URL),
      instagram: env(process.env.NEXT_PUBLIC_SREEJA_INSTAGRAM_URL),
      x: env(process.env.NEXT_PUBLIC_SREEJA_X_URL),
      website: env(process.env.NEXT_PUBLIC_SREEJA_WEBSITE_URL),
    },
  },
  {
    slug: "arjun-ps",
    name: "ARJUN PS",
    displayName: "Arjun PS",
    role: "Chief Operating Officer",
    short: "COO",
    /** Portrait photo, 4:5 (960×1200). Replace public/team/arjun-ps.jpg and keep the same file name. */
    photo: "/team/arjun-ps.jpg",
    initials: "AP",
    bio: "Arjun is a senior software engineer and the co-founder and COO of TORQIEVO. He runs how TORQIEVO builds and delivers, from design and engineering to launch and support, so every product works fast and keeps working.",
    story: [
      "Arjun PS is the co-founder and Chief Operating Officer of TORQIEVO, a software company based in Palakkad, Kerala. Before TORQIEVO, he spent years as a senior software engineer in IT companies, building large business software and helping companies scale.",
      "He also spent much of that time guiding and mentoring newcomers to the industry. He learned how good engineering, clear communication and honest timelines make the difference between software that is used every day and software that is quietly abandoned.",
      "At TORQIEVO, Arjun runs how the company works: design, engineering, quality, launch and support. His focus is simple. Every website, app and system TORQIEVO ships should be fast, secure, easy to use and still running well years later.",
    ],
    leads: ["Engineering and delivery", "Quality, security and performance", "Launch and after-launch support", "Mentoring the team"],
    quote: "Software should make a business owner's day lighter, not heavier. That's the standard we build to.",
    links: {
      linkedin: env(process.env.NEXT_PUBLIC_ARJUN_LINKEDIN_URL),
      github: env(process.env.NEXT_PUBLIC_ARJUN_GITHUB_URL),
      instagram: env(process.env.NEXT_PUBLIC_ARJUN_INSTAGRAM_URL),
      x: env(process.env.NEXT_PUBLIC_ARJUN_X_URL),
      website: env(process.env.NEXT_PUBLIC_ARJUN_WEBSITE_URL),
    },
  },
];

export const getFounder = (slug: string) => founders.find((f) => f.slug === slug);

export const values = [
  { title: "Problem first", body: "We start with the problem, not the technology. Every feature has to earn its place." },
  { title: "Built with torque", body: "Real effort, real engineering. We build things that are fast, secure and made to last." },
  { title: "Always evolving", body: "Your business grows, and so does what we build for you. Start small, scale anytime." },
  { title: "Honest & clear", body: "Written quotations, regular updates and no hidden charges. You always know where things stand." },
];

export const faqs = [
  {
    q: "Why don't you show prices on the website?",
    a: "Every business needs something different, so a fixed price list would be misleading. We understand your needs first, then send a free, itemised written quotation with no obligation.",
  },
  {
    q: "Do you build e-commerce websites?",
    a: "Yes. We build online stores for clothing and fashion, accessories and jewellery, motor vehicle accessories, retail and any other business, with catalogue, cart, payments, order tracking and stock management.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on your requirements, the features you choose and how quickly content and approvals come in. We share an estimated schedule in your proposal after the discovery call.",
  },
  {
    q: "What isn't included in the quotation?",
    a: "Third-party costs such as hosting, domain, payment gateway fees, app store developer accounts, analytics and other paid services. These are paid directly by you to the provider, and we help you set them up.",
  },
  {
    q: "How do payments and taxes work?",
    a: "Projects are paid in milestones: an advance to start, then payments at agreed stages. The schedule and applicable taxes are written in your quotation, agreement and invoice. We accept UPI, bank transfer and cheque.",
  },
  {
    q: "Can I get a refund if I cancel?",
    a: "Project payments are non-refundable once work has started, but we hand over the work completed up to the cancellation date. Maintenance payments can be refunded if you cancel within 15 days. See our Refund & Cancellation Policy.",
  },
  {
    q: "Who looks after my website or app after launch?",
    a: "We do. Bugs are fixed free during the bug-fix period in your agreement, and our maintenance plans keep everything updated, secure and backed up after that. If you'd like the full codebase, we hand it over on request under a written handover agreement.",
  },
  {
    q: "Will my sales increase?",
    a: "We build tools that make it easier for customers to find you, buy from you and come back. Results depend on many things outside our control, so we don't guarantee any specific revenue or growth.",
  },
  {
    q: "I only have an idea. Can you still help?",
    a: "That's exactly where we like to start. Tell us the problem, and we'll help you shape it into a clear solution with a free consultation.",
  },
];

export const serviceOptions = [
  "Business Web Profile",
  "Web Apps & E-commerce",
  "Mobile App",
  "Custom Software",
  "Maintenance & Support",
  "Not sure yet",
];

export const callbackTimes = ["Morning (9:30 to 12:00)", "Afternoon (12:00 to 4:00)", "Evening (4:00 to 7:00)", "Any time"];

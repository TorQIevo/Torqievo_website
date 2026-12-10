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
    "TORQIEVO builds e-commerce websites, web applications, mobile apps, business web profiles and custom software that solve real problems for real businesses. Based in Palakkad, Kerala.",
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
  },
};

export const whatsappLink = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-helps", label: "Why it matters" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Packages" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export type ServiceIcon = "profile" | "webapp" | "mobile" | "software";

export const services: {
  id: string;
  icon: ServiceIcon;
  title: string;
  short: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "web-profile",
    icon: "profile",
    title: "Business Web Profiles",
    short: "Your business, online and open 24/7.",
    body: "A fast, beautiful page that tells customers who you are, what you offer and how to reach you, with one tap to call, chat on WhatsApp, get directions or book.",
    points: ["Services, gallery & reviews", "WhatsApp, call & map buttons", "Enquiry and booking forms", "SEO-ready, loads in a blink"],
  },
  {
    id: "web-app",
    icon: "webapp",
    title: "Web Apps & E-commerce",
    short: "Sell online and run your business from one dashboard.",
    body: "Online stores for clothing, fashion, accessories, motor vehicle accessories and any other business, plus web apps for bookings, orders and operations, built around the way you actually work.",
    points: ["Catalogue, cart & online payments", "Orders, stock & delivery tracking", "Customer accounts & admin dashboard", "Bookings, portals & custom workflows"],
  },
  {
    id: "mobile-app",
    icon: "mobile",
    title: "Mobile Apps",
    short: "Your service, in your customers' pockets.",
    body: "Android and iOS apps with logins, notifications and a connected admin panel, published on the Play Store and App Store under your brand.",
    points: ["Android & iOS", "Push notifications", "Connected admin panel", "Store publishing handled"],
  },
  {
    id: "custom-software",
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

export const founders = [
  {
    name: "SREEJA M",
    role: "Chief Executive Officer",
    short: "CEO",
    /** Replace public/team/sreeja-m.jpg with the real photo (square, at least 800×800). Keep the same file name. */
    photo: "/team/sreeja-m.jpg",
    initials: "SM",
    bio: "Sreeja leads TORQIEVO's vision and every client relationship. She makes sure each project starts with the right question: what problem are we really solving, and for whom?",
  },
  {
    name: "ARJUN PS",
    role: "Chief Operating Officer",
    short: "COO",
    /** Replace public/team/arjun-ps.jpg with the real photo (square, at least 800×800). Keep the same file name. */
    photo: "/team/arjun-ps.jpg",
    initials: "AP",
    bio: "Arjun runs how TORQIEVO builds and delivers, from design and engineering to launch and support, so every product ships on time, works fast and keeps working.",
  },
];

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

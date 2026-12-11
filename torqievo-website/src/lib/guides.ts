/**
 * Guides (articles) for /guides. Helpful, honest articles that answer what business owners search for.
 * Policy: no prices, percentages or fixed timelines.
 */

export type Guide = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  published: string;
  updated: string;
  readMins: number;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; points?: string[] }[];
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "website-or-online-store-for-my-shop",
    title: "Does my shop need a website or an online store?",
    description:
      "A simple guide for shop owners in Kerala and across India: when a business website is enough, when you need an e-commerce store, and how to decide.",
    keywords: ["do I need a website for my shop", "website vs online store", "e-commerce for small business India", "should my shop sell online"],
    published: "2026-12-11",
    updated: "2026-12-11",
    readMins: 5,
    intro:
      "If you run a shop, you've probably been told you need to 'go online'. But online can mean very different things. Here's a plain-language way to decide what your business really needs.",
    sections: [
      {
        heading: "Start with how your customers buy today",
        paragraphs: [
          "Think about your last fifty customers. How did they find you, and how did they buy? If most of them walk in after finding you on Google Maps or hearing about you from a friend, a strong business website is the right first step. If many of them already message you on WhatsApp or Instagram to order, you are already selling online, just without the tools.",
        ],
      },
      {
        heading: "When a business website is enough",
        points: [
          "Customers mainly visit your shop in person",
          "You want to appear on Google and Google Maps",
          "You want people to call, WhatsApp or get directions in one tap",
          "Your products or prices change often and are easier to discuss in person",
        ],
      },
      {
        heading: "When you need an online store",
        points: [
          "You already take orders over WhatsApp, Instagram or phone",
          "Customers outside your town want to buy from you",
          "You spend hours answering 'price?' and 'available?'",
          "You want customers to pay online, any time of day",
        ],
      },
      {
        heading: "You can start small and grow",
        paragraphs: [
          "It doesn't have to be one or the other forever. Many businesses start with a website, then add an online store, then a mobile app for regular customers. What matters is building on a foundation that can grow, so you don't pay to start again from scratch.",
          "If you're unsure, talk to us. We'll look at how your business works and recommend the simplest step that makes a real difference, with a free written quotation.",
        ],
      },
    ],
    related: ["/services/business-website-design", "/services/ecommerce-website-development", "/industries/clothing-fashion"],
  },
  {
    slug: "how-to-choose-a-software-development-team",
    title: "How to choose the right software development team",
    description:
      "Looking for the best software development team or an affordable website company? Eight practical questions to ask before you hire, from TORQIEVO's founders.",
    keywords: ["best software development team", "how to choose a software company", "affordable website creating team", "hire app developers India", "questions to ask a web developer"],
    published: "2026-12-11",
    updated: "2026-12-11",
    readMins: 6,
    intro:
      "We've spent years as senior software engineers, and we've seen projects succeed and fail for the same few reasons. Whether you hire us or someone else, these questions will help you choose well.",
    sections: [
      {
        heading: "1. Do they ask about your business before talking about technology?",
        paragraphs: ["A good team wants to understand your customers, your daily work and the problem you're trying to solve. If the first conversation is all about tools and features, be careful."],
      },
      {
        heading: "2. Will you get a written, itemised quotation?",
        paragraphs: ["A clear quotation shows exactly what is included, what isn't, and how payments work. Vague quotes lead to surprise bills later."],
      },
      {
        heading: "3. Who will actually build it?",
        paragraphs: ["Ask who designs, who writes the code and who you'll talk to. Experienced engineers make different decisions from beginners, and those decisions show up years later."],
      },
      {
        heading: "4. Will you see the design before it's built?",
        paragraphs: ["Approving screens first saves time and money. Changing a design is easy; changing finished software is not."],
      },
      {
        heading: "5. Can you watch progress?",
        paragraphs: ["Regular demos or a private demo link mean there are no surprises at the end."],
      },
      {
        heading: "6. Is it built for phones first?",
        paragraphs: ["Most of your customers will use a phone. Ask to see the team's work on a mobile, not just on a big screen."],
      },
      {
        heading: "7. What happens after launch?",
        paragraphs: ["Bugs, updates, security and small changes never stop. Make sure there is a clear plan for support, and that you know how to get your code if you ever need it."],
      },
      {
        heading: "8. Are they honest about what they can't promise?",
        paragraphs: ["No one can honestly guarantee a #1 Google ranking or a specific increase in sales. A team that promises those things is telling you what you want to hear."],
      },
      {
        heading: "Affordable doesn't have to mean cheap",
        paragraphs: [
          "The most affordable software is the one you only pay for once. Paying a little more attention to quality, design and support usually costs far less than rebuilding a system that didn't work.",
          "This is how we run TORQIEVO. If it sounds like what you're looking for, we'd love to hear about your project.",
        ],
      },
    ],
    related: ["/about", "/services/custom-software-development", "/locations/india"],
  },
  {
    slug: "software-for-small-businesses-in-kerala",
    title: "How software helps small businesses in Kerala grow",
    description:
      "Practical ways websites, online stores, booking systems and simple automation help small businesses in Palakkad and across Kerala save time and serve customers better.",
    keywords: ["software for small business Kerala", "digital tools for shops Kerala", "small business website Palakkad", "business automation Kerala"],
    published: "2026-12-11",
    updated: "2026-12-11",
    readMins: 5,
    intro:
      "Kerala has some of India's most hard-working small businesses. Here are the simple, practical ways the right software can help, without making things more complicated.",
    sections: [
      {
        heading: "Be easy to find",
        paragraphs: ["A fast website and a complete Google Business Profile help nearby customers find your timings, location and phone number the moment they search."],
      },
      {
        heading: "Stop losing orders and bookings",
        paragraphs: ["Online ordering and booking systems collect every request in one place, so nothing gets lost in chats or missed calls."],
      },
      {
        heading: "Know your numbers",
        paragraphs: ["A simple dashboard shows today's sales, payments and stock on your phone, wherever you are."],
      },
      {
        heading: "Let routine work run itself",
        paragraphs: ["Reminders, invoices, follow-ups and reports can be automated, giving you back time for customers and family."],
      },
      {
        heading: "Sell beyond your town",
        paragraphs: ["An online store lets customers across Kerala, India and even overseas buy from you. Many Kerala products, from clothing to spices to handicrafts, have buyers far beyond the state."],
      },
      {
        heading: "Start with one problem",
        paragraphs: ["The best first step is to fix the problem that costs you the most time today. Tell us what it is, and we'll help you choose the simplest solution."],
      },
    ],
    related: ["/locations/palakkad", "/locations/kerala", "/services/web-application-development"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

import type { Dictionary } from "./es";

/** English dictionary. Must mirror the shape of `es` (enforced by the `Dictionary` type). */
export const en: Dictionary = {
  nav: {
    home: "Home",
    services: "Services",
    projects: "Work",
    about: "About",
    contact: "Contact",
    cta: "Get a quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skip: "Skip to content",
    mobileTagline: "Agile software. Real results.",
  },

  common: {
    whatsappTooltip: "Let's talk on WhatsApp",
    whatsappAria: "Message us on WhatsApp",
    available: "Available for new projects",
    viewCase: "View case",
    delivery: "Delivery",
  },

  hero: {
    badge: "Available for new projects",
    titleLine1: "Agile software.",
    titleLine2: "Real results.",
    subtitle:
      "We design and build high-impact websites, custom systems and AI automations that grow your business. Fast, clean and no fluff.",
    primaryCta: "Start a project",
    secondaryCta: "View our work",
    highlights: ["Reply in < 24 h", "You own 100% of the code", "Bilingual team ES / EN"],
  },

  mockup: {
    overview: "Overview",
    revenue: "Revenue",
    orders: "Orders",
    conversion: "Conversion",
    aiChats: "AI chats",
    live: "Live",
    salesTrend: "Sales · last 30 days",
    activity: "Activity",
    today: "Today",
    nav: ["Overview", "Orders", "Customers", "Inventory", "AI Agent", "Settings"],
    events: ["New order #2041", "QR payment confirmed", "AI agent closed a sale", "Deploy v2.4 to production"],
    aiQuestion: "Do you have size M in stock?",
    aiAnswer: "Yes! 12 units left. Want me to send you the QR payment link?",
    deployTitle: "Deploy succeeded",
    deployBody: "Production · 38 s ago",
    perfLabel: "Performance",
    cart: "Cart",
    addToCart: "Add",
    payQr: "Pay with QR",
    paid: "Payment received",
    scanToPay: "Scan to pay",
    newCollection: "New collection",
    typing: "typing…",
    stockSynced: "Inventory synced",
    ordersToday: "Today's orders",
    inKitchen: "In kitchen",
    onTheWay: "On the way",
    delivered: "Delivered",
    route: "Optimized route",
    branches: "Branches",
    margin: "Margin",
    topProducts: "Top products",
    forecast: "Forecast",
    agentName: "AI Agent",
    online: "online",
  },

  stack: {
    label: "Our stack",
  },

  servicesSection: {
    eyebrow: "Services",
    title: "Everything your business needs to grow online.",
    subtitle:
      "From your first landing page to fully automating your operations. One team, end to end.",
    cta: "Explore services & packages",
  },

  featured: {
    eyebrow: "Featured work",
    title: "Real solutions. Measurable impact.",
    subtitle: "A sample of what we've built for businesses that wanted to move faster.",
    cta: "View all projects",
  },

  process: {
    eyebrow: "How we work",
    title: "A clear process, from idea to launch.",
    subtitle:
      "No black boxes: you know what we're working on every week and see real progress from day one.",
    cta: "Let's start with discovery",
    steps: [
      {
        title: "Discovery",
        duration: "Week 1",
        description:
          "We learn your business, your users and your goals. We define scope, priorities and success metrics.",
        deliverables: ["Technical brief", "Scope & timeline", "Fixed proposal"],
      },
      {
        title: "Design & Architecture",
        duration: "Weeks 1–2",
        description:
          "Interactive prototypes and an architecture built to scale. You validate every screen before we write a line of code.",
        deliverables: ["Wireframes", "Figma UI", "Architecture diagram"],
      },
      {
        title: "Agile Development",
        duration: "Weekly sprints",
        description:
          "We build in short cycles with weekly demos. You watch the product grow and give feedback in real time.",
        deliverables: ["Weekly demos", "Staging environment", "Continuous QA"],
      },
      {
        title: "Launch & Scale",
        duration: "Ongoing",
        description:
          "We ship to production, measure and optimize. And we stay by your side after launch.",
        deliverables: ["Cloud deployment", "Analytics", "Support & improvements"],
      },
    ],
  },

  metrics: {
    eyebrow: "Why Manta",
    title: "Engineering you can see in the numbers.",
    items: [
      { label: "Load time", description: "Sites optimized for Core Web Vitals and SEO." },
      { label: "Custom code", description: "No generic templates. You own all the code." },
      { label: "Always-on automation", description: "AI agents that sell and reply while you sleep." },
      { label: "Bilingual support", description: "Clients across Latin America and the world." },
    ],
  },

  finalCta: {
    eyebrow: "Ready to start?",
    title: "Your next big idea deserves software to match.",
    subtitle:
      "Tell us what you want to build. We'll get back to you within 24 hours with a clear, no-strings proposal.",
    primary: "Book a call",
    secondary: "Message us on WhatsApp",
  },

  footer: {
    ctaEyebrow: "Let's talk",
    ctaTitle: "Shall we build something together?",
    ctaButton: "Start a project",
    description: "A software development, e-commerce and AI automation studio.",
    navigation: "Navigation",
    contact: "Contact",
    social: "Social",
    locationNote: "Working with clients worldwide",
    rights: "All rights reserved.",
    madeIn: "Designed and engineered with precision in Bolivia.",
    backToTop: "Back to top",
  },

  servicesPage: {
    eyebrow: "Services & Packages",
    title: "An investment that pays for itself.",
    titleAccent: "Delivered in weeks, not months.",
    subtitle:
      "Clear packages, defined scope and measurable ROI from launch day. Pick a starting point and we'll tailor it to your business.",
    perks: ["Delivery from 1 week", "50% / 50% payment", "You own 100% of the code", "Post-launch support"],
    plansEyebrow: "Packages",
    plansTitle: "Choose how you want to start.",
    plansSubtitle: "Every package includes custom design, clean code and direct access to the team.",
    popular: "Most popular",
    quote: "Get a quote for this plan",
    referential: "Reference range",
    pricingNote: "Reference ranges in USD. Final pricing depends on each project's scope.",
    included: "Included",
    notIncluded: "Not included",
    deliveryLabel: "Estimated delivery",
    comparisonEyebrow: "Comparison",
    comparisonTitle: "What each package includes.",
    feature: "Deliverable",
    showMore: "See full comparison",
    showLess: "Show less",
    addonsEyebrow: "Add-ons",
    addonsTitle: "Power up any package.",
    addonsSubtitle: "Extra services you can add at any time.",
    faqEyebrow: "FAQ",
    faqTitle: "Clear answers, no fine print.",
    faqCta: "Have another question?",
    faqCtaLink: "Write to us",
  },

  projectsPage: {
    eyebrow: "Portfolio",
    title: "Projects that move the needle.",
    subtitle:
      "Digital products built to solve real problems: sell more, operate better and automate the repetitive.",
    filterLabel: "Filter projects by category",
    filters: {
      all: "All",
      web: "Web & Apps",
      ecommerce: "E-commerce",
      systems: "Systems",
      ai: "AI & Automation",
    },
    empty: "More projects in this category are coming soon.",
  },

  caseStudy: {
    back: "All projects",
    client: "Client",
    industry: "Industry",
    year: "Year",
    role: "Our role",
    challenge: "The challenge",
    solution: "The solution",
    architecture: "Architecture & stack",
    architectureSubtitle: "How it's built under the hood.",
    results: "Results & impact",
    liveDemo: "View live demo",
    requestDemo: "Request a demo",
    similar: "I want something similar",
    next: "Next project",
    demoMessage: "Hi Manta Software 👋 I'd like to see a demo of {project}.",
  },

  aboutPage: {
    eyebrow: "About",
    title: "Engineering that moves like a manta.",
    subtitle:
      "We're a software studio based in Cochabamba, Bolivia, building digital products for clients all over the world.",
    manifestoEyebrow: "Manifesto",
    manifesto:
      "We believe great software doesn't need hype. It needs to understand the business, be written cleanly and ship fast. That's why we work without bureaucracy, talk straight and measure everything in results. Every line we write has one purpose: to make your business work better tomorrow than it does today.",
    nameEyebrow: "Why “Manta”",
    nameTitle: "Agility, flow and precision beneath the surface.",
    nameBody:
      "The manta ray is one of the most elegant animals in the ocean: huge, yet agile; powerful, yet calm. It glides with near-perfect efficiency. That's how we see software: experiences that flow on the surface, with solid, precise engineering underneath.",
    traits: [
      { title: "Agility", description: "Short cycles, fast decisions and constant delivery." },
      { title: "Flow", description: "Smooth experiences that feel natural on any device." },
      { title: "Precision", description: "Careful architecture and details solved where nobody looks." },
    ],
    principlesEyebrow: "Engineering principles",
    principlesTitle: "What we don't compromise on.",
    principles: [
      {
        title: "Clean code",
        description:
          "Strict TypeScript, code reviews and tests where it matters. Code any team can understand and maintain.",
      },
      {
        title: "Obsessed with performance",
        description:
          "Every millisecond counts. We measure Core Web Vitals, optimize queries and watch the weight of every asset.",
      },
      {
        title: "Direct communication",
        description:
          "You talk to the engineers building your product. No middlemen, no broken telephone.",
      },
      {
        title: "Real scalability",
        description: "Architectures that grow with you: from your first 100 users to your first 100,000.",
      },
    ],
    teamEyebrow: "The team",
    teamTitle: "The people behind the code.",
    teamSubtitle: "A technical team, led by its founder, that's hands-on in every project from start to finish.",
    compareEyebrow: "Why choose us",
    compareTitle: "A different way to build software.",
    compareHeaders: {
      aspect: "Aspect",
      traditional: "Traditional agency",
      manta: "Manta Software",
    },
    compareRows: [
      { aspect: "Delivery time", traditional: "3 to 6 months", manta: "Weeks, with weekly demos" },
      { aspect: "Communication", traditional: "Managers and middlemen", manta: "Direct with the engineers" },
      { aspect: "Technology", traditional: "Templates and legacy stacks", manta: "Modern stack, custom code" },
      { aspect: "Code ownership", traditional: "Licenses and lock-in", manta: "100% yours, documented" },
      { aspect: "Performance", traditional: "“It works” is good enough", manta: "Measured down to the millisecond" },
      { aspect: "After launch", traditional: "Slow, expensive support", manta: "Ongoing support included" },
    ],
  },

  contactPage: {
    eyebrow: "Contact",
    title: "Tell us your idea.",
    titleAccent: "We'll build it.",
    subtitle:
      "Reach out on whichever channel you prefer. We reply within 24 business hours with clear next steps, no strings attached.",
    whatsappTitle: "Direct WhatsApp",
    whatsappBody: "The fastest way to reach us.",
    whatsappCta: "Open chat",
    emailTitle: "Email",
    copyEmail: "Copy email",
    copied: "Copied!",
    socialTitle: "Follow us",
    hoursTitle: "Office hours",
    hours: "Monday to Friday · 09:00 – 19:00",
    timezone: "Bolivia time (GMT-4)",
    localTime: "Local time in Cochabamba",
    open: "Open now",
    closed: "Outside office hours · we'll reply next business day",
    form: {
      title: "Request a quote",
      subtitle: "Fill out the form and get a tailored proposal.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company / Project",
      companyPlaceholder: "Your company or project name",
      optional: "optional",
      service: "Service of interest",
      services: {
        starter: { title: "Starter", description: "Landing & presence" },
        growth: { title: "Growth", description: "Store or system" },
        scale: { title: "Scale", description: "AI & automation" },
        custom: { title: "Other", description: "Not sure yet" },
      },
      budget: "Estimated budget (USD)",
      budgets: {
        lt1k: "< $1k",
        b1to3: "$1k – $3k",
        b3to8: "$3k – $8k",
        gt8: "$8k +",
        unsure: "Not sure yet",
      },
      message: "Tell us about your project",
      messagePlaceholder:
        "What do you want to build? What problem are you solving? Do you have a target date?",
      submit: "Send request",
      sending: "Sending…",
      privacy: "We only use your data to reply to your request.",
      errors: {
        nameMin: "Enter at least 2 characters.",
        nameMax: "That name is too long.",
        emailInvalid: "Enter a valid email.",
        companyMax: "100 characters max.",
        serviceRequired: "Select a service.",
        budgetRequired: "Select a budget range.",
        messageMin: "Tell us a bit more (20 characters minimum).",
        messageMax: "2000 characters max.",
      },
      successTitle: "Request sent!",
      successBody: "Thanks, {name}. We'll review your project and get back to you within 24 business hours.",
      successWhatsapp: "Also send via WhatsApp",
      successReset: "Send another request",
      errorTitle: "We couldn't send your request",
      errorBody: "Please try again or message us directly on WhatsApp.",
      whatsappFallback: "Send via WhatsApp",
      summary: {
        intro: "Hi Manta Software 👋 I just sent a request from your website:",
        name: "Name",
        email: "Email",
        company: "Company",
        service: "Service",
        budget: "Budget",
        message: "Project",
      },
      similarPrefill: "I'm interested in a project similar to {project}. ",
    },
  },

  notFound: {
    title: "This page swam off into deep water.",
    body: "We couldn't find what you were looking for, but we can help you build something new.",
    home: "Back to home",
    contact: "Talk to us",
  },
};

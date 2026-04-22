import { absoluteUrl } from "@/lib/utils";

export const site = {
  name: "Lumetech Technologies",
  shortName: "Lumetech",
  description:
    "Lumetech is a web development company and SaaS development agency building scalable web apps, mobile apps, and conversion-focused digital products.",
  email: "hello@lumetech.info",
  phone: "+91 73175 11831",
  location: "New Delhi, India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumetech.info"
};

export const navItems = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#case-studies" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const services = [
  {
    slug: "web-development-company",
    title: "Web Development",
    eyebrow: "High-converting websites",
    description:
      "A premium web development company for fast marketing sites, dashboards, portals, and business platforms that turn traffic into pipeline.",
    keywords: ["web development company", "Next.js development", "custom web applications"],
    outcomes: ["90+ Lighthouse targets", "Conversion-ready UX", "CMS and API integrations"],
    content:
      "Lumetech builds websites and web applications engineered for growth. We combine discovery, product strategy, UX, Next.js, API integrations, and analytics so every page has a job: capture demand, educate buyers, and move qualified prospects closer to a conversation."
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    eyebrow: "iOS and Android product teams",
    description:
      "Mobile app development for startups and teams that need polished apps, reliable APIs, and clear release velocity.",
    keywords: ["mobile app development", "Flutter app development", "React Native apps"],
    outcomes: ["Native-feeling UX", "Offline-ready flows", "Store launch support"],
    content:
      "Our mobile app development team designs and ships apps for marketplaces, logistics, fintech, healthcare, and internal operations. We focus on measurable retention, simple onboarding, stable releases, and backend systems that keep your app fast as usage grows."
  },
  {
    slug: "saas-development-agency",
    title: "SaaS Development",
    eyebrow: "From MVP to scale",
    description:
      "A SaaS development agency for founders and operators who need secure multi-tenant products, billing flows, dashboards, and automation.",
    keywords: ["SaaS development agency", "MVP development", "multi-tenant SaaS"],
    outcomes: ["MVP in focused sprints", "Role-based dashboards", "Cloud-ready architecture"],
    content:
      "Lumetech helps SaaS companies validate, launch, and scale. We build product architecture, authentication, billing-ready data models, usage dashboards, integrations, and admin tools so your team can sell the product instead of wrestling with unfinished infrastructure."
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    eyebrow: "Interfaces buyers trust",
    description:
      "UI/UX design for SaaS platforms, mobile apps, and websites that need sharp positioning, frictionless flows, and premium polish.",
    keywords: ["UI/UX design", "product design", "conversion design"],
    outcomes: ["Journey mapping", "Design systems", "Clickable prototypes"],
    content:
      "We design interfaces that make complex products feel obvious. From information architecture to design systems and interactive prototypes, every screen is shaped around the decisions your users need to make."
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    eyebrow: "Growth-focused marketing",
    description: "Social Media Marketing, SEO (Search Engine Optimization), GMB, and Ads.",
    keywords: ["digital marketing", "SEO", "SMM"],
    outcomes: ["Increased traffic", "Better ROI", "Brand awareness"],
    content: "We provide end-to-end digital marketing solutions tailored to accelerate your online growth through data-driven campaigns."
  },
  {
    slug: "ai-ml-solutions",
    title: "AI/ML Solutions",
    eyebrow: "Intelligent automation",
    description: "Machine Learning Model Development, NLP, Predictive Analytics & Forecasting, Computer Vision.",
    keywords: ["AI development", "Machine Learning", "NLP"],
    outcomes: ["Predictive models", "Automated insights", "Vision systems"],
    content: "Harness the power of Artificial Intelligence and Machine Learning to optimize operations and uncover hidden patterns in your data."
  },
  {
    slug: "backend-services",
    title: "Backend Services",
    eyebrow: "Robust architectures",
    description: "API Development, Database Design, Server Configuration, Cloud Integration.",
    keywords: ["Backend development", "API", "Database architecture"],
    outcomes: ["Scalable APIs", "Secure databases", "Cloud deployment"],
    content: "We architect and build powerful backend systems that are scalable, secure, and ready to handle massive traffic."
  },
  {
    slug: "full-stack-solutions",
    title: "Full-Stack Solutions",
    eyebrow: "End-to-end engineering",
    description: "Integrated Approach, Single Point Contact, Transparent Communication, Timely Delivery.",
    keywords: ["Full-stack", "End-to-end", "Product engineering"],
    outcomes: ["Complete products", "Seamless integration", "Agile delivery"],
    content: "A unified approach to product development, bringing front-end and back-end together for cohesive, high-performance applications."
  },
  {
    slug: "cms-development",
    title: "CMS Development",
    eyebrow: "Content-driven sites",
    description: "WordPress, Shopify, WIX, Squarespace development and customization.",
    keywords: ["CMS", "WordPress", "Shopify"],
    outcomes: ["Custom themes", "E-commerce setups", "Easy management"],
    content: "We build and customize CMS platforms that empower your team to manage content effortlessly while maintaining a premium user experience."
  }
];

export const featuredCollaborations = [
  { title: "NagadPay", category: "Fintech", description: "Secure digital payments", icon: "Wallet" },
  { title: "Code UTH", category: "Healthcare", description: "Advanced healthcare solutions", icon: "HeartPulse" },
  { title: "Top Ten Bazar", category: "E-commerce", description: "Transforming online shopping experiences", icon: "ShoppingCart" },
  { title: "Suvidha PAN", category: "Finance", description: "Revolutionizing financial management", icon: "Landmark" },
  { title: "Notary Mate", category: "Health & Fitness", description: "Personalized health solutions", icon: "Activity" },
  { title: "Partners", category: "Business Services", description: "Streamlining business operations", icon: "Briefcase" },
  { title: "Saathipe", category: "Social Network", description: "Connecting people meaningfully", icon: "Users" },
  { title: "Marudhar", category: "Agriculture", description: "Modernizing agricultural practices", icon: "Tractor" },
  { title: "Indus", category: "Manufacturing", description: "Industrial innovation leaders", icon: "Factory" }
];


export const caseStudies = [
  {
    title: "Logistics SaaS Command Center",
    category: "SaaS development",
    result: "42% faster dispatch cycles",
    description:
      "A multi-role transport platform with shipment tracking, ePOD, driver expense flows, and customer dashboards."
  },
  {
    title: "Healthcare Appointment Platform",
    category: "Web application",
    result: "3.1x more booked consultations",
    description:
      "A mobile-first patient acquisition system with specialty pages, lead routing, and a secure admin workflow."
  },
  {
    title: "Fintech Mobile MVP",
    category: "Mobile app development",
    result: "Launched in 10 weeks",
    description:
      "A conversion-focused mobile onboarding journey, API layer, and analytics instrumentation for investor demos."
  }
];

export const testimonials = [
  {
    quote:
      "Lumetech turned our rough operations workflow into a clean SaaS command center. The first demo finally felt investor-ready, and our internal team could use it without training.",
    name: "Arjun Mehta",
    title: "Founder",
    company: "FleetOps",
    rating: 5,
    result: "42% faster dispatch cycles"
  },
  {
    quote:
      "They understood both conversion and engineering. The new website loaded faster, explained our offer clearly, and started producing better-qualified consultation requests within the first campaign.",
    name: "Priya Raman",
    title: "Marketing Lead",
    company: "MedNova",
    rating: 5,
    result: "3.1x more booked consultations"
  },
  {
    quote:
      "The mobile MVP shipped with the polish we needed for customer pilots. Weekly demos were clear, tradeoffs were explained, and the product felt stable from day one.",
    name: "Karan Sethi",
    title: "COO",
    company: "ScaleDesk",
    rating: 5,
    result: "Launched in 10 weeks"
  },
  {
    quote:
      "Lumetech rebuilt our onboarding flow and admin tools together, which removed a lot of manual work. It felt like working with a product team, not just a dev vendor.",
    name: "Nisha Rao",
    title: "Head of Operations",
    company: "CareBridge",
    rating: 5,
    result: "28% lower support load"
  },
  {
    quote:
      "The design system made our product feel premium without slowing delivery. Every sprint produced something we could test with real users.",
    name: "Dev Malhotra",
    title: "Product Manager",
    company: "FinPilot",
    rating: 5,
    result: "2x faster feature rollout"
  }
];

export const processSteps = [
  {
    step: "01",
    title: "Strategy Sprint",
    description:
      "We define the offer, target buyer, conversion paths, technical risks, and launch roadmap before design begins."
  },
  {
    step: "02",
    title: "Design System",
    description:
      "We create responsive UI, component states, content hierarchy, and prototypes that make the product feel premium."
  },
  {
    step: "03",
    title: "Build and Integrate",
    description:
      "Next.js, APIs, MongoDB, authentication, analytics, and automations are implemented in focused release slices."
  },
  {
    step: "04",
    title: "Launch and Optimize",
    description:
      "We ship with SEO, performance checks, analytics events, and a backlog for conversion and product improvements."
  }
];

export const faqs = [
  {
    question: "What makes Lumetech a strong web development company for SaaS brands?",
    answer:
      "We combine positioning, UX, frontend engineering, backend APIs, and SEO. That means your website is not just polished; it is built to explain value, capture qualified leads, and scale with your product roadmap."
  },
  {
    question: "Do you handle mobile app development and backend APIs together?",
    answer:
      "Yes. We design and build mobile apps with the API layer, admin tools, authentication, notifications, analytics, and deployment workflow needed for a reliable launch."
  },
  {
    question: "Can you build an MVP for a SaaS startup?",
    answer:
      "Yes. As a SaaS development agency, we help prioritize the smallest useful product, then build the core workflows, data model, dashboards, and launch infrastructure in sprints."
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most landing pages take 2 to 4 weeks, product websites take 4 to 8 weeks, and SaaS or mobile MVPs typically take 8 to 14 weeks depending on scope."
  }
];

export const team = [
  {
    name: "Faizan Khan",
    role: "Product Engineering Lead",
    bio: "Leads architecture, delivery strategy, and senior code review for web and SaaS builds."
  },
  {
    name: "Aisha Verma",
    role: "UX and Conversion Designer",
    bio: "Turns positioning, user flows, and product complexity into clean, buyer-friendly experiences."
  },
  {
    name: "Rohan Kapoor",
    role: "Full-Stack Developer",
    bio: "Builds performant Next.js apps, API integrations, admin tools, and launch-ready backend systems."
  }
];

export type BlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: string;
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  coverImage?: string;
};

export const seedBlogs: BlogPost[] = [
  {
    title: "How to Choose a Web Development Company for a SaaS Website",
    slug: "choose-web-development-company-saas-website",
    excerpt:
      "A practical buyer checklist for choosing a web development company that understands conversion, performance, and SaaS product complexity.",
    tags: ["Web Development", "SaaS", "SEO"],
    author: "Lumetech Editorial",
    publishedAt: "2026-01-12",
    seoTitle: "How to Choose a Web Development Company for SaaS",
    seoDescription:
      "Learn how to choose a web development company for a SaaS website, including UX, SEO, performance, and technical evaluation criteria.",
    coverImage: "/images/hero-platform.png",
    content: `## Why the choice matters

A SaaS website is not a brochure. It has to clarify the product, reduce sales friction, rank for high-intent searches, and create enough trust for a buyer to book a call.

The right web development company should understand positioning, information architecture, speed, accessibility, technical SEO, and integrations with your CRM or analytics stack.

## What to evaluate

- Portfolio quality across SaaS, dashboards, and conversion pages
- Ability to write and structure SEO-focused content
- Knowledge of Next.js, API routes, analytics, and CMS workflows
- Clear sprint process and transparent communication
- Performance discipline around image optimization and code splitting

## Red flags

Avoid teams that only discuss page count, templates, or visual style. A serious partner will ask about your customer, funnel, sales cycle, technical stack, and the metrics that define success.

## The Lumetech approach

Lumetech builds SaaS websites around buyer intent. Every page has a conversion path, every section has a purpose, and every technical decision supports speed, SEO, and future iteration.`
  },
  {
    title: "Mobile App Development Checklist Before You Build an MVP",
    slug: "mobile-app-development-checklist-before-mvp",
    excerpt:
      "Use this checklist before investing in mobile app development so your MVP is focused, testable, and ready for real users.",
    tags: ["Mobile App Development", "MVP", "Product Strategy"],
    author: "Lumetech Editorial",
    publishedAt: "2026-02-04",
    seoTitle: "Mobile App Development Checklist Before Your MVP",
    seoDescription:
      "A mobile app development checklist for planning MVP scope, user flows, backend APIs, analytics, and launch readiness.",
    coverImage: "/images/hero-platform.png",
    content: `## Start with the sharpest user problem

Before design or code, define the user problem in one sentence. If the problem is vague, the app will become a collection of features instead of a product.

## Decide the MVP scope

Your first version should include the core workflow, account model, key data objects, onboarding, analytics, and one clear success metric. Everything else can move into a post-launch backlog.

## Backend decisions matter early

Mobile app development is rarely just screens. Authentication, APIs, admin tools, notifications, file storage, and reporting often decide whether the app is reliable enough for real users.

## Launch readiness checklist

- User onboarding and empty states are complete
- Error states are written clearly
- Analytics events track activation and retention
- Admin workflows exist for support and operations
- Store assets, privacy pages, and release notes are prepared`
  },
  {
    title: "What a SaaS Development Agency Should Deliver in the First 30 Days",
    slug: "saas-development-agency-first-30-days",
    excerpt:
      "A clear view of what a SaaS development agency should produce early: product clarity, architecture, prototype, backlog, and measurable progress.",
    tags: ["SaaS Development Agency", "Startup", "Engineering"],
    author: "Lumetech Editorial",
    publishedAt: "2026-03-16",
    seoTitle: "What a SaaS Development Agency Should Deliver First",
    seoDescription:
      "Understand what a SaaS development agency should deliver in the first 30 days, from architecture to prototype and backlog clarity.",
    coverImage: "/images/hero-platform.png",
    content: `## The first month should reduce uncertainty

The job of a SaaS development agency is not to generate motion. It is to reduce product, technical, and market uncertainty as quickly as possible.

## Week 1: product and architecture

You should leave the first week with personas, core workflows, data model direction, technical constraints, and a launch definition that everyone understands.

## Week 2: prototype and system design

The best teams turn strategy into a clickable product flow, component direction, and a technical plan for authentication, roles, database structure, integrations, and deployment.

## Weeks 3 and 4: working product slices

By the end of the first month, you should see real workflows in code, not just mockups. That might include onboarding, dashboard foundations, admin operations, and one or two core product actions.

## What good progress feels like

Good delivery feels boring in the best way: clear demos, visible tradeoffs, small releases, clean communication, and a backlog that gets sharper every week.`
  }
];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/images/hero-platform.png"),
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN"
  },
  sameAs: ["https://www.linkedin.com/company/lumetech-technologies"],
  description: site.description
};

/**
 * Central site configuration.
 * Update the contact details below with the real business information
 * before publishing (WhatsApp number, email address, location).
 */

export const siteConfig = {
  name: "NEXTECH AI AUTOMATION STUDIO",
  shortName: "NEXTECH",
  tagline: "Build Smarter. Automate Everything For Your Business",
  description:
    "NEXTECH AI Automation Studio helps businesses implement AI, automate operations, build intelligent software and scale faster with custom AI agents, process automation and SaaS platforms.",
  url: "https://nextech.ai.pages.dev",
  email: "nextech.ai.studio@gmail.com",
  whatsappNumber: "917875817536",
  whatsappDisplay: "+91 78758 17536",
  location: "Remote-first • Working worldwide",
  hours: "Mon – Sat, 10:00 – 19:00 IST",
} as const;

/** Builds a wa.me link with a prefilled message. */
export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const primaryNav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroCapabilities = [
  "AI Agents & Automation",
  "Intelligent Software",
  "SaaS Platforms",
  "Analytics Dashboards",
] as const;

export const aboutPillars = [
  {
    icon: "brain-circuit",
    title: "AI that works in production",
    body: "We move past demos. Every agent, workflow and model we deploy is tied to a measurable business outcome and built to run inside the tools you already use.",
  },
  {
    icon: "workflow",
    title: "Automation without the chaos",
    body: "We map the process before we automate it, so manual handoffs, duplicate data entry and approval bottlenecks disappear instead of getting scaled.",
  },
  {
    icon: "code-2",
    title: "Software engineered to last",
    body: "Dashboards, portals, integrations and internal tools are engineered as clean, documented, maintainable products your team can actually run.",
  },
  {
    icon: "shield-check",
    title: "Governance and security first",
    body: "Access control, audit trails, human-in-the-loop approvals and data boundaries are designed in from the start, not bolted on afterwards.",
  },
] as const;

export const services = [
  {
    icon: "bot",
    title: "AI Agents",
    body: "Autonomous and semi-autonomous agents that handle support, sales follow-ups, document processing and internal queries across chat, email and your own product.",
    points: ["Conversational agents", "Tool & API integrations", "Human-in-the-loop"],
  },
  {
    icon: "workflow",
    title: "Business Process Automation",
    body: "We replace repetitive manual work with reliable, observable workflows across operations, finance, HR and customer operations.",
    points: ["Workflow automation", "Document & form processing", "System integrations"],
  },
  {
    icon: "code-2",
    title: "Custom Software Development",
    body: "Purpose-built platforms, internal tools and back-end services designed around the way your organisation actually operates.",
    points: ["Web & back-end systems", "Legacy modernisation", "API development"],
  },
  {
    icon: "sparkles",
    title: "AI Implementation",
    body: "From model selection and retrieval design to prompt architecture, evaluation and deployment, we take AI from concept into a live, maintained capability.",
    points: ["Model & pipeline design", "RAG and knowledge systems", "Evaluation & guardrails"],
  },
  {
    icon: "layers",
    title: "SaaS Development",
    body: "Multi-tenant products with authentication, billing, admin tooling and cloud infrastructure — shipped ready for real customers.",
    points: ["Multi-tenant architecture", "Subscription & billing", "Cloud deployment"],
  },
  {
    icon: "bar-chart-3",
    title: "AI Dashboards & Analytics",
    body: "Live dashboards that turn raw operational and AI data into decisions — forecasting, anomaly detection and performance intelligence.",
    points: ["Real-time dashboards", "Anomaly & forecasting", "Role-based reporting"],
  },
  {
    icon: "monitor-smartphone",
    title: "Web & Application Development",
    body: "Fast, accessible, search-optimised websites and mobile applications with the performance and polish your brand expects.",
    points: ["Marketing & product sites", "Web & mobile apps", "Performance & SEO"],
  },
] as const;

export const industries = [
  {
    icon: "utensils",
    title: "Restaurants",
    body: "Digital ordering, kitchen workflow systems, delivery integrations and reservation automation.",
  },
  {
    icon: "heart-pulse",
    title: "Healthcare",
    body: "Patient intake automation, appointment and record workflows, and operational dashboards for clinics.",
  },
  {
    icon: "building-2",
    title: "Real Estate",
    body: "Lead capture, automated follow-up, listing portals and property management workflow automation.",
  },
  {
    icon: "graduation-cap",
    title: "Education",
    body: "Admissions and enquiry automation, learning platforms, and AI-assisted content and student support tools.",
  },
  {
    icon: "shopping-bag",
    title: "Retail",
    body: "Inventory intelligence, omnichannel order management, and personalisation engines for online and offline storefronts.",
  },
  {
    icon: "factory",
    title: "Manufacturing",
    body: "Production reporting, quality inspection workflows, maintenance scheduling and supply chain visibility.",
  },
  {
    icon: "briefcase",
    title: "Professional Services",
    body: "Proposal and document automation, client onboarding pipelines, and knowledge systems for expert teams.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    body: "We start by understanding the operation: the bottlenecks, the systems in place and the outcomes that actually matter.",
    deliverables: ["Process mapping", "Opportunity shortlist", "Priority matrix"],
  },
  {
    step: "02",
    title: "Strategize",
    body: "We define the technical path — where AI fits, what to automate first, what to build, and how it will be measured.",
    deliverables: ["Solution architecture", "ROI model", "Delivery roadmap"],
  },
  {
    step: "03",
    title: "Build",
    body: "Agile sprints with working software from day one, reviewed against real scenarios and your existing stack.",
    deliverables: ["Sprint delivery", "Integration layer", "Documentation"],
  },
  {
    step: "04",
    title: "Implement",
    body: "Controlled rollout across the organisation — data migration, training, permissions and monitoring in place.",
    deliverables: ["Data migration", "Team training", "Go-live support"],
  },
  {
    step: "05",
    title: "Optimize",
    body: "We measure real performance, tune models and workflows, and extend the system as your requirements grow.",
    deliverables: ["Performance reviews", "Model tuning", "Ongoing support"],
  },
] as const;

export const projects = [
  {
    title: "Restaurant Digital Ordering System",
    category: "Ordering Platform",
    icon: "utensils",
    status: "Case study in preparation",
    body: "An end-to-end digital ordering platform covering menu browsing, kitchen workflow and order status visibility for restaurant operations.",
    tags: ["Ordering", "Kitchen ops", "Payments-ready"],
  },
  {
    title: "Scan2Print",
    category: "Product Utility",
    icon: "printer",
    status: "Case study in preparation",
    body: "A document utility that turns captured scans into print-ready output, built for teams that live on physical paperwork.",
    tags: ["Document handling", "Utility", "Web app"],
  },
  {
    title: "AI Business Automation Solutions",
    category: "Automation Suite",
    icon: "brain-circuit",
    status: "Case study in preparation",
    body: "A modular suite of AI agents and automated workflows that removes repetitive operational work across a business.",
    tags: ["AI agents", "Workflow automation", "Dashboards"],
  },
] as const;

export const pricingCards = [
  {
    name: "Free Consultation",
    price: "Free",
    period: "no obligation",
    description:
      "A working session to understand your operation, identify where AI and automation create leverage, and agree on the right first step.",
    features: [
      "Discovery call with a solution architect",
      "Opportunity and bottleneck review",
      "Recommended solution direction",
      "Indicative effort and timeline",
    ],
    cta: "Book a Free Consultation",
    featured: false,
  },
  {
    name: "Custom Solutions",
    price: "Custom",
    period: "scoped to your project",
    description:
      "Every engagement is scoped around your systems, data and team. We design, build and implement the solution that fits — no unnecessary licences or lock-in.",
    features: [
      "AI agents and workflow automation",
      "Custom software and SaaS builds",
      "Dashboards, analytics and integrations",
      "Documentation, training and handover",
    ],
    cta: "Request a Project Quotation",
    featured: true,
  },
  {
    name: "Ongoing Partnership",
    price: "Retainer",
    period: "monthly",
    description:
      "Continuous optimisation and support for teams running live AI and automation — monitoring, improvements and new capability as you grow.",
    features: [
      "Monitoring and incident support",
      "Model and workflow optimisation",
      "Incremental feature development",
      "Quarterly roadmap reviews",
    ],
    cta: "Discuss a Retainer",
    featured: false,
  },
] as const;

export const faqs = [
  {
    question: "Do we need an existing system to start?",
    answer:
      "No. We can start with manual processes and build the foundation from there. If you already run ERPs, CRMs or back-office tools, we integrate with them rather than replacing them.",
  },
  {
    question: "Which AI models will you use?",
    answer:
      "We choose the model that fits the job — hosted APIs, open-weight models or a hybrid setup — based on accuracy, cost, latency and data sensitivity for your specific use case.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A focused automation or agent project usually runs in a few weeks. Larger platforms, integrations and SaaS builds are planned in phases so you see working software early.",
  },
  {
    question: "How do you handle data security?",
    answer:
      "Access control, encryption, audit trails and human-in-the-loop approvals are designed in from the start. Sensitive data can be kept inside your own infrastructure boundaries.",
  },
] as const;

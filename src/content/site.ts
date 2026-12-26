// Site-wide copy and details. Source: Talin Website Content v1.3 (November 2026).
// Copy is approved verbatim — change it only when the content document changes.

export const SITE_URL = "https://talindata.com";
export const SITE_NAME = "Talin";

// Pages switched off for now: left out of the menus and sitemap, and their addresses redirect to the
// home page. Remove a path here to bring the page back. Contact is off until the form has an email service.
const hiddenPages: readonly string[] = ["/careers", "/contact"];

export const isHiddenPage = (path: string) => hiddenPages.includes(path);

const allPages = [
  { label: "About", to: "/about" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "How We Work", to: "/how-we-work" },
  { label: "Insights", to: "/insights" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export const navigation = allPages.filter((page) => !isHiddenPage(page.to));

export const contactDetails = {
  email: "info@talindata.com",
  phoneDisplay: "+ (202) 2736 4479",
  phoneHref: "tel:+20227364479",
  address: "17 El Mara'shly Street, 7th Floor, Zamalek, 11211, Cairo, Egypt",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("17 El Mara'shly Street, Zamalek, Cairo, Egypt"),
  linkedin: {
    company: { label: "Talin company page", url: "https://www.linkedin.com/company/talindata" },
    ahmed: { label: "Ahmed Salama", url: "https://www.linkedin.com/in/salamaahmed" },
    dalia: { label: "Dalia Wahba", url: "https://www.linkedin.com/in/dalia-wahba-1102bb" },
  },
} as const;

// Opens the visitor's email app, as on the previous talindata.com page.
export const primaryCta = { label: "Get in Touch", href: `mailto:${contactDetails.email}` } as const;

export const contactCta = {
  headline: "Where Could This Create the Most Value for Your Business?",
  copy: "We'd love to explore what this could look like for your organization.",
  button: "Get in Touch",
} as const;

export const copyright = "© 2026 Talin. All rights reserved.";

export const capabilities = [
  "Data",
  "AI",
  "Business Intelligence",
  "Digital Transformation & Strategy",
  "Commercial Transformation",
  "Change Management & Adoption",
] as const;

export const engagementFlow = [
  { title: "Discovery", copy: "Understand the goal, the audience, and the constraints." },
  { title: "Roadmap", copy: "Align on direction, priorities, and what success looks like." },
  { title: "Build", copy: "Design, build, and test the solution." },
  { title: "Adopt", copy: "Support the people and processes that make it stick." },
  { title: "Sustain", copy: "Monitor, improve, and scale what works." },
] as const;

export const connectedModes = [
  {
    title: "Advisory",
    copy: "Helping organizations define their direction, strategy, and readiness, through assessment, planning, and roadmap development.",
  },
  {
    title: "Delivery and Implementation",
    copy: "Executing, building, and operationalizing the solutions defined in the advisory phase.",
  },
] as const;

export const whoWeAre = {
  title: "Who We Are",
  paragraphs: [
    "Talin is the data, AI, business intelligence, and digital strategy company launched by CID Consulting. We work with leadership teams to turn technology and digital investments into business results, starting from the business priority and following it through to adoption.",
    "We begin in Egypt and are built to serve organizations across the region.",
  ],
} as const;

export const cidSummary =
  "CID Consulting is a business and development management consulting company, with more than three decades of experience, delivering 500+ projects for 300+ clients across the public and private sectors.";

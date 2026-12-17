// The products and offerings shown on the homepage. Copy here is public: keep
// it to verified capabilities, with no pricing, client names, or customer data.
export type ProductLink = { label: string; href: string };

export type Product = {
  id: string;
  name: string;
  audience: string;
  status: "available" | "in-development" | "coming-soon";
  // The pain, in the buyer's words. Leads the card.
  problem: string;
  summary: string;
  links: ProductLink[];
  contactCta?: string;
};

export const demoFunnelNote = "Explore a working demo of each system or book a walkthrough tailored to your workflow.";

export const products: Product[] = [
  {
    id: "estate-closeout",
    name: "Estate Closeout",
    audience: "For estate sale companies",
    status: "available",
    problem: "Closing out a sale shouldn't take a weekend of spreadsheets.",
    summary:
      "Bring in sales and payments, track commissions and expenses, reconcile, and hand the family a clear settlement packet.",
    links: [
      { label: "See a live demo", href: "https://estate-closeout.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/estate-sale-closeout-tool" },
    ],
  },
  {
    id: "ticketwrap",
    name: "TicketWrap",
    audience: "For HVAC, plumbing, electrical and fencing contractors",
    status: "available",
    problem: "Extra work gets done on site, then never makes the invoice.",
    summary:
      "Techs add the extra work. The homeowner approves it on their own phone with no login, and the office sees every approved add-on before the final invoice.",
    links: [
      { label: "See a live demo", href: "https://ticketwrap.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/ticketwrap-demo" },
    ],
  },
  {
    id: "yard-pass",
    name: "Yard Pass",
    audience: "For equipment rental yards",
    status: "available",
    problem: "What went out, what came back, and what condition it was in is still on a clipboard.",
    summary:
      "Fast rental equipment check-ins at the counter or in the yard. Log condition photos, hours, and sign-off when gear leaves and returns so nothing gets lost or disputed.",
    links: [
      { label: "See a live demo", href: "https://yard-pass.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/yardpass-demo" },
    ],
  },
  {
    id: "rework-flow",
    name: "Rework Flow",
    audience: "For cross-docking operations",
    status: "in-development",
    problem: "Unplanned cross-dock rework is hard to prove, so it's hard to bill.",
    summary:
      "Capture before-and-after photos, materials used, labor, and a driver sign-off right on the dock so the office has clear proof for every invoice.",
    links: [
      { label: "See a live demo", href: "https://rework.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/rework-flow-demo" },
    ],
  },
];

export const steps = [
  {
    title: "Try a live demo",
    body: "Explore a working version of the system to see how it handles the job before scheduling a call.",
  },
  {
    title: "Book a walkthrough",
    body: "Tell us how your shop runs and we walk through a copy tailored with your company name, contact details, and shop terminology.",
  },
  {
    title: "Deploy and own",
    body: "Once you confirm the fit, we set up your instance under a perpetual license—hosted by Yorkstead or configured for hosting you control.",
  },
] as const;

export const bringYourProblem = {
  eyebrow: "Custom systems · Secondary offering",
  title: "Need help with a different workflow gap?",
  lead: "Our primary focus is licensed industry products, but every one of them started by studying real work on the floor. When an off-the-shelf product doesn't fit, we take on focused problem-led discovery.",
  secondaryLead:
    "Software is the tool, not the product. Sometimes the smallest fix is connecting existing tools or automating one step; when dedicated software is warranted, we build only what solves the problem.",
  pillars: [
    {
      step: "01",
      title: "Study the real workflow",
      body: "We map how your crew actually moves a job from start to finish—where current software stops short and details spill into spreadsheets, texts, or memory.",
    },
    {
      step: "02",
      title: "Connect or automate first",
      body: "If integrating the tools you already have or automating a manual handoff solves the bottleneck, we recommend that before writing new software.",
    },
    {
      step: "03",
      title: "Build only what's warranted",
      body: "When a dedicated tool is the right answer, we build the smallest complete system around your shop's terms and hand it over with clear documentation.",
    },
  ],
  ctaLabel: "Tell us about your workflow",
  ctaHref: "#contact",
} as const;

export const ownershipIntro = "Software should be an asset you control, not an indefinite rental. Ownership terms differ cleanly between our products and custom-built systems.";

export const ownershipModels = [
  {
    label: "Products",
    title: "Perpetual Product License",
    points: [
      "One-time perpetual license—pay in full or spread over six months, with no recurring software subscription.",
      "You own your business data in a standard database.",
      "Hosting independence: choose optional Yorkstead-managed hosting or run on hosting you control.",
    ],
  },
  {
    label: "Custom Systems",
    title: "Client-Owned Custom Code",
    points: [
      "You own the client-specific code written for your organization.",
      "Yorkstead retains its reusable building blocks and grants you a free perpetual license to use them inside your application.",
      "Documented and structured for maintainability and operational independence.",
    ],
  },
] as const;

export const hostingNote = {
  title: "Managed hosting or your own environment",
  body: "Start with Yorkstead-managed hosting for updates, backups, and monitoring, or deploy in an environment you control. Every system is built to avoid vendor lock-in.",
} as const;

export const aboutContent = {
  eyebrow: "About Yorkstead",
  title: "Fix the work before selling the software.",
  bio: "Yorkstead Systems was founded by Brandon York in Denver, Colorado, out of hands-on operations and manufacturing experience—production schedules, inventory, shipping, quality, CNC, and reporting. After watching companies pay for heavy ERP systems and still run the floor on spreadsheets, notes, and texts, Yorkstead was built around one question: what is actually making this job harder than it needs to be?",
  principles: [
    {
      title: "Software is the tool, not the product",
      body: "Sometimes the right answer is connecting existing tools, automating one step, or removing complexity rather than adding another system.",
    },
    {
      title: "Smallest complete solution",
      body: "Focus on the exact operational gap—cut wasted hours, keep numbers clean, and reduce mistakes without bloated features.",
    },
    {
      title: "Independence, not dependence",
      body: "Documented, maintainable systems with clear licensing and customer-owned data so your business stays in control.",
    },
  ],
} as const;

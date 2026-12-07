// The products shown on the homepage. Copy here is public: keep it to what the
// product does today, with no pricing, client names, or customer data.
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
  // Link text for the contact fallback when a product has no demo or booking link yet.
  contactCta?: string;
};

export const products: Product[] = [
  {
    id: "estate-closeout",
    name: "Estate Closeout",
    audience: "For estate sale companies",
    status: "available",
    problem: "Closing out a sale shouldn't take a weekend of spreadsheets.",
    summary:
      "Bring in sales and payments, track commissions and expenses, reconcile, and hand the family a clear settlement packet.",
    // Walkthrough only: Estate Closeout has no hosted demo.
    links: [{ label: "Book a walkthrough", href: "https://cal.com/yorkstead/estate-sale-closeout-tool" }],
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
    // PLACEHOLDER copy: Brandon to confirm the audience and summary before merge.
    audience: "For yards and loading docks",
    status: "in-development",
    problem: "Who came in, who left, and what they took is still on a clipboard.",
    summary:
      "Built on the same engine as TicketWrap. Details are still taking shape. If your yard or dock has a step that still runs on paper, tell us.",
    links: [
      { label: "See a live demo", href: "https://yard-pass.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/yardpass-demo" },
    ],
    contactCta: "Ask about Yard Pass",
  },
  {
    id: "rework-flow",
    name: "Rework Flow",
    audience: "For unplanned work in a shop or warehouse",
    status: "coming-soon",
    problem: "Unplanned work is hard to prove, so it's hard to bill.",
    summary: "Before and after photos, what was used, and a signature, so the office has proof of the work. Built first for freight.",
    links: [],
    contactCta: "Tell us about your shop",
  },
];

export const pain = [
  "“I'll add it to the sheet later.”",
  "“Did the customer ever sign off on that?”",
  "“Where did we write that down?”",
] as const;

export const ticker = ["Paper tickets", "Group texts", "Sticky notes", "Spreadsheets", "Somebody's memory", "Photos on a phone"] as const;

export const steps = [
  {
    title: "Try the demo",
    body: "Click through a working version yourself, with sample data. No call needed.",
  },
  {
    title: "Book a walkthrough",
    body: "A short call. I show it using your terms and your steps, and you tell me what's off.",
  },
  {
    title: "Make it yours",
    body: "Your name, your rules, your data. Set up as your own copy.",
  },
] as const;

export const deal = [
  { title: "Pay once", body: "One license for the system, yours to keep. Pay in full, or spread it over six months." },
  { title: "You own it", body: "Your copy, set up with your name and your rules. Your data stays yours." },
  { title: "Hosting included to start", body: "Hosting is included to start, then a small flat fee." },
] as const;

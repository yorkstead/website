// The products shown on the homepage. Copy here is public: keep it to what the
// product does today, with no pricing, client names, or customer data.
export type ProductLink = { label: string; href: string };

export type Product = {
  id: string;
  name: string;
  audience: string;
  status: "available" | "in-development";
  summary: string;
  links: ProductLink[];
  // Shown in the larger "newest" block at the top of the products section.
  featured?: boolean;
  // Link text for the contact fallback when a product has no demo or booking link yet.
  contactCta?: string;
};

export const products: Product[] = [
  {
    id: "estate-closeout",
    name: "Estate Closeout",
    audience: "For estate sale companies",
    status: "available",
    summary:
      "Close out a sale without the spreadsheet. Bring in sales and payments, track commissions and expenses, reconcile, and hand the family a clear settlement packet.",
    links: [
      // TODO(Brandon): PLACEHOLDER demo URL, confirm the hosted demo exists before merge.
      { label: "Try a demo", href: "https://estate-closeout.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/estate-sale-closeout-tool" },
    ],
  },
  {
    id: "ticketwrap",
    name: "TicketWrap",
    audience: "For HVAC, plumbing, electrical and fencing contractors",
    status: "available",
    summary:
      "Techs add extra work on site. The homeowner approves it on their own phone with no login, and the office sees every approved add-on before the final invoice.",
    links: [
      { label: "Try a demo", href: "https://ticketwrap.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/ticketwrap-demo" },
    ],
  },
  {
    id: "rework-flow",
    name: "Rework Flow",
    audience: "For unplanned work in a shop or warehouse",
    status: "in-development",
    summary:
      "Check the job in with before photos, log what was used, get after photos and a signature, and send the office proof of the work. Built first for freight. If your shop does work like this that's hard to bill, tell us.",
    links: [
      // TODO(Brandon): PLACEHOLDER demo URL and booking link. No Rework Flow demo or Cal.com page exists yet;
      // the walkthrough falls back to the on-page contact form until one does.
      { label: "Try a demo", href: "https://rework-flow.yorkstead.com" },
      { label: "Book a walkthrough", href: "#contact" },
    ],
    featured: true,
    contactCta: "Tell us about your shop",
  },
  {
    id: "yard-pass",
    name: "Yard Pass",
    // PLACEHOLDER copy: Brandon to confirm the audience and summary before merge.
    audience: "For yards and loading docks",
    status: "in-development",
    summary:
      "The third app in the series, built on the same engine as Rework Flow and TicketWrap. Details are coming soon. If your yard or dock has a step that still runs on paper, tell us.",
    links: [
      { label: "Try a demo", href: "https://yard-pass.yorkstead.com" },
      // TODO(Brandon): PLACEHOLDER. No Yard Pass Cal.com page yet; falls back to the on-page contact form.
      { label: "Book a walkthrough", href: "#contact" },
    ],
    featured: true,
    contactCta: "Ask about Yard Pass",
  },
];

export const steps = [
  {
    title: "Find the gap",
    body: "Work an industry still does by hand because no software covers it.",
  },
  {
    title: "Build the system",
    body: "One engine, set up for that industry's terms, steps and paperwork.",
  },
  {
    title: "License it",
    body: "Each business gets its own version with its name and rules, and its data stays its own.",
  },
] as const;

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

export const demoFunnelNote = "No login, no sales call—try it with sample data and hit Reset anytime.";

export const products: Product[] = [
  {
    id: "estate-closeout",
    name: "Estate Closeout",
    audience: "For estate sale companies",
    status: "in-development",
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
    status: "in-development",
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
    status: "in-development",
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
      { label: "See a live demo", href: "https://rework-flow.yorkstead.com" },
      { label: "Book a walkthrough", href: "https://cal.com/yorkstead/rework-flow-demo" },
    ],
  },
];

export const customBuildCallout = {
  eyebrow: "Other industries",
  title: "Don't see your industry here?",
  body: "Have a paper step or messy spreadsheet in a different industry? Tell us how your shop runs—we build focused, single-purpose operational systems you own outright in weeks, not months.",
  ctaLabel: "Tell us how your shop runs",
  ctaHref: "#contact",
} as const;

export const pain = [
  "“I'll add it to the sheet later.”",
  "“Did the customer ever sign off on that?”",
  "“Where did we write that down?”",
] as const;

export const ticker = ["Paper tickets", "Group texts", "Sticky notes", "Spreadsheets", "Somebody's memory", "Photos on a phone"] as const;

export const steps = [
  {
    title: "Try the live demo",
    body: "No login, no sales call—try a working version with sample data and hit Reset anytime to see if it fits your shop.",
  },
  {
    title: "Book a custom walkthrough",
    body: "Tell us how your shop runs and we spin up a copy branded with your company name, phone number, and shop terminology (like Work Orders vs. Tickets, or Change Orders vs. Add-ons) so you see your actual workflow in action.",
  },
  {
    title: "Make it yours",
    body: "Once you've seen it work for your business, we finish the setup and hand over your own copy—hosted by us or delivered to run on your own server.",
  },
] as const;

export const dealIntro = "One license for the system, yours to keep. Pay in full, or spread it over six months.";

export const hostingOptions = [
  {
    label: "Option 01",
    title: "Managed Cloud Hosting",
    body: "Hosting is included to start, then we host, monitor, and back up your copy for a small flat monthly fee—zero IT headaches.",
  },
  {
    label: "Option 02",
    title: "Self-Hosted / Own Your Server",
    body: "Want it on your own server or local network—even a machine you run yourself? We deliver a turnkey package you run and control completely.",
  },
] as const;

export const zeroLockIn = [
  {
    title: "Your brand & shop terms",
    body: "Set up with your company name, phone number, and the everyday language your crew actually uses.",
  },
  {
    title: "Full standard database ownership",
    body: "Your records stay in a standard database you own and can export anytime—no proprietary traps.",
  },
  {
    title: "Switch hosting anytime",
    body: "Move between Managed Cloud Hosting and Self-Hosted whenever you want, with zero penalties.",
  },
] as const;

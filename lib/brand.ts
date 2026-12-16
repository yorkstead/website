export const brand = {
  name: "Yorkstead Systems",
  wordmark: "YORKSTEAD",
  domainSuffix: " SYSTEMS",
  siteURL: "https://www.yorkstead.com",
  email: "sales@yorkstead.com",
  phoneDisplay: "720-460-9281",
  phoneE164: "+17204609281",
  founder: "Brandon York",
  descriptor: "Software for the jobs nobody built software for",
  audienceLine: "Licensed systems for the work an industry still does by hand.",
  positioning: "Yorkstead Systems fixes the work before selling the software: we find what makes a job harder than it needs to be and build the smallest complete system that solves it—primarily as licensed industry products, alongside problem-led custom systems.",
  promise: "Software for the jobs nobody built software for.",
  socialTitle: "Yorkstead Systems | Software for the jobs nobody built software for",
  socialDescription: "Yorkstead Systems fixes the work before selling the software. Licensed industry products (Estate Closeout, TicketWrap, Yard Pass, Rework Flow) and problem-led custom systems.",
  emailFromName: "Brandon York | Yorkstead Systems",
  serviceSignals: ["Find the gap", "Build the system", "License it"],
} as const;

export const brandMailto = `mailto:${brand.email}?subject=${encodeURIComponent("Question for Yorkstead Systems")}`;
export const brandPhoneHref = `tel:${brand.phoneE164}`;

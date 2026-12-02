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
  positioning: "Yorkstead Systems finds the step in a business that still runs on paper, texts and memory, builds the system for it, and licenses it to every business in that industry with the same gap.",
  promise: "Software for the jobs nobody built software for.",
  socialTitle: "Yorkstead Systems | Software for the jobs nobody built software for",
  socialDescription: "We find work an industry still does by hand, build the system for it, and license it industry by industry. Estate Closeout for estate sale companies. TicketWrap for trades contractors.",
  emailFromName: "Brandon York | Yorkstead Systems",
  serviceSignals: ["Find the gap", "Build the system", "License it"],
} as const;

export const brandMailto = `mailto:${brand.email}?subject=${encodeURIComponent("Question for Yorkstead Systems")}`;
export const brandPhoneHref = `tel:${brand.phoneE164}`;

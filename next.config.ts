import type { NextConfig } from "next";
import { applicationSecurityHeaders } from "./lib/security-headers";

// Pages removed in spec 055 (lean site). Old public links, including ones in
// outreach emails and search results, land on the matching home page section.
const retiredPublicPages: Array<[string, string]> = [
  ["/about", "/#about"],
  ["/brandon-york", "/#about"],
  ["/solutions", "/#products"],
  ["/platform", "/#products"],
  ["/packages", "/#products"],
  ["/how-we-build", "/#how"],
  ["/work", "/#products"],
  ["/work/:slug*", "/#products"],
  ["/services/:slug*", "/#products"],
  ["/demos", "/#products"],
  ["/demos/:slug*", "/#products"],
  ["/labs", "/#products"],
  ["/case-management", "/#products"],
  ["/workflow", "/#contact"],
  ["/workflow-audit", "/#contact"],
];

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      // Earlier cards pointed at /connect. Temporary so it can be repointed.
      { source: "/connect", destination: "/card", permanent: false },
      { source: "/brandon-york.vcf", destination: "/card/vcard", permanent: true },
      ...retiredPublicPages.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: applicationSecurityHeaders() },
      {
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;

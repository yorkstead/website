import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { brand } from "@/lib/brand";
import { cardContact } from "@/lib/contact-card";
import {
  aboutContent,
  bringYourProblem,
  demoFunnelNote,
  hostingNote,
  ownershipModels,
  products,
  steps,
} from "@/lib/products";

const publicSources = [
  "app/page.tsx",
  "app/card/page.tsx",
  "app/privacy/page.tsx",
  "lib/products.ts",
  "lib/brand.ts",
].map((path) => readFileSync(path, "utf8"));
const homeAndProducts = ["app/page.tsx", "lib/products.ts"].map((path) => readFileSync(path, "utf8"));

describe("public site copy and IA (spec 055–062)", () => {
  test("leads with the licensed-product direction and lists all 4 products", () => {
    expect(products.map((product) => product.name)).toEqual(["Estate Closeout", "TicketWrap", "Yard Pass", "Rework Flow"]);
    expect(brand.positioning).toContain("Fix the work before selling the software".toLowerCase().replace("fix", "fixes"));
  });

  test("uses only the current business phone and a real sending address", () => {
    expect(brand.phoneE164).toBe("+17204609281");
    expect(cardContact.phoneE164).toBe("+17204609281");
    expect(brand.email).toBe("sales@yorkstead.com");
    for (const source of publicSources) {
      expect(source).not.toMatch(/515[-.\s]?8456|331[-.\s]?4865/);
      expect(source).not.toContain("hello@yorkstead.com");
    }
    const securityTxt = readFileSync("public/.well-known/security.txt", "utf8");
    expect(securityTxt).toContain("mailto:sales@yorkstead.com");
    expect(securityTxt).not.toContain("hello@yorkstead.com");
  });

  test("does not present demos as clients or keep retired/unverified claims", () => {
    for (const source of publicSources) {
      for (const retired of [
        "Denver Express",
        "240 Union",
        "240.yorkstead.com",
        "Ellwood",
        "Union OS",
        "Software you buy once",
        "$7,500",
        "/dashboard",
        "No login, no sales call",
        "hit Reset anytime",
        "Founding-partner spots are open",
        "turnkey package",
        "Switch hosting anytime",
        "one-click",
      ]) {
        expect(source).not.toContain(retired);
      }
    }
  });

  test("wires all four live demos and distinguishes Rework Flow as in-development (spec 062)", () => {
    expect(products).toHaveLength(4);
    for (const product of products) {
      expect(product.links.map((link) => link.label)).toEqual(["See a live demo", "Book a walkthrough"]);
    }
    expect(products.find((p) => p.id === "estate-closeout")?.status).toBe("available");
    expect(products.find((p) => p.id === "ticketwrap")?.status).toBe("available");
    expect(products.find((p) => p.id === "yard-pass")?.status).toBe("available");
    expect(products.find((p) => p.id === "rework-flow")?.status).toBe("in-development");

    const demo = (id: string) => products.find((product) => product.id === id)?.links.find((link) => link.label === "See a live demo")?.href;
    const walkthrough = (id: string) => products.find((product) => product.id === id)?.links.find((link) => link.label === "Book a walkthrough")?.href;

    expect(demo("estate-closeout")).toBe("https://estate-closeout.yorkstead.com");
    expect(demo("ticketwrap")).toBe("https://ticketwrap.yorkstead.com");
    expect(demo("yard-pass")).toBe("https://yard-pass.yorkstead.com");
    expect(demo("rework-flow")).toBe("https://rework.yorkstead.com");

    expect(walkthrough("estate-closeout")).toBe("https://cal.com/yorkstead/estate-sale-closeout-tool");
    expect(walkthrough("ticketwrap")).toBe("https://cal.com/yorkstead/ticketwrap-demo");
    expect(walkthrough("yard-pass")).toBe("https://cal.com/yorkstead/yardpass-demo");
    expect(walkthrough("rework-flow")).toBe("https://cal.com/yorkstead/rework-flow-demo");

    expect(homeAndProducts[0]).toContain("Live demo available");
    expect(homeAndProducts[0]).toContain("Live demo · In development");
  });

  test("implements 6-section homepage IA, 4-item navigation, and valid redirect anchors", () => {
    const headerSource = readFileSync("components/site-header.tsx", "utf8");
    expect(headerSource).toContain('href: "/#products", label: "Products"');
    expect(headerSource).toContain('href: "/#custom", label: "Custom Systems"');
    expect(headerSource).toContain('href: "/#ownership", label: "Ownership"');
    expect(headerSource).toContain('href: "/#contact", label: "Contact"');
    expect(headerSource).not.toContain("/#deal");

    const pageSource = homeAndProducts[0];
    const order = ['id="products"', 'id="how"', 'id="custom"', 'id="ownership"', 'id="about"', 'id="contact"'];
    for (let i = 0; i < order.length - 1; i++) {
      expect(pageSource.indexOf(order[i])).toBeGreaterThan(-1);
      expect(pageSource.indexOf(order[i])).toBeLessThan(pageSource.indexOf(order[i + 1]));
    }
    expect(pageSource).not.toContain("marquee");
    expect(pageSource).not.toContain("Sound familiar?");

    // Verify every #anchor destination in next.config.ts exists on app/page.tsx
    const nextConfigSource = readFileSync("next.config.ts", "utf8");
    const anchorMatches = [...nextConfigSource.matchAll(/\/#([a-z-]+)/g)].map((m) => m[1]);
    expect(anchorMatches.length).toBeGreaterThan(0);
    for (const anchor of new Set(anchorMatches)) {
      expect(pageSource).toContain(`id="${anchor}"`);
    }
    expect(nextConfigSource).toContain('source: "/brandon-york.vcf", destination: "/card/vcard"');
  });

  test("distinguishes product licensing from custom-system code ownership without dollar amounts", () => {
    expect(demoFunnelNote).toContain("working demo");
    expect(steps).toHaveLength(3);
    expect(bringYourProblem.pillars).toHaveLength(3);
    expect(bringYourProblem.ctaHref).toBe("#contact");
    expect(ownershipModels.map((m) => m.label)).toEqual(["Products", "Custom Systems"]);
    expect(ownershipModels[0].points.join(" ")).toContain("perpetual license");
    expect(ownershipModels[1].points.join(" ")).toContain("client-specific code");
    expect(ownershipModels[1].points.join(" ")).toContain("reusable building blocks");
    expect(hostingNote.body).toContain("environment you control");
    expect(aboutContent.principles).toHaveLength(3);

    for (const source of homeAndProducts) {
      expect(source).not.toMatch(/\$\d/);
      expect(source.toLowerCase()).not.toContain("lease");
      expect(source.toLowerCase()).not.toContain("12 months");
      for (const jargon of ["Vercel", "Docker", "PostgreSQL", "GitHub"]) {
        expect(source).not.toContain(jargon);
      }
    }
  });

  test("serves a self-unregistering sw.js to clear retired pre-spec-055 PWA caches", () => {
    const sw = readFileSync("public/sw.js", "utf8");
    expect(sw).toContain("self.skipWaiting()");
    expect(sw).toContain("caches.delete");
    expect(sw).toContain("self.registration.unregister()");
    expect(sw).not.toContain("caches.open");
  });
});

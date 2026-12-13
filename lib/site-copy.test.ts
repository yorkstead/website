import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { brand } from "@/lib/brand";
import { cardContact } from "@/lib/contact-card";
import { bringYourProblem, demoFunnelNote, hostingOptions, products, steps, zeroLockIn } from "@/lib/products";

const publicSources = ["app/page.tsx", "app/card/page.tsx", "app/privacy/page.tsx", "lib/products.ts", "lib/brand.ts"].map((path) => readFileSync(path, "utf8"));
const homeAndProducts = ["app/page.tsx", "lib/products.ts"].map((path) => readFileSync(path, "utf8"));

describe("public site copy (spec 055–060)", () => {
  test("leads with the licensed-product direction", () => {
    expect(products.map((product) => product.name)).toEqual(["Estate Closeout", "TicketWrap", "Yard Pass", "Rework Flow"]);
    expect(brand.positioning).toContain("license");
  });

  test("uses only the current business phone and a real sending address", () => {
    expect(brand.phoneE164).toBe("+17204609281");
    expect(cardContact.phoneE164).toBe("+17204609281");
    expect(brand.email).toBe("sales@yorkstead.com");
    for (const source of publicSources) {
      expect(source).not.toMatch(/515[-.\s]?8456|331[-.\s]?4865/);
      expect(source).not.toContain("hello@yorkstead.com");
    }
  });

  test("does not present demos as clients or keep the old custom-build pitch", () => {
    for (const source of publicSources) {
      for (const retired of ["Denver Express", "240 Union", "240.yorkstead.com", "Ellwood", "Union OS", "Software you buy once", "$7,500", "/dashboard"]) {
        expect(source).not.toContain(retired);
      }
    }
  });

  test("wires all four live demos on their yorkstead.com subdomains and cal.com walkthroughs (spec 060)", () => {
    expect(products).toHaveLength(4);
    for (const product of products) {
      expect(product.status).toBe("available");
      expect(product.links.map((link) => link.label)).toEqual(["See a live demo", "Book a walkthrough"]);
    }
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
    for (const source of homeAndProducts) {
      expect(source).not.toContain("rework-flow.yorkstead.com");
    }
  });

  test("includes zero-friction demo note, custom walkthrough promise, hosting options, zero lock-in, and bring-your-problem section (spec 060–061)", () => {
    expect(demoFunnelNote).toContain("No login, no sales call");
    expect(steps[1].body).toContain("company name, phone number, and shop terminology");
    expect(hostingOptions.map((option) => option.title)).toEqual(["Managed Cloud Hosting", "Self-Hosted / Own Your Server"]);
    expect(zeroLockIn).toHaveLength(3);
    expect(bringYourProblem.title).toContain("gaps in real workflows");
    expect(bringYourProblem.secondaryLead).toContain("gap in the system you already use");
    expect(bringYourProblem.pillars).toHaveLength(3);
    expect(bringYourProblem.ctaHref).toBe("#contact");
    const pageSource = homeAndProducts[0];
    expect(pageSource.indexOf('id="deal"')).toBeLessThan(pageSource.indexOf('id="custom"'));
    expect(pageSource.indexOf('id="custom"')).toBeLessThan(pageSource.indexOf('id="contact"'));
  });

  test("keeps dollar amounts, lease/rent wording, and technical vendor jargon off the homepage", () => {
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

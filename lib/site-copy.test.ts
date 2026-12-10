import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { brand } from "@/lib/brand";
import { cardContact } from "@/lib/contact-card";
import { customBuildCallout, demoFunnelNote, hostingOptions, products, steps, zeroLockIn } from "@/lib/products";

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

  test("wires live demos for Estate Closeout and TicketWrap and marks Yard Pass and Rework Flow coming soon (spec 060)", () => {
    expect(products).toHaveLength(4);
    const byId = (id: string) => products.find((product) => product.id === id);
    const demo = (id: string) => byId(id)?.links.find((link) => link.label === "See a live demo")?.href;
    const walkthrough = (id: string) => byId(id)?.links.find((link) => link.label === "Book a walkthrough")?.href;

    for (const id of ["estate-closeout", "ticketwrap"]) {
      expect(byId(id)?.status).toBe("available");
      expect(byId(id)?.links.map((link) => link.label)).toEqual(["See a live demo", "Book a walkthrough"]);
    }
    for (const id of ["yard-pass", "rework-flow"]) {
      expect(byId(id)?.status).toBe("coming-soon");
      expect(byId(id)?.links.map((link) => link.label)).toEqual(["Book a walkthrough"]);
    }

    expect(demo("estate-closeout")).toBe("https://estate-closeout.yorkstead.com");
    expect(demo("ticketwrap")).toBe("https://ticketwrap.yorkstead.com");
    expect(demo("yard-pass")).toBeUndefined();
    expect(demo("rework-flow")).toBeUndefined();

    expect(walkthrough("estate-closeout")).toBe("https://cal.com/yorkstead/estate-sale-closeout-tool");
    expect(walkthrough("ticketwrap")).toBe("https://cal.com/yorkstead/ticketwrap-demo");
    expect(walkthrough("yard-pass")).toBe("https://cal.com/yorkstead/yardpass-demo");
    expect(walkthrough("rework-flow")).toBe("https://cal.com/yorkstead/rework-flow-demo");

    expect(homeAndProducts[0]).toContain("Live demo available");
    expect(homeAndProducts[0]).toContain("Coming soon");
  });

  test("includes zero-friction demo note, custom walkthrough promise, hosting options, zero lock-in, and custom build callout (spec 060)", () => {
    expect(demoFunnelNote).toContain("No login, no sales call");
    expect(steps[1].body).toContain("company name, phone number, and shop terminology");
    expect(hostingOptions.map((option) => option.title)).toEqual(["Managed Cloud Hosting", "Self-Hosted / Own Your Server"]);
    expect(zeroLockIn).toHaveLength(3);
    expect(customBuildCallout.body).toContain("Have a paper step or messy spreadsheet in a different industry?");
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
});

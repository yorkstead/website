import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { brand } from "@/lib/brand";
import { cardContact } from "@/lib/contact-card";
import { products } from "@/lib/products";

const publicSources = ["app/page.tsx", "app/card/page.tsx", "app/privacy/page.tsx", "lib/products.ts", "lib/brand.ts"].map((path) => readFileSync(path, "utf8"));

describe("public site copy (spec 055)", () => {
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

  test("links the hosted demos on their yorkstead.com subdomains (spec 056)", () => {
    const demo = (id: string) => products.find((product) => product.id === id)?.links.find((link) => link.label === "See a live demo")?.href;
    expect(demo("ticketwrap")).toBe("https://ticketwrap.yorkstead.com");
    expect(demo("yard-pass")).toBe("https://yard-pass.yorkstead.com");
  });

  test("demo links only on the live demos; Rework Flow is coming soon with none (spec 058)", () => {
    expect(products).toHaveLength(4);
    const estate = products.find((product) => product.id === "estate-closeout");
    expect(estate?.links.map((link) => link.label)).toEqual(["Book a walkthrough"]);
    for (const id of ["ticketwrap", "yard-pass"]) {
      expect(products.find((product) => product.id === id)?.links.map((link) => link.label)).toEqual(["See a live demo", "Book a walkthrough"]);
    }
    const rework = products.find((product) => product.id === "rework-flow");
    expect(rework?.status).toBe("coming-soon");
    expect(rework?.links).toEqual([]);
  });
});

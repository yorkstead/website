import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { contentSecurityPolicy } from "@/lib/security-headers";
import { isContactFormField, visitorCountConfig, visitorCountOrigin } from "@/lib/visitor-counts";

const host = "https://us.i.posthog.com";

describe("cookieless visitor counts (spec 064)", () => {
  test("stay off without a valid https host", () => {
    for (const value of ["", "  ", "us.i.posthog.com", "http://us.i.posthog.com", "javascript:alert(1)"]) expect(visitorCountOrigin(value)).toBeNull();
    expect(visitorCountOrigin(`${host}/path; script-src *`)).toBe(host);
  });

  test("store nothing in the browser and read no page content", () => {
    expect(visitorCountConfig(host)).toMatchObject({
      cookieless_mode: "always",
      person_profiles: "never",
      mask_personal_data_properties: true,
      autocapture: false,
      disable_session_recording: true,
      disable_external_dependency_loading: true,
    });
  });

  test("open the security policy for sending to that one host only", () => {
    const policy = contentSecurityPolicy("production", host);
    expect(policy).toContain(`connect-src 'self' ${host};`);
    expect(policy).toContain("script-src 'self' 'unsafe-inline';");
    expect(policy.split("https://").length).toBe(2);
    expect(contentSecurityPolicy("production", "")).toContain("connect-src 'self';");
  });

  test("ignore anything that is not an element", () => {
    expect(isContactFormField(null)).toBe(false);
    expect(isContactFormField({} as EventTarget)).toBe(false);
  });

  test("mark the contact form, and say so on the privacy page", () => {
    expect(readFileSync("components/contact-form.tsx", "utf8")).toContain("<form data-count-start ");
    const privacy = readFileSync("app/privacy/page.tsx", "utf8");
    expect(privacy).toContain("PostHog");
  });
});

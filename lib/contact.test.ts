import { afterEach, describe, expect, test } from "bun:test";
import { contactEmailHTML, readContactPayload, sendContactEmail, validateContactPayload } from "@/lib/contact";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("contact form", () => {
  const savedKey = process.env.RESEND_API_KEY;
  afterEach(() => {
    if (savedKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = savedKey;
  });

  test("trims, lowercases the email and caps field lengths", () => {
    const payload = readContactPayload(form({ name: "  Pat  ", email: " PAT@Example.COM ", company: "x".repeat(500), message: "m".repeat(5000) }));
    expect(payload.name).toBe("Pat");
    expect(payload.email).toBe("pat@example.com");
    expect(payload.company.length).toBe(120);
    expect(payload.message.length).toBe(4000);
  });

  test("requires a name, a valid email and a real message", () => {
    expect(validateContactPayload({ name: "P", email: "nope", company: "", message: "hi" })).toEqual({
      name: "Enter your name.",
      email: "Enter a valid email address.",
      message: "Tell us a little more (at least 10 characters).",
    });
    expect(validateContactPayload({ name: "Pat", email: "pat@example.com", company: "", message: "Our closeout runs on paper." })).toEqual({});
  });

  test("escapes submitted text in the notification email", () => {
    const html = contactEmailHTML("Website inquiry", { name: "<script>", email: "a@b.co", company: "", message: "\"quoted\" & <b>" });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("&quot;quoted&quot; &amp; &lt;b&gt;");
  });

  test("reports not-configured instead of throwing when email is not set up", async () => {
    delete process.env.RESEND_API_KEY;
    expect(await sendContactEmail("Website inquiry", { name: "Pat", email: "pat@example.com", company: "", message: "hello there" })).toEqual({ sent: false, reason: "not-configured" });
  });
});

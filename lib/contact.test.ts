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

  test("trims, lowercases the email, caps field lengths, and handles optional product", () => {
    const payload = readContactPayload(form({ name: "  Pat  ", email: " PAT@Example.COM ", company: "x".repeat(500), product: "  " + "p".repeat(120), message: "m".repeat(5000) }));
    expect(payload.name).toBe("Pat");
    expect(payload.email).toBe("pat@example.com");
    expect(payload.company.length).toBe(120);
    expect(payload.product?.length).toBe(80);
    expect(payload.message.length).toBe(4000);

    const withoutProduct = readContactPayload(form({ name: "Pat", email: "pat@example.com", company: "", product: "   ", message: "hello there friend" }));
    expect(withoutProduct.product).toBeUndefined();
  });

  test("requires a name, a valid email and a real message", () => {
    expect(validateContactPayload({ name: "P", email: "nope", company: "", message: "hi" })).toEqual({
      name: "Enter your name.",
      email: "Enter a valid email address.",
      message: "Tell us a little more (at least 10 characters).",
    });
    expect(validateContactPayload({ name: "Pat", email: "pat@example.com", company: "", message: "Our closeout runs on paper." })).toEqual({});
  });

  test("escapes submitted text in the notification email and includes System only when present", () => {
    const htmlWithProduct = contactEmailHTML("Website inquiry", { name: "<script>", email: "a@b.co", company: "", product: "Yard <Pass>", message: "\"quoted\" & <b>" });
    expect(htmlWithProduct).not.toContain("<script>");
    expect(htmlWithProduct).toContain("&lt;script&gt;");
    expect(htmlWithProduct).toContain("<strong>System:</strong> Yard &lt;Pass&gt;");
    expect(htmlWithProduct).toContain("&quot;quoted&quot; &amp; &lt;b&gt;");

    const htmlWithoutProduct = contactEmailHTML("Website inquiry", { name: "Pat", email: "a@b.co", company: "", message: "Hello there" });
    expect(htmlWithoutProduct).not.toContain("<strong>System:</strong>");
  });

  test("reports not-configured instead of throwing when email is not set up", async () => {
    delete process.env.RESEND_API_KEY;
    expect(await sendContactEmail("Website inquiry", { name: "Pat", email: "pat@example.com", company: "", message: "hello there" })).toEqual({ sent: false, reason: "not-configured" });
  });
});

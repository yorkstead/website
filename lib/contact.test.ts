import { afterEach, describe, expect, mock, test } from "bun:test";
import { contactEmailHTML, readContactPayload, sendContactEmail, validateContactPayload } from "@/lib/contact";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("contact form", () => {
  const savedKey = process.env.RESEND_API_KEY;
  const savedRecipient = process.env.CONTACT_NOTIFICATION_EMAIL;
  const savedOwner = process.env.OWNER_EMAIL;
  const savedFrom = process.env.CONTACT_FROM_EMAIL;
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    if (savedKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = savedKey;
    if (savedRecipient === undefined) delete process.env.CONTACT_NOTIFICATION_EMAIL;
    else process.env.CONTACT_NOTIFICATION_EMAIL = savedRecipient;
    if (savedOwner === undefined) delete process.env.OWNER_EMAIL;
    else process.env.OWNER_EMAIL = savedOwner;
    if (savedFrom === undefined) delete process.env.CONTACT_FROM_EMAIL;
    else process.env.CONTACT_FROM_EMAIL = savedFrom;
    globalThis.fetch = originalFetch;
    mock.restore();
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

  test("returns sent: true when mocked Resend API succeeds", async () => {
    process.env.RESEND_API_KEY = "re_test_mock_key";
    process.env.CONTACT_NOTIFICATION_EMAIL = "sales@yorkstead.com";
    process.env.CONTACT_FROM_EMAIL = "Yorkstead <sales@yorkstead.com>";

    const fetchMock = mock(async () =>
      new Response(JSON.stringify({ id: "email_mock_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await sendContactEmail("Website inquiry", {
      name: "Pat",
      email: "pat@example.com",
      company: "Acme",
      product: "Yard Pass",
      message: "We still track check-ins on paper.",
    });
    expect(result).toEqual({ sent: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test("returns sent: false with reason failed when mocked Resend API returns an error", async () => {
    process.env.RESEND_API_KEY = "re_test_mock_key";
    process.env.CONTACT_NOTIFICATION_EMAIL = "sales@yorkstead.com";

    const fetchMock = mock(async () =>
      new Response(JSON.stringify({ statusCode: 500, message: "Upstream error", name: "application_error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await sendContactEmail("Website inquiry", {
      name: "Pat",
      email: "pat@example.com",
      company: "",
      message: "We still track check-ins on paper.",
    });
    expect(result).toEqual({ sent: false, reason: "failed" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

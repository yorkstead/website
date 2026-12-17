import { Resend } from "resend";
import { brand } from "@/lib/brand";

// The public contact form and the unlisted nonprofit form email Brandon
// directly. Nothing is stored by the website.

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  product?: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readContactPayload(formData: FormData): ContactPayload {
  const text = (key: string, maximum: number) => String(formData.get(key) ?? "").trim().slice(0, maximum);
  const product = text("product", 80);
  return {
    name: text("name", 100),
    email: text("email", 180).toLowerCase(),
    company: text("company", 120),
    ...(product ? { product } : {}),
    message: text("message", 4000),
  };
}

export function validateContactPayload(payload: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (payload.name.length < 2) errors.name = "Enter your name.";
  if (!emailPattern.test(payload.email)) errors.email = "Enter a valid email address.";
  if (payload.message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

export function escapeHTML(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

export function contactEmailHTML(subjectLine: string, payload: ContactPayload) {
  const systemLine = payload.product ? `<br><strong>System:</strong> ${escapeHTML(payload.product)}` : "";
  return `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#171717"><p style="margin:0;font-size:15px;font-weight:700;letter-spacing:.12em">${brand.name}</p><p style="margin-top:24px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#0891b2">${escapeHTML(subjectLine)}</p><h1 style="font-size:24px;margin:12px 0">${escapeHTML(payload.name)}</h1><p><strong>Email:</strong> <a href="mailto:${escapeHTML(payload.email)}">${escapeHTML(payload.email)}</a><br><strong>Company:</strong> ${escapeHTML(payload.company || "Not provided")}${systemLine}</p><div style="margin:24px 0;padding:18px;background:#f4f4f5;border-radius:10px;white-space:pre-wrap;line-height:1.6">${escapeHTML(payload.message)}</div></div>`;
}

export type SendResult = { sent: true } | { sent: false; reason: "not-configured" | "failed" };

export async function sendContactEmail(subjectLine: string, payload: ContactPayload): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_NOTIFICATION_EMAIL ?? process.env.OWNER_EMAIL;
  if (!apiKey || !recipient) return { sent: false, reason: "not-configured" };
  const from = process.env.CONTACT_FROM_EMAIL ?? `${brand.emailFromName} <onboarding@resend.dev>`;
  const productSuffix = payload.product ? ` [${payload.product}]` : "";
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: recipient,
      replyTo: payload.email,
      subject: `${subjectLine}: ${payload.name}${payload.company ? ` (${payload.company})` : ""}${productSuffix}`.replace(/[\r\n]+/g, " "),
      html: contactEmailHTML(subjectLine, payload),
    });
    return error ? { sent: false, reason: "failed" } : { sent: true };
  } catch {
    return { sent: false, reason: "failed" };
  }
}

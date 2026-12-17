"use server";

import { headers } from "next/headers";
import { brand } from "@/lib/brand";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { readContactPayload, sendContactEmail, validateContactPayload, type ContactErrors } from "@/lib/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: ContactErrors;
};

export async function submitContact(_: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (String(formData.get("website") ?? "").trim()) return { status: "success", message: "Thanks. Brandon will get back to you soon." };

  if (rateLimited(clientKey(await headers(), "contact"))) return { status: "error", message: `Too many messages. Please email ${brand.email} or try again later.` };

  const payload = readContactPayload(formData);
  const errors = validateContactPayload(payload);
  if (Object.keys(errors).length) return { status: "error", message: "Check the highlighted fields.", errors };

  const result = await sendContactEmail("Website inquiry", payload);
  if (result.sent) return { status: "success", message: "Thanks. Brandon will get back to you soon." };
  return {
    status: "error",
    message: `That didn't send. Please email ${brand.email} or call ${brand.phoneDisplay}.`,
  };
}

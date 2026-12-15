"use server";

import { headers } from "next/headers";
import { sendContactEmail } from "@/lib/contact";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { parseNonprofit } from "@/lib/nonprofit";

export async function submitNonprofit(data: FormData) {
  if (data.get("website")) return { status: "success", message: "Your answers have been received." };
  if (rateLimited(clientKey(await headers(), "nonprofit"))) return { status: "error", message: "Too many submissions. Please try again later, or call Brandon at 720-460-9281." };
  let parsed: ReturnType<typeof parseNonprofit>;
  try { parsed = parseNonprofit(data); }
  catch { return { status: "error", message: "Please use the listed food options and keep each answer under 600 characters." }; }
  const { values, message } = parsed;
  if (values.name.length < 2 || values.name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email) || values.email.length > 180)
    return { status: "error", message: "Please enter your name (at least 2 characters) and a valid email address." };
  const result = await sendContactEmail("Our-Town Pantry answers", { name: values.name, email: values.email.toLowerCase(), company: "Our-Town Pantry", message });
  if (result.sent) return { status: "success", message: "Your answers have been sent to Brandon." };
  return { status: "error", message: "We couldn’t send your answers. Please try again shortly, or call Brandon at 720-460-9281. Your entries are still on this page." };
}

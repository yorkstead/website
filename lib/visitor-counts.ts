// Cookieless visitor counts (spec 064). Counts only: which page was viewed, and
// whether someone started the contact form. Never what they typed.
import type { PostHogConfig } from "posthog-js";

export const CONTACT_FORM_STARTED = "contact_form_started";

/** The https origin that the browser may send counts to, or null when unset or malformed. */
export function visitorCountOrigin(host: string | undefined = process.env.NEXT_PUBLIC_POSTHOG_HOST): string | null {
  if (!host?.trim()) return null;
  try {
    const url = new URL(host.trim());
    return url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}

export function visitorCountConfig(apiHost: string): Partial<PostHogConfig> {
  return {
    api_host: apiHost,
    defaults: "2026-08-30",
    // No cookies or browser storage, and no person profiles. PostHog counts
    // visitors by a hash whose salt changes every day.
    cookieless_mode: "always",
    person_profiles: "never",
    // Removes advertising click ids (gclid, fbclid and similar).
    mask_personal_data_properties: true,
    // Everything that could read page content or load outside code stays off.
    autocapture: false,
    capture_dead_clicks: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    disable_conversations: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
  };
}

/** True for a visible field of the contact form. The hidden honeypot is not a visitor. */
export function isContactFormField(target: EventTarget | null): boolean {
  const element = target as Element | null;
  if (typeof element?.matches !== "function") return false;
  return element.matches("form[data-count-start] :is(input, select, textarea):not([tabindex='-1'])");
}

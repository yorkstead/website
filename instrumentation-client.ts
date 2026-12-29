import posthog from "posthog-js";
import { CONTACT_FORM_STARTED, isContactFormField, visitorCountConfig, visitorCountOrigin } from "@/lib/visitor-counts";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const origin = visitorCountOrigin();

if (token && origin) {
  // A failure here must never affect the page or the form.
  try {
    posthog.init(token, visitorCountConfig(origin));

    const onFocus = (event: FocusEvent) => {
      if (!isContactFormField(event.target)) return;
      document.removeEventListener("focusin", onFocus);
      posthog.capture(CONTACT_FORM_STARTED);
    };
    document.addEventListener("focusin", onFocus);
  } catch (error) {
    console.warn("Visitor counts did not start.", error);
  }
} else if (process.env.NODE_ENV === "development") {
  console.warn("Visitor counts are off: NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN or NEXT_PUBLIC_POSTHOG_HOST is missing or not an https address.");
}

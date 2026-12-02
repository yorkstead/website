import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brand, brandMailto } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${brand.name} handles what you send through this site.`,
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "What you send us",
    body: "The contact form asks for your name, email, an optional company name and a message. Please don't send passwords, customer records or financial records through it.",
  },
  {
    title: "Where it goes",
    body: "Your message is emailed to Brandon York through Resend, an email delivery service. The website itself doesn't store it in a database. Vercel hosts the site.",
  },
  {
    title: "Tracking",
    body: "This site doesn't use advertising trackers, analytics profiles or marketing cookies. The only thing it remembers in your browser is your light or dark theme choice.",
  },
  {
    title: "How we use it",
    body: "We use what you send to reply to you. We don't sell it, share it for marketing, or add you to a mailing list. Email us any time to ask what we have or to have it deleted.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">Privacy · updated December 2, 2026</div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Privacy</h1>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {sections.map((section) => (
            <section key={section.title} className="py-6">
              <h2 className="text-base font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions or a request? Email{" "}
          <a href={brandMailto} className="text-primary underline underline-offset-2">{brand.email}</a>.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}

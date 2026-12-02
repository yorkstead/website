import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Contact, Mail, MessageSquare, MoveUpRight, Phone } from "lucide-react";
import { products } from "@/lib/products";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { cardContact, cardEmailHref, cardFullName, cardPhoneHref, cardTextHref } from "@/lib/contact-card";

export const metadata: Metadata = {
  title: `${cardFullName}, Founder`,
  description: "Save Brandon's contact and see what Yorkstead Systems builds.",
  alternates: { canonical: "/card" },
  robots: { index: false, follow: true },
};

export default function CardPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_42%)]" />

      <div className="relative mx-auto max-w-md px-4 pb-16">
        <header className="flex items-center justify-between py-4">
          <BrandMark showDescriptor={false} />
          <ThemeToggle />
        </header>

        <section className="pt-6">
          <h1 className="text-3xl font-semibold tracking-tight">{cardFullName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {cardContact.title}, {cardContact.organization} · {cardContact.city}
          </p>

          <p className="mt-6 text-2xl font-semibold leading-tight tracking-tight">
            Software for the jobs <span className="text-primary">nobody built software for.</span>
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            We find work an industry still does by hand, build the system for it, and license it to every business with the same gap.
          </p>

          <div className="mt-6 grid gap-2.5">
            <a
              href="/card/vcard"
              download="brandon-york.vcf"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90"
            >
              <Contact className="size-4" />
              Save my contact
            </a>
            <a
              href={cardTextHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-5 text-sm font-medium text-primary transition hover:bg-primary/15"
            >
              <MessageSquare className="size-4" />
              Text me: {cardContact.phoneDisplay}
            </a>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            A text is the fastest way to reach me. Tell me what you&apos;re running on today.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="products-heading">
          <h2 id="products-heading" className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">What we build</h2>
          <div className="mt-3 grid gap-3">
            {products.map((product) => (
              <div key={product.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-lg font-semibold">{product.name}</span>
                  {product.status === "in-development" ? <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">In development</span> : null}
                </div>
                <p className="mt-1 text-xs font-medium text-primary">{product.audience}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.summary}</p>
                {product.links.length ? (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {product.links.map((link) => (
                      <a key={link.href} href={link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                        {link.label} <MoveUpRight className="size-3.5" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-border pt-6 text-sm">
          <div className="grid gap-3">
            <a href={cardPhoneHref} className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground">
              <Phone className="size-4 text-primary" /> Call {cardContact.phoneDisplay}
            </a>
            <a href={cardEmailHref} className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground">
              <Mail className="size-4 text-primary" /> {cardContact.email}
            </a>
            <Link href="/" className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground">
              <ArrowRight className="size-4 text-primary" /> yorkstead.com
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

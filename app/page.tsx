import { ArrowRight, Mail, MoveUpRight, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent } from "@/components/ui/card";
import { brand, brandMailto, brandPhoneHref } from "@/lib/brand";
import { type Product, products, steps } from "@/lib/products";

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  url: brand.siteURL,
  email: brand.email,
  telephone: brand.phoneE164,
  description: brand.positioning,
  founder: { "@type": "Person", name: brand.founder },
  areaServed: "US",
};

const featuredProducts = products.filter((product) => product.featured);
const otherProducts = products.filter((product) => !product.featured);

function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <article
      className={
        featured
          ? "flex flex-col rounded-xl border border-primary/40 bg-card p-7 shadow-sm sm:p-8"
          : "flex flex-col rounded-xl border border-border bg-card/60 p-6"
      }
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className={featured ? "text-2xl font-semibold tracking-tight" : "text-xl font-semibold tracking-tight"}>{product.name}</h3>
        {product.status === "in-development" ? (
          <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">In development</span>
        ) : product.status === "coming-soon" ? (
          <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Coming soon</span>
        ) : null}
      </div>
      <p className="mt-1 text-xs font-medium text-primary">{product.audience}</p>
      <p className={featured ? "mt-4 flex-1 text-base leading-7 text-muted-foreground" : "mt-4 flex-1 text-sm leading-6 text-muted-foreground"}>{product.summary}</p>
      {product.links.length ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {product.links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}
              className={
                index === 0
                  ? "inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                  : "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-sm font-medium transition hover:border-primary/40"
              }
            >
              {link.label} <MoveUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : product.status === "coming-soon" ? null : (
        <a href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          {product.contactCta ?? "Get in touch"} <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

const eyebrow = "font-mono text-[10px] uppercase tracking-[0.24em] text-primary";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData).replace(/</g, "\\u003c") }}
      />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_75%_0%,color-mix(in_oklab,var(--primary)_15%,transparent),transparent_38%)]" />
      <SiteHeader />

      <section className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className={eyebrow}>Yorkstead Systems · Denver, Colorado</div>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[.95] tracking-[-0.05em] sm:text-7xl">
          Software for the jobs <span className="text-primary">nobody built software for.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          We build systems that fit around your existing workflow. We fill the gaps that cost you time and money.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#products" className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90">
            See the products <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href="#contact" className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium transition hover:border-primary/40">
            Talk to Brandon
          </a>
        </div>
      </section>

      <section id="how" className="relative border-y border-border bg-card/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>How it works</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What happens when you reach out.</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-border bg-background/80 p-6">
                <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-base leading-7 text-muted-foreground">
            25+ years in software, fine dining and production. I build these for the gaps I kept running into.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#products" className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90">
              Try a demo <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium transition hover:border-primary/40">
              Book a walkthrough
            </a>
          </div>
        </div>
      </section>

      <section id="products" className="relative scroll-mt-16 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>Products</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">One industry at a time.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} featured />
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {otherProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative scroll-mt-16 border-y border-border bg-card/40 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className={eyebrow}>About</div>
          <p className="mt-4 text-xl leading-8 sm:text-2xl sm:leading-9">
            Hey, I&apos;m Brandon. I&apos;ve got 25-plus years across software, fine dining, and production. Now I build tools for the gaps I always dealt with, and the ones you do.
          </p>
        </div>
      </section>

      <section id="contact" className="relative scroll-mt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <div className={eyebrow}>Contact</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Got a step in your business that still runs on paper?</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">Tell me about it.</p>
            <div className="mt-8 space-y-3 text-sm">
              <a href={brandPhoneHref} className="flex items-center gap-3 hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden="true" /> {brand.phoneDisplay}
              </a>
              <a href={brandMailto} className="flex items-center gap-3 hover:text-primary">
                <Mail className="size-4 text-primary" aria-hidden="true" /> {brand.email}
              </a>
            </div>
          </div>
          <Card className="bg-background/70">
            <CardContent className="p-6 sm:p-8">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

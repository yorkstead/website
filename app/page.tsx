import { ArrowRight, Check, Mail, MoveUpRight, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent } from "@/components/ui/card";
import { type AppIconId, YorksteadAppIcon } from "@/components/yorkstead-icons";
import { brand, brandMailto, brandPhoneHref } from "@/lib/brand";
import {
  type Product,
  aboutContent,
  bringYourProblem,
  demoFunnelNote,
  hostingNote,
  ownershipIntro,
  ownershipModels,
  products,
  steps,
} from "@/lib/products";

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

const PRODUCT_ICON_MAP: Record<string, AppIconId> = {
  "estate-closeout": "estate-closeout",
  ticketwrap: "ticketwrap",
  "yard-pass": "yardpass",
  "rework-flow": "rework-flow",
};

const eyebrow = "font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-primary-text";
const primaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const iconId = PRODUCT_ICON_MAP[product.id] ?? "yorkstead-systems";
  const badgeLabel =
    product.status === "available"
      ? "Live demo available"
      : product.status === "coming-soon"
        ? "Coming soon"
        : "Live demo · In development";
  const badgeStyle =
    product.status === "available"
      ? "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/35 bg-success-soft px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-success-foreground"
      : "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <article className="group flex flex-col rounded-xl border border-border bg-card p-6 transition duration-200 hover:border-foreground/30 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <YorksteadAppIcon id={iconId} size={56} className="shrink-0" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">0{index + 1} · {product.audience}</span>
        </div>
        <span className={badgeStyle}>
          {product.status === "available" ? <span className="size-1.5 rounded-full bg-success" aria-hidden="true" /> : null}
          {badgeLabel}
        </span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{product.problem}</h3>
      <p className="mt-4 flex-1 text-base leading-7 text-muted-foreground">
        <span className="font-semibold text-foreground">{product.name}.</span> {product.summary}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {product.links.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={
              i === 0
                ? "inline-flex h-11 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                : "inline-flex h-11 items-center gap-1.5 rounded-lg border border-border px-4 text-sm font-medium transition hover:border-primary/40"
            }
          >
            {link.label} <MoveUpRight className="size-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto mt-12 h-72 w-full max-w-md lg:mt-0 lg:h-88" aria-hidden="true">
      <div className="absolute left-0 top-4 w-[62%] -rotate-6 rounded-xl border border-border bg-card p-4">
        <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">sheet_final_v7(2)</div>
        <div className="mt-3 space-y-2">
          {[78, 52, 90, 40, 66].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-2 rounded bg-muted" style={{ width: `${w}%` }} />
              <div className={i === 2 ? "h-2 w-6 rounded bg-destructive/40" : "h-2 w-6 rounded bg-muted"} />
            </div>
          ))}
        </div>
        <div className="mt-3 rounded border border-warning-border bg-warning px-2 py-1 font-mono text-[9px] font-semibold text-warning-foreground">Paperwork · Texts · Memory</div>
      </div>
      <div className="absolute right-0 top-24 w-[66%] rotate-3 rounded-xl border border-foreground/25 bg-card p-5 lg:top-28">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-full bg-success text-white"><Check className="size-3.5" /></span>
          <span className="text-sm font-semibold">Clean handoff</span>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 w-4/5 rounded bg-primary/25" />
          <div className="h-2 w-3/5 rounded bg-primary/15" />
        </div>
        <div className="mt-4 flex items-center justify-between rounded-lg border border-primary/25 bg-primary-soft px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-text">
          <span>Verified</span><span>Owned</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />

      {/* 1. Introduction */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-4 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <div className={eyebrow}>Yorkstead Systems · Denver, Colorado</div>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Fix the work before selling the software.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            We find the operational step still running on paper tickets, spreadsheets, texts, or memory—and build the smallest complete system that solves it.
          </p>
          <p className="mt-3 max-w-xl text-base font-medium text-foreground">
            Perpetual-license industry products first. Problem-led custom systems when off-the-shelf software doesn&apos;t fit.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#products" className={primaryButton}>
              See the products <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="text-sm font-medium underline-offset-4 hover:text-primary hover:underline">
              or book a walkthrough
            </a>
          </div>
        </div>
        <HeroVisual />
      </section>

      {/* 2. Products */}
      <section id="products" className="relative scroll-mt-16 border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>Products · Primary offering</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">One focused system per industry.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{demoFunnelNote}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Concise purchase journey within Products */}
          <div id="how" className="mt-14 scroll-mt-20 rounded-2xl border border-border bg-card/50 p-6 sm:p-8">
            <div className={eyebrow}>How buying works</div>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3.5 md:block">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div className="md:mt-3">
                    <h3 className="text-base font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Custom Systems */}
      <section id="custom" className="relative scroll-mt-16 border-t border-border bg-card/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>{bringYourProblem.eyebrow}</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{bringYourProblem.title}</h2>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
            <p>{bringYourProblem.lead}</p>
            <p className="text-foreground/90">{bringYourProblem.secondaryLead}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {bringYourProblem.pillars.map((pillar) => (
              <div key={pillar.step} className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">{pillar.step}</div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{pillar.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a href={bringYourProblem.ctaHref} className={primaryButton}>
              {bringYourProblem.ctaLabel} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Ownership */}
      <section id="ownership" className="relative scroll-mt-16 border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>Ownership &amp; hosting</div>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Pay once. <span className="text-primary">Own what you buy.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{ownershipIntro}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {ownershipModels.map((model) => (
              <div key={model.title} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">{model.label}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{model.title}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
            <h3 className="text-base font-semibold tracking-tight">{hostingNote.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{hostingNote.body}</p>
          </div>
        </div>
      </section>

      {/* 5. About */}
      <section id="about" className="relative scroll-mt-16 border-t border-border bg-card/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className={eyebrow}>{aboutContent.eyebrow}</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{aboutContent.title}</h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">{aboutContent.bio}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {aboutContent.principles.map((principle) => (
              <div key={principle.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-base font-semibold tracking-tight">{principle.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact */}
      <section id="contact" className="relative scroll-mt-16 border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className={eyebrow}>Contact</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Talk to Brandon.</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
              Ask about a product walkthrough, or tell me the step in your business that still runs on paper, texts, or spreadsheets.
            </p>
            <div className="mt-8 space-y-3 text-base">
              <a href={brandPhoneHref} className="flex items-center gap-3 font-medium hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden="true" /> {brand.phoneDisplay}
              </a>
              <a href={brandMailto} className="flex items-center gap-3 font-medium hover:text-primary">
                <Mail className="size-4 text-primary" aria-hidden="true" /> {brand.email}
              </a>
            </div>
          </div>
          <Card className="bg-card">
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

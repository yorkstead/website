import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <section className="mx-auto grid w-full max-w-6xl flex-1 place-items-center px-4 py-20 sm:px-6">
        <div className="max-w-xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">404</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">That page isn&apos;t here.</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">The site is smaller now. Everything lives on the home page.</p>
          <Link href="/" className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground">
            Go home <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

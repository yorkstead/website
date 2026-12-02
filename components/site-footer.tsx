import Link from "next/link";
import { BrandLogo } from "@/components/brand-mark";
import { brand, brandMailto, brandPhoneHref } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo size={28} />
          <span>© {new Date().getFullYear()} {brand.name} · Denver, Colorado</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={brandPhoneHref} className="transition hover:text-foreground">{brand.phoneDisplay}</a>
          <a href={brandMailto} className="transition hover:text-foreground">{brand.email}</a>
          <Link href="/privacy" className="transition hover:text-foreground">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}

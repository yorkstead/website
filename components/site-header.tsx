import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/#products", label: "Products" },
  { href: "/#custom", label: "Custom Systems" },
  { href: "/#ownership", label: "Ownership" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2 sm:h-16 sm:flex-nowrap sm:px-6 sm:py-0">
        <BrandMark showDescriptor={false} className="min-w-0 shrink-0" />
        <nav className="order-3 flex w-full items-center justify-between border-t border-border/60 pt-1 sm:order-2 sm:ml-auto sm:w-auto sm:justify-end sm:gap-2 sm:border-t-0 sm:pt-0" aria-label="Primary">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center whitespace-nowrap px-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-2"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="order-2 shrink-0 sm:order-3 sm:ml-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

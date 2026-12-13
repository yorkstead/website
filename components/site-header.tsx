import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/#products", label: "Products" },
  { href: "/#how", label: "How it works" },
  { href: "/#deal", label: "The deal" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-1.5 px-3 sm:gap-2 sm:px-6 lg:h-16">
        <BrandMark showDescriptor={false} className="min-w-0 shrink" />
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <nav className="flex items-center gap-0 sm:gap-2" aria-label="Primary">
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
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

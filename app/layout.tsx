import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { brand } from "@/lib/brand";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteURL),
  title: { default: brand.socialTitle, template: `%s · ${brand.name}` },
  description: brand.positioning,
  alternates: { canonical: "/" },
  openGraph: { siteName: brand.name, type: "website", url: "/", title: brand.socialTitle, description: brand.socialDescription, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: brand.socialTitle }] },
  twitter: { card: "summary_large_image", title: brand.socialTitle, description: brand.socialDescription, images: ["/opengraph-image"] },
  applicationName: brand.name,
  authors: [{ name: brand.founder }],
  creator: brand.founder,
  publisher: brand.name,
  formatDetection: { telephone: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION?.trim() ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F0" },
    { media: "(prefers-color-scheme: dark)", color: "#11161D" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} enableColorScheme disableTransitionOnChange storageKey="yorkstead-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

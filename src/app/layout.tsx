import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryan-singh-research.vercel.app";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Aryan Singh | Independent Finance Researcher",
    template: "%s | Aryan Singh",
  },
  description:
    "Independent research on businesses, markets, and long-term value creation.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Aryan Singh Finance Research",
    title: "Aryan Singh | Independent Finance Researcher",
    description: "Independent research on businesses, markets, and long-term value creation.",
    url: siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Aryan Singh Finance Research" }],
  },
  twitter: {
    card: "summary",
    title: "Aryan Singh | Independent Finance Researcher",
    description: "Independent research on businesses, markets, and long-term value creation.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-50 bg-ink px-4 py-3 text-sm text-[var(--canvas)] focus:not-sr-only">
          Skip to main content
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}

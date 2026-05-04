import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070A0F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wpventures.com"),
  title: {
    default: "WP Ventures · Luxury Mountain Rentals in Winter Park, Colorado",
    template: "%s · WP Ventures",
  },
  description:
    "Two private alpine residences moments from Winter Park Resort. Slope-side access, panoramic views, and effortless mountain living.",
  keywords: [
    "Winter Park Colorado luxury rental",
    "Winter Park Resort vacation home",
    "slope-side rental",
    "alpine luxury",
    "WP Ventures",
  ],
  openGraph: {
    title: "WP Ventures · Luxury Mountain Rentals in Winter Park",
    description:
      "Two private alpine residences moments from Winter Park Resort.",
    type: "website",
    locale: "en_US",
    siteName: "WP Ventures",
  },
  twitter: {
    card: "summary_large_image",
    title: "WP Ventures · Luxury Mountain Rentals",
    description: "Two private alpine residences in Winter Park, Colorado.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans bg-ink-950 text-bone min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink-900"
        >
          Skip to main content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

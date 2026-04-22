import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { organizationJsonLd, site } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lumetech Technologies | SaaS, Web and Mobile App Development",
    template: "%s | Lumetech Technologies"
  },
  description: site.description,
  keywords: [
    "web development company",
    "mobile app development",
    "SaaS development agency",
    "UI UX design",
    "Next.js development"
  ],
  openGraph: {
    title: "Lumetech Technologies",
    description: site.description,
    url: site.url,
    siteName: "Lumetech Technologies",
    images: [
      {
        url: absoluteUrl("/images/hero-platform.png"),
        width: 1200,
        height: 675,
        alt: "Premium SaaS product interface mockup by Lumetech"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumetech Technologies",
    description: site.description,
    images: [absoluteUrl("/images/hero-platform.png")]
  },
  alternates: {
    canonical: site.url
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff6a1a"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </ThemeProvider>
        <Script
          id="organization-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}

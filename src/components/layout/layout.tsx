import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { siteConfig, metadataBase } from "@/lib/site";
import "./globals.css";
import CursorGrid from "@/components/CursorGrid";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    template: "%s | " + siteConfig.siteName,
  },
  description:
    "Inquisatile helps you discover hobbies and things worth exploring — with clear guides and honest comparisons.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.siteName,
    title: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    description:
      "Inquisatile helps you discover hobbies and things worth exploring — with clear guides and honest comparisons.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    description:
      "Inquisatile helps you discover hobbies and things worth exploring — with clear guides and honest comparisons.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="bg-ivory">
        {/* CursorGrid sits fixed behind content so it doesn't stretch the navbar */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <CursorGrid
            cellSize={50}
            color="#171A25"
            gridColor="#171A25"
            radius={160}
            spotlight={0.4}
            gridOpacity={0.06}
            fillOpacity={0.03}
            lightMode={true}
          />
        </div>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory focus:font-heading"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { withImgVer } from "./lib/catalog";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.shrishardasaree.com";
const logoUrl = withImgVer("/saree/logo.jpg");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shri Sharda Saree | Royal Loom • Mau",
  description:
    "Direct powerloom sarees (6.1m saree + 0.8m blouse), prepaid retail, order tracking, and B2B wholesale from Khairabad Bazar, Mau.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: logoUrl,
    shortcut: logoUrl,
    apple: logoUrl,
  },
  openGraph: {
    title: "Shri Sharda Saree | Royal Loom • Mau",
    description:
      "Direct powerloom sarees (6.1m saree + 0.8m blouse), prepaid retail, order tracking, and B2B wholesale from Khairabad Bazar, Mau.",
    url: siteUrl,
    siteName: "Shri Sharda Saree",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: logoUrl,
        width: 1200,
        height: 630,
        alt: "Shri Sharda Saree — Royal Loom • Mau",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shri Sharda Saree | Royal Loom • Mau",
    description:
      "Direct powerloom sarees (6.1m saree + 0.8m blouse), prepaid retail, order tracking, and B2B wholesale from Khairabad Bazar, Mau.",
    images: [logoUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="royal-maroon">
      <body
        className={`${playfair.variable} ${inter.variable} min-h-screen bg-[var(--bg-page)] font-[family-name:var(--font-inter)] text-[var(--text-main)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

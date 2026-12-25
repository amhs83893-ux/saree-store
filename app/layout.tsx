import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Shri Sharda Saree | Royal Loom • Mau",
  description:
    "Direct powerloom sarees (6.1m saree + 0.8m blouse), prepaid retail, order tracking, and B2B wholesale from Khairabad Bazar, Mau.",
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

import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shri Sharda Saree",
  description:
    "Powerloom sarees, retail ₹699, and B2B wholesale dispatch from Khairabad Bazar, Mau, UP.",
};

const WHATSAPP_HREF =
  "https://wa.me/919236760668?text=" +
  encodeURIComponent(
    "Namaste Shri Sharda Saree, mujhe saree collection / wholesale ke baare mein jaankari chahiye."
  );

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased min-h-screen flex flex-col bg-[#f7f5f0]`}
      >
        <div className="flex-1">{children}</div>

        {/* Floating WhatsApp Button */}
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-emerald-700"
        >
          <span>Chat with us</span>
        </a>
      </body>
    </html>
  );
}

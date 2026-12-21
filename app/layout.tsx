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

const WHATSAPP_BOUTIQUE_MESSAGE = encodeURIComponent(
  [
    "✨ *SHRI SHARDA SAREE — Mau* ✨",
    "_Direct Power Loom • Quiet Luxury_",
    "",
    "नमस्ते! मुझे आपके कलेक्शन की जानकारी चाहिए:",
    "• *Retail (₹699):* Powerloom, Kashmiri Linen, Banarasi & Cotton Silk",
    "• *Wholesale / B2B:* सेट रेट्स, MOQ व कलर चार्ट",
    "• *Dispatch:* 3–5 दिन कोरियर व UPI / Razorpay पेमेंट",
    "",
    "कृपया कैटलॉग और उपलब्ध शेड्स शेयर करें।",
  ].join("\n")
);

const WHATSAPP_HREF = `https://wa.me/919236760668?text=${WHATSAPP_BOUTIQUE_MESSAGE}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased min-h-screen flex flex-col bg-[#f7f5f0] text-[#1f2937]`}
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

        <footer className="bg-[#2b1d16] text-[#ede3d8] border-t border-[#4a3429]">
          <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
            <div className="rounded-xl bg-[#3d291f] border border-[#5a3f32] p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Need help choosing a saree or wholesale lot?
                </h3>
                <p className="text-sm text-[#e6d7c8]">
                  Message us on WhatsApp or pay directly via Razorpay for instant dispatch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href="#checkout"
                  className="px-4 py-2 rounded-md bg-[#f5e6d3] text-[#2b1d16] text-sm font-semibold"
                >
                  Razorpay
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
              <div>
                <div className="font-bold text-white mb-2">SHRI SHARDA SAREE</div>
                <p className="text-[#cbb8a6]">
                  Powerloom sarees, retail ₹699, and B2B wholesale dispatch from Khairabad Bazar, Mau, UP.
                </p>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Shop</div>
                <ul className="space-y-1 text-[#cbb8a6]">
                  <li><a href="#retail">Retail ₹699</a></li>
                  <li><a href="#wholesale">Wholesale / B2B</a></li>
                  <li><a href="#bulk-rate">Bulk Rate Card</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Help</div>
                <ul className="space-y-1 text-[#cbb8a6]">
                  <li><a href="/shipping-policy">Shipping Policy</a></li>
                  <li><a href="/privacy-policy">Privacy Policy</a></li>
                  <li><a href="/terms">Terms &amp; Conditions</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Contact</div>
                <ul className="space-y-1 text-[#cbb8a6]">
                  <li>Khairabad Bazar, Mau, UP</li>
                  <li>WhatsApp: +91 92367 60668</li>
                  <li>shrishardasareefizr@gmail.com</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#4a3429] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#cbb8a6]">
              <div>© 2026 Shri Sharda Saree. All rights reserved.</div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="uppercase tracking-wide text-[#ede3d8] mr-1">Secure Checkout</span>
                <span className="px-2.5 py-1 rounded bg-[#f5e6d3] text-[#2b1d16] font-semibold">Razorpay</span>
                <span className="px-2.5 py-1 rounded bg-[#3d291f] border border-[#5a3f32] text-[#ede3d8]">UPI</span>
                <span className="px-2.5 py-1 rounded bg-[#3d291f] border border-[#5a3f32] text-[#ede3d8]">VISA</span>
                <span className="px-2.5 py-1 rounded bg-[#3d291f] border border-[#5a3f32] text-[#ede3d8]">GPay</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

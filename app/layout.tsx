import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shri Sharda Saree",
  description: "Powerloom sarees, retail ₹699, and B2B wholesale dispatch from Khairabad Bazar, Mau, UP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-[#f7f5f0] text-[#1f2937]`}
      >
        <div className="flex-1">{children}</div>
        <footer className="bg-[#f4f1ea] text-[#374151] border-t border-[#e5dfd3]">
          <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
            <div className="rounded-xl bg-[#ebe6da] border border-[#dcd4c4] p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#111827]">
                  Need help choosing a saree or wholesale lot?
                </h3>
                <p className="text-sm text-[#4b5563]">
                  Message us on WhatsApp or pay directly via Razorpay for instant dispatch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/919236760668"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href="#checkout"
                  className="px-4 py-2 rounded-md bg-[#111827] text-white text-sm font-semibold"
                >
                  Razorpay
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
              <div>
                <div className="font-bold text-[#111827] mb-2">SHRI SHARDA SAREE</div>
                <p className="text-[#4b5563]">
                  Powerloom sarees, retail ₹699, and B2B wholesale dispatch from Khairabad Bazar, Mau, UP.
                </p>
              </div>
              <div>
                <div className="font-semibold text-[#111827] mb-2">Shop</div>
                <ul className="space-y-1 text-[#4b5563]">
                  <li><a href="#retail">Retail ₹699</a></li>
                  <li><a href="#wholesale">Wholesale / B2B</a></li>
                  <li><a href="#bulk-rate">Bulk Rate Card</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-[#111827] mb-2">Help</div>
                <ul className="space-y-1 text-[#4b5563]">
                  <li><a href="/shipping-policy">Shipping Policy</a></li>
                  <li><a href="/privacy-policy">Privacy Policy</a></li>
                  <li><a href="/terms">Terms &amp; Conditions</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-[#111827] mb-2">Contact</div>
                <ul className="space-y-1 text-[#4b5563]">
                  <li>Khairabad Bazar, Mau, UP</li>
                  <li>WhatsApp: +91 92367 60668</li>
                  <li>shrishardasareefizr@gmail.com</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#e5dfd3] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b7280]">
              <div>© 2026 Shri Sharda Saree. All rights reserved.</div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="uppercase tracking-wide text-[#374151] mr-1">Secure Checkout</span>
                <span className="px-2.5 py-1 rounded bg-[#111827] text-white font-medium">Razorpay</span>
                <span className="px-2.5 py-1 rounded bg-white border border-[#dcd4c4] text-[#1f2937]">UPI</span>
                <span className="px-2.5 py-1 rounded bg-white border border-[#dcd4c4] text-[#1f2937]">VISA</span>
                <span className="px-2.5 py-1 rounded bg-white border border-[#dcd4c4] text-[#1f2937]">GPay</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

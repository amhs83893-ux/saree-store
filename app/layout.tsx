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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-white text-slate-900`}
      >
        <div className="flex-1">{children}</div>
        <footer className="bg-[#0b1320] text-slate-200 border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
            <div className="rounded-xl bg-[#184e77] p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Need help choosing a saree or wholesale lot?
                </h3>
                <p className="text-sm text-slate-100/90">
                  Message us on WhatsApp or pay directly via Razorpay for instant dispatch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/919236760668"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md bg-emerald-500 text-white text-sm font-medium"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href="#checkout"
                  className="px-4 py-2 rounded-md bg-white text-[#0b1320] text-sm font-semibold"
                >
                  Razorpay
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
              <div>
                <div className="font-bold text-white mb-2">SHRI SHARDA SAREE</div>
                <p className="text-slate-400">
                  Powerloom sarees, retail ₹699, and B2B wholesale dispatch from Khairabad Bazar, Mau, UP.
                </p>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Shop</div>
                <ul className="space-y-1 text-slate-400">
                  <li><a href="#retail">Retail ₹699</a></li>
                  <li><a href="#wholesale">Wholesale / B2B</a></li>
                  <li><a href="#bulk-rate">Bulk Rate Card</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Help</div>
                <ul className="space-y-1 text-slate-400">
                  <li><a href="/shipping-policy">Shipping Policy</a></li>
                  <li><a href="/privacy-policy">Privacy Policy</a></li>
                  <li><a href="/terms">Terms &amp; Conditions</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-2">Contact</div>
                <ul className="space-y-1 text-slate-400">
                  <li>Khairabad Bazar, Mau, UP</li>
                  <li>WhatsApp: +91 92367 60668</li>
                  <li>shrishardasareefizr@gmail.com</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <div>© 2026 Shri Sharda Saree. All rights reserved.</div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="uppercase tracking-wide text-slate-300 mr-1">Secure Checkout</span>
                <span className="px-2.5 py-1 rounded bg-blue-600 text-white font-medium">Razorpay</span>
                <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">UPI</span>
                <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">VISA</span>
                <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">GPay</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "919236760668"; // अपना असली WhatsApp नंबर (91 के साथ) डालें
const PRICE_PER_SAREE = 699;

type SareeItem = {
  id: string;
  category: "Powerloom" | "Kashmiri Linen" | "Banarasi Silk" | "Cotton Silk";
  badge: string;
  title: string;
  price: number;
  fabric: string;
  borderInfo: string;
  note: string;
  image: string;
};

// नीचे image: के आगे public/ के अंदर का सही पाथ डालें (जैसे "/saree/powerloom.jpg")
const collections: SareeItem[] = [
  {
    id: "powerloom-saree",
    category: "Powerloom",
    badge: "Powerloom",
    title: "Powerloom Saree",
    price: PRICE_PER_SAREE,
    fabric: "Durable powerloom weave",
    borderInfo: "Defined border and balanced pallu pattern",
    note: "Reliable choice for daily wear and regular boutique stock",
    image: "/saree/powerloom-saree.jpg",
  },
  {
    id: "kashmiri-linen-saree",
    category: "Kashmiri Linen",
    badge: "Kashmiri Linen",
    title: "Kashmiri Linen Saree",
    price: PRICE_PER_SAREE,
    fabric: "Lightweight and comfortable linen texture",
    borderInfo: "Clean border and classic pallu stripes",
    note: "Soft feel suited for year-round comfort and easy styling",
    image: "/saree/kashmiri-linen-saree.jpg",
  },
  {
    id: "banarasi-silk-saree",
    category: "Banarasi Silk",
    badge: "Banarasi Silk",
    title: "Banarasi Silk Saree",
    price: PRICE_PER_SAREE,
    fabric: "Rich Banarasi silk weave",
    borderInfo: "Traditional border and ornate pallu motif",
    note: "Classic pick for festive gatherings and special occasions",
    image: "/saree/banarasi-silk-saree.jpg",
  },
  {
    id: "cotton-silk-saree",
    category: "Cotton Silk",
    badge: "Cotton Silk",
    title: "Cotton Silk Saree",
    price: PRICE_PER_SAREE,
    fabric: "Soft cotton-silk blended weave",
    borderInfo: "Neat border and refined pallu finish",
    note: "Easy drape with subtle sheen for everyday elegance",
    image: "/saree/cotton-silk-saree.jpg",
  },
];

const filterOptions: Array<"All" | SareeItem["category"]> = [
  "All",
  "Powerloom",
  "Kashmiri Linen",
  "Banarasi Silk",
  "Cotton Silk",
];

const filterLabels: Record<"All" | SareeItem["category"], string> = {
  All: "All Sarees",
  Powerloom: "Powerloom",
  "Kashmiri Linen": "Kashmiri Linen",
  "Banarasi Silk": "Banarasi Silk",
  "Cotton Silk": "Cotton Silk",
};

function getWhatsAppLink(itemTitle: string, price?: number) {
  const message =
    price !== undefined
      ? "Hello Shri Sharda Saree, I would like details and availability for " +
        itemTitle +
        " (Price: ₹" +
        price +
        ")."
      : "Hello Shri Sharda Saree, I would like details and availability for " +
        itemTitle +
        ".";
  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message)
  );
}

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");

  const visibleItems =
    selectedCategory === "All"
      ? collections
      : collections.filter((item) => item.category === selectedCategory);

  const generalWhatsAppLink = getWhatsAppLink("Saree Collection");

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#231914]">
      {/* Top Announcement Bar */}
      <div className="bg-[#231914] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#f7efe4]">
        Shri Sharda Saree • Flat ₹{PRICE_PER_SAREE} Per Saree • Direct WhatsApp Inquiry &amp; Ordering
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-[#e6ddd0] bg-[#fffdf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a4b26]">
              shrishardasaree.com
            </p>
            <h1 className="text-xl font-bold tracking-tight text-[#231914] sm:text-2xl">
              Shri Sharda Saree
            </h1>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4a3b33] md:flex">
            <a href="#collections" className="transition hover:text-[#8a4b26]">
              Collections
            </a>
            <a href="#highlights" className="transition hover:text-[#8a4b26]">
              Highlights
            </a>
            <a href="#footer-info" className="transition hover:text-[#8a4b26]">
              Contact
            </a>
          </nav>

          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#1f7a4c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#175e3a]"
          >
            Chat on WhatsApp
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10">
        <div className="rounded-2xl border border-[#e6ddd0] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block rounded-full bg-[#f6ece3] px-3.5 py-1 text-xs font-semibold text-[#8a4b26]">
              Shri Sharda Saree • Curated Boutique Edit
            </span>
            <span className="rounded-full border border-[#e6ddd0] bg-[#faf7f2] px-3.5 py-1 text-xs font-bold text-[#231914]">
              Flat Price: ₹{PRICE_PER_SAREE} / Saree
            </span>
          </div>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#231914] sm:text-4xl">
            Authentic Weaves, True Shades, and Everyday Saree Craft
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57473e]">
            Explore our core saree edit across Powerloom, Kashmiri Linen, Banarasi Silk, and
            Cotton Silk. Every saree is priced at ₹{PRICE_PER_SAREE}—message us directly on
            WhatsApp for color options, fabric details, and stock availability.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#collections"
              className="rounded-lg bg-[#8a4b26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6e3a1c]"
            >
              Shop Collections
            </a>
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#d6c7b5] bg-[#fffdf9] px-5 py-3 text-sm font-semibold text-[#231914] transition hover:bg-[#f5eee6]"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e6ddd0] pb-5 lg:flex-row lg:items-end">
          <div>
            <h3 className="text-2xl font-bold text-[#231914]">Featured Saree Collections</h3>
            <p className="mt-1 text-sm text-[#57473e]">
              Border, pallu, and weave notes match the actual saree details clearly.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const active = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={
                    active
                      ? "rounded-full bg-[#231914] px-3.5 py-1.5 text-xs font-semibold text-white transition"
                      : "rounded-full border border-[#dfd3c3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4a3b33] transition hover:bg-[#f5eee6]"
                  }
                >
                  {filterLabels[option]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#e6ddd0] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3ede4]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#231914] shadow-sm">
                    {item.badge}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-[#231914]/90 px-2.5 py-1 text-xs font-bold text-white">
                    ₹{item.price}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-bold leading-snug text-[#231914]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 text-base font-bold text-[#8a4b26]">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-[#4a3b33]">
                    <strong className="font-semibold">Weave:</strong> {item.fabric}
                  </p>
                  <p className="mt-1 text-sm text-[#4a3b33]">
                    <strong className="font-semibold">Border &amp; Pallu:</strong> {item.borderInfo}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6b594f]">{item.note}</p>
                </div>
              </div>

              <div className="border-t border-[#efe7dc] bg-[#fffdf9] p-4">
                <a
                  href={getWhatsAppLink(item.title, item.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[#1f7a4c] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#175e3a]"
                >
                  Order on WhatsApp • ₹{item.price}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Store Highlights Section */}
      <section id="highlights" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#e6ddd0] bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-bold text-[#231914]">Clear Flat Pricing</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              Every featured saree is listed at a straightforward ₹{PRICE_PER_SAREE}.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">Accurate Weave Notes</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              Border, pallu, and fabric details are kept clear and true to the piece.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">Instant WhatsApp Desk</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              Tap any saree to start a direct chat with pre-filled item details.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#231914]">Versatile Edit</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57473e]">
              Balanced selection for daily wear, festive occasions, and gifting.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer-info" className="border-t border-[#e6ddd0] bg-[#fffdf9]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-sm text-[#57473e] sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-base font-bold text-[#231914]">Shri Sharda Saree</p>
            <p className="mt-1.5 text-xs leading-relaxed">
              Khairabad Bazar, Mohamdabad Gohna, Mau
            </p>
            <p className="mt-1 text-xs text-[#736056]">
              Website: shrishardasaree.com
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#231914]">Collections</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>Powerloom Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Kashmiri Linen Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Banarasi Silk Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Cotton Silk Saree — ₹{PRICE_PER_SAREE}</li>
            </ul>
          </div>

          <div className="sm:text-right">
            <p className="font-semibold text-[#231914]">Direct Support</p>
            <p className="mt-1.5 text-xs">Reach out for shades, availability, or orders.</p>
            <div className="mt-3 sm:flex sm:justify-end">
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg border border-[#1f7a4c] px-3.5 py-2 text-xs font-semibold text-[#1f7a4c] transition hover:bg-[#1f7a4c] hover:text-white"
              >
                Message on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-[#736056]">
              © 2026 Shri Sharda Saree. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

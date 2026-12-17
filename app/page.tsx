"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "919236760668";
const SITE_URL = "https://shrishardasaree.com";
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
    image: "/saree/power-loom-1.jpeg",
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
    image: "/saree/kashmiri-linen.jpeg",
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
    image: "/saree/Maroon_Silk_Saree.jpg",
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
    image: "/saree/Silk-saree.jpeg",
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

function getWhatsAppLink(itemTitle: string, price?: number, imagePath?: string) {
  const fullPhotoUrl = imagePath ? SITE_URL + imagePath : "";
  const lines =
    price !== undefined
      ? [
          "*Shri Sharda Saree*",
          "Selected Saree: " + itemTitle,
          "Price: ₹" + price,
          ...(fullPhotoUrl ? ["Saree Photo: " + fullPhotoUrl] : []),
          "",
          "• Please make sure calling is available on the mobile number you send",
          "• Cash On Delivery Not Available ❌",
          "• कैश ऑन डिलीवरी उपलब्ध नहीं है ❌",
          "Delivery in 3 to 5 days via courier",
          "",
          "*Shipping Details:*",
          "Full Name :---------",
          "Full Address :---------",
          "Landmark :-------",
          "Area Pincode :--------",
          "Calling No. :---------",
          "Alternative Mo. No. :--------",
          "Size / Colour :-----------",
        ]
      : [
          "*Shri Sharda Saree*",
          "Inquiry For: " + itemTitle + " (Flat ₹" + PRICE_PER_SAREE + " / Saree)",
          "",
          "• Please make sure calling is available on the mobile number you send",
          "• Cash On Delivery Not Available ❌",
          "• कैश ऑन डिलीवरी उपलब्ध नहीं है ❌",
          "Delivery in 3 to 5 days via courier",
          "",
          "*Shipping Details:*",
          "Full Name :",
          "Full Address :",
          "Landmark :",
          "Area Pincode :",
          "Calling No. :",
          "Alternative Mo. No. :",
          "Size / Colour :",
        ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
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
    <main className="min-h-screen bg-[#fbf8f3] text-[#241715]">
      {/* Top Announcement Bar */}
      <div className="bg-[#241715] px-4 py-2.5 text-center text-xs font-medium tracking-wider text-[#f6ead9]">
        Shri Sharda Saree • Flat ₹{PRICE_PER_SAREE} Per Saree • Direct WhatsApp Inquiry &amp; Ordering
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-[#e5d4b7] bg-[#fffdf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9a6224]">
              shrishardasaree.com
            </p>
            <h1 className="text-xl font-bold tracking-tight text-[#241715] sm:text-2xl">
              Shri Sharda Saree
            </h1>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4e3832] md:flex">
            <a href="#collections" className="transition hover:text-[#5e1924]">
              Collections
            </a>
            <a href="#highlights" className="transition hover:text-[#5e1924]">
              Highlights
            </a>
            <a href="#footer-info" className="transition hover:text-[#5e1924]">
              Contact
            </a>
          </nav>

          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#145e39]"
          >
            Chat on WhatsApp
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10">
        <div className="rounded-3xl border border-[#e3cfa8] bg-gradient-to-br from-[#ffffff] via-[#fffdf9] to-[#f7ecdc] p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block rounded-full border border-[#dec392] bg-[#fdf5e6] px-3.5 py-1 text-xs font-semibold text-[#7c4d16]">
              Shri Sharda Saree • Curated Boutique Edit
            </span>
            <span className="rounded-full border border-[#9a6224]/30 bg-[#5e1924] px-4 py-1 text-xs font-bold tracking-wide text-[#fdf5e6] shadow-xs">
              Flat Price: ₹{PRICE_PER_SAREE} / Saree
            </span>
          </div>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#241715] sm:text-4xl">
            Authentic Weaves, True Shades, and Everyday Saree Craft
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#58423b]">
            Explore our core saree edit across Powerloom, Kashmiri Linen, Banarasi Silk, and
            Cotton Silk. Every saree is priced at ₹{PRICE_PER_SAREE}—message us directly on
            WhatsApp with your shipping details for availability and courier dispatch.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#collections"
              className="rounded-lg bg-[#5e1924] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#46111a]"
            >
              Shop Collections
            </a>
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#d6be9b] bg-white px-5 py-3 text-sm font-semibold text-[#241715] transition hover:bg-[#f6efe5]"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5d4b7] pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6224]">
              Boutique Showcase
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[#241715]">Featured Saree Collections</h3>
            <p className="mt-1 text-sm text-[#58423b]">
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
                      ? "rounded-full bg-[#5e1924] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition"
                      : "rounded-full border border-[#dcc5a5] bg-white px-4 py-1.5 text-xs font-semibold text-[#4e3832] transition hover:border-[#9a6224] hover:bg-[#fdf6ea]"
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
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e3cfa8] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#9a6224] hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4ece0]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-[#e3cfa8] bg-[#fffdf9]/95 px-3 py-1 text-[11px] font-semibold text-[#241715] shadow-xs">
                    {item.badge}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md border border-[#9a6224]/40 bg-[#241715]/90 px-2.5 py-1 text-xs font-bold text-[#fdf5e6]">
                    ₹{item.price}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-bold leading-snug text-[#241715]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 rounded-md border border-[#e3cfa8] bg-[#fdf5e6] px-2 py-0.5 text-sm font-bold text-[#5e1924]">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-[#4e3832]">
                    <strong className="font-semibold text-[#241715]">Weave:</strong> {item.fabric}
                  </p>
                  <p className="mt-1 text-sm text-[#4e3832]">
                    <strong className="font-semibold text-[#241715]">Border &amp; Pallu:</strong>{" "}
                    {item.borderInfo}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6b554d]">{item.note}</p>
                </div>
              </div>

              <div className="border-t border-[#efe2ce] bg-[#fffdf9] p-4">
                <a
                  href={getWhatsAppLink(item.title, item.price, item.image)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-[#145e39]"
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
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#e3cfa8] bg-white p-6 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
            <p className="text-sm font-bold text-[#5e1924]">Clear Flat Pricing</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Every featured saree is listed at a straightforward ₹{PRICE_PER_SAREE}.
            </p>
          </div>
          <div className="rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
            <p className="text-sm font-bold text-[#5e1924]">Accurate Weave Notes</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Border, pallu, and fabric details are kept clear and true to the piece.
            </p>
          </div>
          <div className="rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
            <p className="text-sm font-bold text-[#5e1924]">Step-by-Step Order Form</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Pre-filled WhatsApp format with photo link, COD note, and shipping fields.
            </p>
          </div>
          <div className="rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
            <p className="text-sm font-bold text-[#5e1924]">Single-Piece Dispatch</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Individual saree orders coordinated cleanly via courier shipping.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer-info" className="border-t border-[#e3cfa8] bg-[#fffdf9]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-sm text-[#58423b] sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-base font-bold text-[#241715]">Shri Sharda Saree</p>
            <p className="mt-1.5 text-xs leading-relaxed">
              Khairabad Bazar, Mohamdabad Gohna, Mau
            </p>
            <p className="mt-1 text-xs text-[#786157]">
              Website: shrishardasaree.com
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#241715]">Collections</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>Powerloom Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Kashmiri Linen Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Banarasi Silk Saree — ₹{PRICE_PER_SAREE}</li>
              <li>Cotton Silk Saree — ₹{PRICE_PER_SAREE}</li>
            </ul>
          </div>

          <div className="sm:text-right">
            <p className="font-semibold text-[#241715]">Direct Support</p>
            <p className="mt-1.5 text-xs">Reach out for shades, pincode check, or orders.</p>
            <div className="mt-3 sm:flex sm:justify-end">
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg border border-[#1b7a4b] px-3.5 py-2 text-xs font-semibold text-[#1b7a4b] transition hover:bg-[#1b7a4b] hover:text-white"
              >
                Message on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-[#786157]">
              © 2026 Shri Sharda Saree. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

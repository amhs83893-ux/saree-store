 "use client";

import { useState } from "react";

type SareeItem = {
  id: string;
  name: string;
  category:
    | "Power Loom Sarees"
    | "Kashmiri Linen Sarees"
    | "Kota Checks"
    | "Checked Sarees";
  price: number;
  fabric: string;
  length: string;
  border: string;
  pallu: string;
  image: string;
};

const WHATSAPP_NUMBER = "919236760668";

const SAREES: SareeItem[] = [
  {
    id: "PL-01",
    name: "Classic Power Loom Saree",
    category: "Power Loom Sarees",
    price: 850,
    fabric: "Soft Power Loom Cotton-Silk Blend",
    length: "5.5m Saree + 0.8m Blouse Piece",
    border: "Woven contrast border",
    pallu: "Traditional contrast stripes",
    image: "/saree/power-loom-1.jpeg",
  },
  {
    id: "KL-01",
    name: "Kashmiri Linen Weave Saree",
    category: "Kashmiri Linen Sarees",
    price: 1650,
    fabric: "Pure Kashmiri Linen Weave",
    length: "5.5m Saree + 0.8m Blouse Piece",
    border: "Fine self-woven border",
    pallu: "Minimalist thread work pallu",
    image: "/saree/kashmiri-linen.jpeg",
  },
  {
    id: "MS-01",
    name: "Maroon Silk Weave Saree",
    category: "Kota Checks",
    price: 1200,
    fabric: "Traditional Woven Silk Blend",
    length: "5.5m Saree + 0.8m Blouse Piece",
    border: "Rich zari contrast border",
    pallu: "Traditional woven pallu",
    image: "/saree/Maroon_Silk_Saree.jpg",
  },
  {
    id: "SL-01",
    name: "Silk Weave Saree",
    category: "Checked Sarees",
    price: 950,
    fabric: "Lightweight Art Silk Weave",
    length: "5.5m Saree + 0.8m Blouse Piece",
    border: "Clean woven border",
    pallu: "Detailed pallu finish",
    image: "/saree/Silk-saree.jpeg",
  },
];

const CATEGORIES = [
  "All",
  "Power Loom Sarees",
  "Kashmiri Linen Sarees",
  "Kota Checks",
  "Checked Sarees",
] as const;

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeSaree, setActiveSaree] = useState<SareeItem | null>(null);

  const visibleSarees =
    selectedCategory === "All"
      ? SAREES
      : SAREES.filter((item) => item.category === selectedCategory);

  const getWhatsAppUrl = (saree: SareeItem) => {
    const text = [
      "Namaste! I want to inquire/order this saree:",
      "Name: " + saree.name + " (" + saree.id + ")",
      "Price: Rs." + saree.price.toLocaleString("en-IN"),
      "Category: " + saree.category,
    ].join("\n");

    return (
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(text)
    );
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-wide">Shri Sharda Saree</h1>
            <p className="text-xs text-stone-500">
              Direct Weave Storefront • Accurate Border &amp; Pallu Details
            </p>
          </div>
          <a
            href={"https://wa.me/" + WHATSAPP_NUMBER}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      <section id="catalog" className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Saree Collection
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Click any saree to inspect border, pallu, and fabric details closely.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-stone-900 text-white"
                      : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSarees.map((saree) => (
            <article
              key={saree.id}
              className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs transition hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveSaree(saree)}
                className="group relative h-64 w-full overflow-hidden bg-stone-100 text-left"
              >
                <img
                  src={saree.image}
                  alt={saree.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-[11px] font-medium text-white">
                  View Details
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-amber-800">
                    {saree.category}
                  </p>
                  <h3 className="mt-1 font-semibold text-stone-900">
                    {saree.name}
                  </h3>
                  <p className="mt-1.5 text-lg font-bold text-stone-900">
                    ₹{saree.price.toLocaleString("en-IN")}
                  </p>

                  <dl className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-xs text-stone-600">
                    <div>
                      <dt className="inline font-semibold text-stone-800">Border: </dt>
                      <dd className="inline">{saree.border}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-stone-800">Pallu: </dt>
                      <dd className="inline">{saree.pallu}</dd>
                    </div>
                  </dl>
                </div>

                <a
                  href={getWhatsAppUrl(saree)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full rounded-lg bg-emerald-700 py-2 text-center text-xs font-semibold text-white transition hover:bg-emerald-800"
                >
                  Order on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-stone-900">Shri Sharda Saree</p>
            <p className="text-xs text-stone-600">
              Khairabad Bazar, Mohamdabad Gohna, Mau • Direct WhatsApp Inquiry &amp; Dispatch
            </p>
          </div>
          <p className="text-xs text-stone-500">
            Photos reflect actual weave, border, and pallu details.
          </p>
        </div>
      </footer>

      {activeSaree && (
        <div
          onClick={() => setActiveSaree(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl md:grid-cols-2"
          >
            <div className="bg-stone-100">
              <img
                src={activeSaree.image}
                alt={activeSaree.name}
                className="h-full max-h-[75vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    {activeSaree.category} • {activeSaree.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSaree(null)}
                    className="rounded-md px-2 py-1 text-sm font-bold text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="mt-2 text-2xl font-bold text-stone-900">
                  {activeSaree.name}
                </h3>
                <p className="mt-2 text-2xl font-bold text-stone-900">
                  ₹{activeSaree.price.toLocaleString("en-IN")}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-stone-200 pt-4 text-sm text-stone-700">
                  <div>
                    <dt className="font-semibold text-stone-900">Fabric:</dt>
                    <dd>{activeSaree.fabric}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">Length:</dt>
                    <dd>{activeSaree.length}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">Border:</dt>
                    <dd>{activeSaree.border}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">Pallu:</dt>
                    <dd>{activeSaree.pallu}</dd>
                  </div>
                </dl>
              </div>

              <a
                href={getWhatsAppUrl(activeSaree)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full rounded-lg bg-emerald-700 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Inquire / Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
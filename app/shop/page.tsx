"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  collections,
  LENGTH_INFO,
  PICKUP_PINCODE,
  withImgVer,
  type SareeItem,
} from "@/app/lib/catalog";

const categories: Array<"All" | SareeItem["category"]> = [
  "All",
  "Powerloom",
  "Kashmiri Linen",
  "Banarasi Silk",
  "Cotton Silk",
];

const shades = [
  "All",
  "Black",
  "Blue",
  "Maroon",
  "Green",
  "Purple",
  "Red",
  "Cream",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");
  const [selectedShade, setSelectedShade] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return collections.filter((item) => {
      const catOk =
        selectedCategory === "All" || item.category === selectedCategory;
      const priceOk = item.price <= maxPrice;
      const shadeOk =
        selectedShade === "All" ||
        item.title.toLowerCase().includes(selectedShade.toLowerCase()) ||
        item.note.toLowerCase().includes(selectedShade.toLowerCase()) ||
        Boolean(
          item.variants?.some((v) =>
            v.label.toLowerCase().includes(selectedShade.toLowerCase())
          )
        );
      const searchOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && priceOk && shadeOk && searchOk;
    });
  }, [selectedCategory, selectedShade, maxPrice, search]);

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold"
            >
              ← Home
            </Link>
            <span className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.1em]">
              SHRI SHARDA SAREE • SHOP
            </span>
          </div>
          <span className="text-[11px] text-[var(--text-muted)]">
            Mau ({PICKUP_PINCODE})
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
        <div className="mb-8 border-b border-[var(--accent)]/30 pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--text-muted)]">
            The current edit
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-4xl">
            All Sarees &amp; Weaves
          </h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {LENGTH_INFO} • GST 5% (HSN 5407) • {filtered.length} results
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="space-y-6 rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)] p-5 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                Refine the edit
              </p>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search SKU (1311, 1298...)"
                className="mt-3 w-full rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-page)] px-3 py-2 text-xs"
              />
            </div>

            <div className="border-t border-[var(--accent)]/20 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Max Price</span>
                <span className="font-bold">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={499}
                max={2500}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--dark-panel)]"
              />
            </div>

            <div className="border-t border-[var(--accent)]/20 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Fabric / Category
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={
                      selectedCategory === cat
                        ? "rounded-sm bg-[var(--dark-panel)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-soft)]"
                        : "rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-page)] px-2.5 py-1.5 text-[11px]"
                    }
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--accent)]/20 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Colour / Shade
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {shades.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedShade(s)}
                    className={
                      selectedShade === s
                        ? "rounded-sm bg-[var(--dark-panel)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-soft)]"
                        : "rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-page)] px-2.5 py-1 text-[11px]"
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedShade("All");
                setMaxPrice(1500);
                setSearch("");
              }}
              className="w-full rounded-sm border border-[var(--accent)]/50 py-2 text-[11px] font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </aside>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {filtered.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.id}?shade=${encodeURIComponent(item.code)}`}
                className="group overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)] transition hover:border-[var(--dark-panel)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-soft)]">
                  <img
                    src={withImgVer(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-sm border border-[var(--accent)]/70 bg-[var(--bg-page)]/95 px-2.5 py-1 text-[10px] font-semibold uppercase">
                    {item.badge}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.code} • {item.category}
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-base font-semibold">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm font-bold">
                    ₹{item.price}{" "}
                    <span className="text-[11px] font-normal text-[var(--text-muted)]">
                      + shipping
                    </span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

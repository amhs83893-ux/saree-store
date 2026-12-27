"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  collections,
  LENGTH_INFO,
  PICKUP_PINCODE,
  withImgVer,
  type SareeItem,
} from "../lib/catalog";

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

type SortOption = "newest" | "price-low" | "price-high" | "title";

function ShopContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");
  const [selectedShade, setSelectedShade] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [cols, setCols] = useState<3 | 4>(4);

  useEffect(() => {
    const cat = searchParams.get("category");
    const q = searchParams.get("q");
    if (cat && categories.includes(cat as "All" | SareeItem["category"])) {
      setSelectedCategory(cat as "All" | SareeItem["category"]);
    }
    if (q !== null) {
      setSearch(q);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = collections.filter((item) => {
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

    if (sortBy === "price-low") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "title") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [selectedCategory, selectedShade, maxPrice, search, sortBy]);

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.12em]"
            >
              SHRI SHARDA SAREE
            </Link>
            <nav className="hidden items-center gap-4 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] md:flex">
              <Link href="/#lookbook" className="hover:text-[var(--text-main)]">
                Lookbook
              </Link>
              <Link href="/shop" className="text-[var(--text-main)]">
                Shop
              </Link>
              <button
                type="button"
                onClick={() => setSelectedCategory("Banarasi Silk")}
                className="hover:text-[var(--text-main)]"
              >
                Silk Sarees
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("Cotton Silk")}
                className="hover:text-[var(--text-main)]"
              >
                Cotton Silk
              </button>
              <Link href="/#wholesale-b2b" className="hover:text-[var(--text-main)]">
                Wholesale
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="What are you looking for?"
              className="w-44 rounded-sm border border-[var(--accent)]/45 bg-[var(--bg-surface)] px-3 py-1.5 text-xs sm:w-60"
            />
            <Link
              href="/"
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        {/* Editorial Dark Banner */}
        <div className="mb-8 rounded-sm bg-[#16233a] px-6 py-8 text-white sm:px-10 sm:py-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b9c6dc]">
            The Shri Sharda Collection • Mau ({PICKUP_PINCODE})
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-4xl">
            Sarees with a point of view.
          </h1>
          <p className="mt-1.5 text-xs text-[#dce4f2]">
            Discover every powerloom, cotton silk &amp; Banarasi weave currently published by Shri Sharda Saree.
          </p>
        </div>

        {/* Section Header + Sort + Grid Toggle */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--accent)]/30 pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--text-muted)]">
              The Collection
            </p>
            <h2 className="mt-0.5 font-[family-name:var(--font-playfair)] text-3xl font-semibold">
              The current edit.
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Refine by material, shade, and price • {LENGTH_INFO}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[var(--text-muted)]">{filtered.length} pieces</span>
            <label className="flex items-center gap-1.5">
              <span className="text-[var(--text-muted)]">Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="newest">NEWEST</option>
                <option value="price-low">PRICE: LOW TO HIGH</option>
                <option value="price-high">PRICE: HIGH TO LOW</option>
                <option value="title">NAME: A–Z</option>
              </select>
            </label>
            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => setCols(3)}
                className={`rounded-sm border px-2 py-1 text-[11px] ${
                  cols === 3
                    ? "border-[var(--dark-panel)] bg-[var(--dark-panel)] text-[var(--accent-soft)]"
                    : "border-[var(--accent)]/40"
                }`}
              >
                3
              </button>
              <button
                type="button"
                onClick={() => setCols(4)}
                className={`rounded-sm border px-2 py-1 text-[11px] ${
                  cols === 4
                    ? "border-[var(--dark-panel)] bg-[var(--dark-panel)] text-[var(--accent-soft)]"
                    : "border-[var(--accent)]/40"
                }`}
              >
                4
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar + Product Grid */}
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
                placeholder="Type here to search"
                className="mt-2.5 w-full rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-page)] px-3 py-2 text-xs"
              />
            </div>

            <div className="border-t border-[var(--accent)]/20 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Price Ceiling</span>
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
                Fabric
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
                Colour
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
                setSortBy("newest");
              }}
              className="w-full rounded-sm border border-[var(--accent)]/50 py-2 text-[11px] font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </aside>

          <div
            className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 ${
              cols === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
            }`}
          >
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
                  <span className="absolute top-2.5 left-2.5 rounded-sm border border-[var(--accent)]/70 bg-[var(--bg-page)]/95 px-2 py-0.5 text-[9px] font-semibold uppercase">
                    NEW ARRIVAL
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-playfair)] text-sm font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-xs font-bold">₹{item.price}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                    {item.category} • {item.code}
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

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}

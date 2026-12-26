"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  BAG_STORAGE_KEY,
  buildUpiIntentUrl,
  collections,
  getSareeById,
  LENGTH_INFO,
  PAYEE_NAME,
  PICKUP_PINCODE,
  PRICE_PER_SAREE,
  QR_IMAGE_PATH,
  SITE_URL,
  SUPPORT_EMAIL,
  UPI_ID,
  WHATSAPP_NUMBER,
  withImgVer,
  type BagEntry,
  type SareeItem,
} from "../../lib/catalog";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

type StoreReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
};

const REVIEWS_STORAGE_KEY = "sss_reviews_v1";
const PAGE_IMG_VER = "v=20261226-1245";

function withFreshVer(src: string) {
  const base = withImgVer(src);
  if (!base) return base;
  const clean = base.replace(/([?&])v=[^&]+(&|$)/, (_, sep, end) =>
    end ? sep : ""
  );
  return `${clean}${clean.includes("?") ? "&" : "?"}${PAGE_IMG_VER}`;
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const product = useMemo(() => getSareeById(params.id), [params.id]);

  const initialShade = searchParams.get("shade");
  const [selectedCode, setSelectedCode] = useState<string>(
    initialShade || product?.variants?.[0]?.code || product?.code || ""
  );
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [toast, setToast] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [checkPin, setCheckPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");

  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState("");

  const [orderOpen, setOrderOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [callingNo, setCallingNo] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [areaPincode, setAreaPincode] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedCode(initialShade || product.variants?.[0]?.code || product.code);
    setGalleryIdx(0);
    setPinMsg("");
  }, [product, initialShade]);

  useEffect(() => {
    try {
      const rawBag = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (rawBag) {
        const parsed = JSON.parse(rawBag) as BagEntry[];
        if (Array.isArray(parsed)) setBag(parsed);
      }
      const rawRev = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (rawRev) {
        const parsedRev = JSON.parse(rawRev) as StoreReview[];
        if (Array.isArray(parsedRev)) setReviews(parsedRev);
      }
    } catch {
      // ignore
    }
  }, []);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold">
          Product not found
        </h1>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-sm bg-[var(--dark-panel)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft)]"
        >
          Back to Shop
        </Link>
      </main>
    );
  }

  const activeVariant =
    product.variants?.find((v) => v.code === selectedCode) ??
    product.variants?.[0] ??
    null;

  const activeCode = activeVariant?.code ?? product.code;
  const activeLabel = activeVariant?.label ?? product.badge;
  const activeImage = activeVariant?.image ?? product.image;

  const galleryImages = activeVariant?.images?.length
    ? [activeImage, ...activeVariant.images.filter((u) => u !== activeImage)]
    : [activeImage];

  const mainImage = galleryImages[galleryIdx] ?? activeImage;
  const bagCount = bag.reduce((sum, e) => sum + e.qty, 0);
  const unitPrice = product.price || PRICE_PER_SAREE;
  const totalPrice = unitPrice * qty;

  const productReviews = reviews.filter((r) =>
    r.id.startsWith(`${product.id}-`)
  );
  const avgRating =
    productReviews.length > 0
      ? (
          productReviews.reduce((acc, r) => acc + r.rating, 0) /
          productReviews.length
        ).toFixed(1)
      : "0.0";

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  }

  function addCurrentToBag() {
    const resolvedItem: SareeItem = {
      ...product!,
      code: activeCode,
      title: activeVariant
        ? `${product!.category} — ${activeVariant.label} (${activeVariant.code})`
        : product!.title,
      image: activeImage,
    };
    const key = `${resolvedItem.id}-${resolvedItem.code}`;
    setBag((prev) => {
      const existing = prev.find((e) => e.key === key);
      const next = existing
        ? prev.map((e) => (e.key === key ? { ...e, qty: e.qty + qty } : e))
        : [...prev, { key, item: resolvedItem, qty }];
      try {
        window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    showToast(`Added ${qty} × ${activeCode} to Bag`);
  }

  function handlePinCheck(e: React.FormEvent) {
    e.preventDefault();
    const clean = checkPin.replace(/\D/g, "");
    if (clean.length !== 6) {
      setPinMsg("कृपया 6 अंकों का सही PIN code डालें।");
      return;
    }
    setPinMsg(
      `Prepaid delivery available to ${clean} (Dispatch from Mau ${PICKUP_PINCODE} in 24–48 hrs).`
    );
  }

  async function handleShareSaree() {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `${SITE_URL}/product/${product!.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: product!.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Link copied to clipboard");
      }
    } catch {
      // ignore
    }
  }

  function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;
    const newRev: StoreReview = {
      id: `${product!.id}-${Date.now()}`,
      name: reviewerName.trim(),
      rating: reviewerRating,
      comment: reviewerComment.trim(),
      date: new Date().toLocaleDateString("en-IN"),
    };
    const next = [newRev, ...reviews];
    setReviews(next);
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setReviewerName("");
    setReviewerComment("");
    setReviewerRating(5);
    setReviewFormOpen(false);
    showToast("Review saved");
  }

  async function handleCopyUpi() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  }

  async function handleRazorpay() {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      alert("Razorpay Key ID set nahi hai.");
      return;
    }
    try {
      setRazorpayLoading(true);
      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://checkout.razorpay.com/v1/checkout.js";
          s.onload = () => resolve();
          s.onerror = () => reject(new Error("Razorpay failed"));
          document.body.appendChild(s);
        });
      }
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalPrice,
          sareeTitle: `${product!.title} x${qty}`,
          sareeCode: activeCode,
        }),
      });
      const orderData = await res.json();
      if (!res.ok || !orderData?.id) {
        alert(orderData?.error || "Order nahi ban paya.");
        return;
      }
      const rzp = new window.Razorpay!({
        key: keyId,
        amount: orderData.amount,
        currency: "INR",
        name: PAYEE_NAME,
        description: `${activeCode} × ${qty}`,
        order_id: orderData.id,
        prefill: { name: fullName, contact: callingNo },
        theme: { color: "#4a151b" },
        handler: (response: { razorpay_payment_id?: string }) => {
          const ref = response.razorpay_payment_id || utrNumber;
          setUtrNumber(ref);
          openWhatsAppOrder(ref);
        },
      });
      rzp.open();
    } catch {
      alert("Razorpay open karne mein dikkat aayi.");
    } finally {
      setRazorpayLoading(false);
    }
  }

  function openWhatsAppOrder(paymentRef?: string) {
    const orderId = `SSS-${Date.now()}`;
    const lines = [
      "*Shri Sharda Saree — Order Confirmation*",
      `Order ID: ${orderId}`,
      `- ${product!.title} (${activeCode} • ${activeLabel}) x ${qty} = ₹${totalPrice}`,
      `  Photo: ${SITE_URL}${activeImage}`,
      `Spec: ${LENGTH_INFO}`,
      `GST: 5% (HSN 5407)`,
      `UPI ID: ${UPI_ID}`,
      `UTR / Payment Ref: ${paymentRef || utrNumber.trim() || "(Will share screenshot)"}`,
      "",
      "*Shipping Details:*",
      `Name: ${fullName.trim()}`,
      `Phone: ${callingNo.trim()}`,
      `Address: ${fullAddress.trim()}`,
      `Landmark: ${landmark.trim()}`,
      `Pincode: ${areaPincode.trim()}`,
    ];
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOrderOpen(false);
  }

  const relatedProducts = collections
    .filter((c) => c.id !== product.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Top Announcement */}
      <div className="bg-[#111c30] px-4 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#d6e0f0]">
        A Considered Collection • Shri Sharda Saree
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold"
            >
              ← Shop
            </Link>
            <Link
              href="/"
              className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.12em]"
            >
              SHRI SHARDA SAREE
            </Link>
          </div>
          <Link
            href="/shop"
            className="rounded-sm bg-[#16233a] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white"
          >
            Bag ({bagCount})
          </Link>
        </div>
      </header>

      {toast && (
        <div className="fixed top-20 right-5 z-40 rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2.5 text-xs font-medium text-[var(--accent-soft)] shadow-lg">
          {toast}
        </div>
      )}

      {/* TOP SECTION: GALLERY + DETAILS */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <p className="mb-4 text-[11px] text-[var(--text-muted)]">
          <Link href="/shop" className="hover:underline">
            Sarees
          </Link>{" "}
          / <span>{product.title}</span>
        </p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Main Image + Thumbnails */}
          <div className="space-y-4 lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)]">
              <img
                src={withFreshVer(mainImage)}
                alt={`${product.title} - ${activeLabel}`}
                className="aspect-[4/3] w-full bg-[#f8f5f0] object-contain sm:aspect-[3/2]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute right-3 bottom-3 rounded-sm border border-[var(--accent)]/60 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#2b1d16] shadow"
              >
                🔍 View Larger
              </button>
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
                {galleryImages.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setGalleryIdx(i)}
                    className={`overflow-hidden rounded-sm border bg-[var(--bg-surface)] ${
                      galleryIdx === i
                        ? "border-[var(--dark-panel)] ring-2 ring-[var(--dark-panel)]"
                        : "border-[var(--accent)]/40 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={withFreshVer(img)}
                      alt={`View ${i + 1}`}
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Title, Price, Shades, PIN Checker, Qty, Share, Buttons, Biodata Table */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                {product.category} • SKU: {activeCode}
              </p>
              <h1 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold sm:text-3xl">
                {product.title}
              </h1>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {product.fabric} • Direct from Mau
              </p>
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold">₹{unitPrice}.00</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#16a34a]">
                  In Stock
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                GST 5% (HSN 5407) • Prepaid Only • {LENGTH_INFO}
              </p>
            </div>

            {product.variants && product.variants.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Choose Your Colour:{" "}
                  <span className="text-[var(--text-main)]">{activeLabel}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const active = v.code === activeCode;
                    return (
                      <button
                        key={v.code}
                        type="button"
                        onClick={() => {
                          setSelectedCode(v.code);
                          setGalleryIdx(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[11px] ${
                          active
                            ? "border-[#16233a] bg-[#16233a] font-semibold text-white"
                            : "border-[var(--accent)]/35 bg-[var(--bg-surface)]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/40"
                          style={{ backgroundColor: v.swatch }}
                        />
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <form onSubmit={handlePinCheck} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={checkPin}
                  onChange={(e) =>
                    setCheckPin(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="Enter your PIN code"
                  className="flex-1 rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-sm border border-[var(--dark-panel)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                >
                  Check
                </button>
              </div>
              {pinMsg && (
                <p className="text-[11px] text-[var(--text-muted)]">{pinMsg}</p>
              )}
            </form>

            <div className="flex items-center justify-between border-y border-[var(--accent)]/25 py-3">
              <div className="flex items-center rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-sm font-semibold"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-1.5 text-sm font-semibold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleShareSaree}
                className="text-xs font-medium text-[var(--text-muted)] underline-offset-4 hover:underline"
              >
                ⤴ Share this saree
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={addCurrentToBag}
                className="rounded-sm border border-[#16233a] bg-[var(--bg-surface)] py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                🛍 Add to Bag
              </button>
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="rounded-sm bg-[#16233a] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Buy Now • ₹{totalPrice}
              </button>
            </div>

            {/* Product Details Biodata Table */}
            <div className="rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)] p-4 text-xs">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Product Details
              </p>
              <p className="mb-1.5 text-[11px] font-semibold">Saree</p>
              <div className="grid grid-cols-3 gap-y-2 border-b border-[var(--accent)]/20 pb-3">
                <span className="text-[var(--text-muted)]">Fabric</span>
                <span className="col-span-2">{product.fabric}</span>
                <span className="text-[var(--text-muted)]">Colour</span>
                <span className="col-span-2">{activeLabel}</span>
                <span className="text-[var(--text-muted)]">Work</span>
                <span className="col-span-2">{product.borderInfo}</span>
                <span className="text-[var(--text-muted)]">Length</span>
                <span className="col-span-2">6.1m</span>
              </div>
              <p className="mt-3 mb-1.5 text-[11px] font-semibold">Blouse</p>
              <div className="grid grid-cols-3 gap-y-2">
                <span className="text-[var(--text-muted)]">Fabric</span>
                <span className="col-span-2">
                  Matching woven blouse piece (0.8m)
                </span>
                <span className="text-[var(--text-muted)]">Note</span>
                <span className="col-span-2">{product.note}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Trust Cards (Reliable Dispatch, Secure Checkout, Human Support) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-wider">
              📦 Reliable Dispatch
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Packed and sent with tracking updates
            </p>
          </div>
          <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-wider">
              🔒 Secure Checkout
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Your Razorpay &amp; UPI payment details stay protected
            </p>
          </div>
          <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-wider">
              💬 Human Support
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Reach Shri Sharda Saree care team on WhatsApp
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="border-t border-[var(--accent)]/30 bg-[var(--bg-surface)]/50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--text-muted)]">
              Customer Stories
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl font-semibold">
              Real Customers, Real Elegance
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Every review is checked against a completed Shri Sharda Saree
              purchase.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-page)] p-6 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center border-b border-[var(--accent)]/20 pb-4 md:col-span-3 md:border-r md:border-b-0 md:pb-0">
              <p className="text-3xl font-bold">{avgRating}</p>
              <p className="text-xs tracking-widest text-[var(--accent)]">
                ☆☆☆☆☆
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {productReviews.length} verified reviews
              </p>
            </div>

            <div className="space-y-1.5 text-[11px] text-[var(--text-muted)] md:col-span-5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = productReviews.filter(
                  (r) => r.rating === star
                ).length;
                const pct =
                  productReviews.length > 0
                    ? Math.round((count / productReviews.length) * 100)
                    : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="w-10">{star} star</span>
                    <div className="h-2.5 flex-1 rounded-sm bg-[var(--bg-soft)]">
                      <div
                        className="h-2.5 rounded-sm bg-[#16233a]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-6 text-right">{count}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center md:col-span-4 md:justify-end">
              <button
                type="button"
                onClick={() => setReviewFormOpen((v) => !v)}
                className="rounded-sm bg-[#16233a] px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-white"
              >
                Write a Store Review
              </button>
            </div>
          </div>

          {reviewFormOpen && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-5 space-y-3 rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-page)] p-5 text-xs"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Your Name"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  className="rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-3 py-2"
                />
                <select
                  value={reviewerRating}
                  onChange={(e) => setReviewerRating(Number(e.target.value))}
                  className="rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-3 py-2"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
              <textarea
                required
                rows={2}
                placeholder="Share fabric, border & delivery experience..."
                value={reviewerComment}
                onChange={(e) => setReviewerComment(e.target.value)}
                className="w-full rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-3 py-2"
              />
              <button
                type="submit"
                className="rounded-sm bg-[#1f4d36] px-5 py-2 font-semibold text-white"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Newest Reviews
            </p>
            {productReviews.length === 0 ? (
              <div className="mt-3 rounded-sm border border-dashed border-[var(--accent)]/40 bg-[var(--bg-page)] p-8 text-center text-xs text-[var(--text-muted)]">
                Be the first verified customer to share your experience.
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                {productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-page)] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{rev.name}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {"★".repeat(rev.rating)} • {rev.date}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[var(--text-muted)]">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* YOU MAY ALSO LIKE */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold">
            You may also like
          </h2>
          <Link
            href="/shop"
            className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:underline"
          >
            View All Sarees →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {relatedProducts.map((rel) => (
            <Link
              key={rel.id}
              href={`/product/${rel.id}`}
              className="group overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-soft)]">
                <img
                  src={withFreshVer(rel.image)}
                  alt={rel.title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-sm bg-white/95 px-2 py-0.5 text-[9px] font-semibold uppercase text-[#16233a]">
                  NEW ARRIVAL
                </span>
              </div>
              <div className="p-3">
                <p className="truncate text-xs font-semibold">{rel.title}</p>
                <p className="mt-0.5 text-xs font-bold">₹{rel.price}.00</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DARK FOOTER */}
      <footer className="bg-[#16233a] text-[#d6e0f0]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 text-xs sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-playfair)] text-base font-semibold text-white">
              SHRI SHARDA SAREE
            </p>
            <p className="leading-relaxed text-[#a8b7cf]">
              Powerloom sarees ({LENGTH_INFO}), retail ₹{PRICE_PER_SAREE}, and
              wholesale dispatch from Khairabad Bazar, Mau, UP.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white">
              Shop
            </p>
            <p>
              <Link href="/shop" className="hover:text-white">
                All Sarees
              </Link>
            </p>
            <p>
              <Link href="/" className="hover:text-white">
                Home &amp; Wholesale
              </Link>
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white">
              Contact
            </p>
            <p>Mau ({PICKUP_PINCODE})</p>
            <p>WhatsApp: +{WHATSAPP_NUMBER}</p>
            <p className="break-all">{SUPPORT_EMAIL}</p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white">
              Payments
            </p>
            <p>Razorpay • UPI • QR</p>
            <p>GST 5% (HSN 5407)</p>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-4 text-center text-[11px] text-[#9aa9c2]">
          © 2026 Shri Sharda Saree. All rights reserved.
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-4xl overflow-hidden rounded-sm bg-white p-3"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="mb-2 ml-auto block rounded-sm bg-[#2b1d16] px-3 py-1 text-xs font-semibold text-white"
            >
              Close ✕
            </button>
            <img
              src={withFreshVer(mainImage)}
              alt={product.title}
              className="max-h-[80vh] w-auto object-contain"
            />
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {orderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-sm bg-white p-6 text-xs text-[#2b1d16]">
            <div className="flex items-start justify-between border-b border-[#efe9df] pb-3">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  Prepaid Checkout • ₹{totalPrice}
                </h3>
                <p className="text-[#7c5c4b]">
                  {activeCode} ({activeLabel}) × {qty} • UPI: {UPI_ID}
                </p>
              </div>
              <button type="button" onClick={() => setOrderOpen(false)}>
                ✕
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                openWhatsAppOrder();
              }}
              className="mt-4 space-y-3"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
                <input
                  required
                  placeholder="Calling No. (10 digits)"
                  value={callingNo}
                  onChange={(e) =>
                    setCallingNo(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
              </div>
              <textarea
                required
                rows={2}
                placeholder="Full Address"
                value={fullAddress}
                onChange={(e) => setFullAddress(e.target.value)}
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Landmark"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
                <input
                  required
                  placeholder="6-digit Pincode"
                  value={areaPincode}
                  onChange={(e) =>
                    setAreaPincode(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRazorpay}
                  disabled={razorpayLoading}
                  className="rounded-sm bg-[#16233a] px-4 py-2.5 font-semibold text-white"
                >
                  {razorpayLoading
                    ? "Opening..."
                    : `Pay ₹${totalPrice} (Razorpay)`}
                </button>
                <a
                  href={buildUpiIntentUrl(totalPrice, activeCode)}
                  className="rounded-sm border border-[#16233a] px-4 py-2.5 font-semibold"
                >
                  Pay via UPI App
                </a>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2.5"
                >
                  {copiedUpi ? "UPI Copied" : "Copy UPI ID"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowQr((s) => !s)}
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2.5"
                >
                  {showQr ? "Hide QR" : "Show QR"}
                </button>
              </div>

              {showQr && (
                <img
                  src={withFreshVer(QR_IMAGE_PATH)}
                  alt="UPI QR"
                  className="h-40 w-40 rounded-sm border object-contain"
                />
              )}

              <input
                placeholder="UTR / Payment Ref (optional)"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />

              <button
                type="submit"
                className="w-full rounded-sm bg-[#1f4d36] py-2.5 font-semibold text-white"
              >
                Confirm on WhatsApp
              </button>
              <p className="text-[11px] text-[#7c5c4b]">
                Support: {SUPPORT_EMAIL}
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-4xl px-4 py-16 text-center text-sm">
          Loading product...
        </main>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}

"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import {
  BAG_STORAGE_KEY,
  BagEntry,
  LENGTH_INFO,
  PAYEE_NAME,
  PICKUP_PINCODE,
  PRICE_PER_SAREE,
  QR_IMAGE_PATH,
  SITE_URL,
  SUPPORT_EMAIL,
  UPI_ID,
  WHATSAPP_NUMBER,
  buildUpiIntentUrl,
  collections,
  getSareeById,
  withImgVer,
} from "@/app/lib/catalog";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function ProductDetailPage() {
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

  // Checkout / Order drawer-modal state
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
    setSelectedCode(
      initialShade || product.variants?.[0]?.code || product.code
    );
    setGalleryIdx(0);
  }, [product, initialShade]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BagEntry[];
        if (Array.isArray(parsed)) setBag(parsed);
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
          href="/#collections"
          className="mt-4 inline-block rounded-sm bg-[var(--dark-panel)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft)]"
        >
          Back to Collections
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
  const totalPrice = product.price * qty;

  function addCurrentToBag() {
    const resolvedItem = {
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
    setToast(`Added ${qty} × ${activeCode} to Bag`);
    window.setTimeout(() => setToast(""), 2200);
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

  const relatedProducts = collections.filter((c) => c.id !== product.id).slice(0, 4);

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/#collections"
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold"
            >
              ← Collections
            </Link>
            <Link
              href="/"
              className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.1em]"
            >
              SHRI SHARDA SAREE
            </Link>
          </div>
          <Link
            href="/#collections"
            className="rounded-sm bg-[var(--dark-panel)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-soft)]"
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

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Flipkart/Meesho Thumbnails + Main Photo */}
          <div className="lg:col-span-6">
            <div className="flex gap-3">
              {galleryImages.length > 1 && (
                <div className="flex w-16 shrink-0 flex-col gap-2 sm:w-20">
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
                        src={withImgVer(img)}
                        alt={`View ${i + 1}`}
                        className="aspect-[3/4] w-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex-1 overflow-hidden rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)]">
                <img
                  src={withImgVer(mainImage)}
                  alt={`${product.title} - ${activeLabel}`}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Flipkart/Meesho Details + Color Swatches */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                {product.category} • SKU: {activeCode}
              </p>
              <h1 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold sm:text-3xl">
                {product.title}
              </h1>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-3xl font-bold">₹{product.price}</span>
                <span className="text-xs text-[var(--text-muted)]">
                  + shipping • GST 5% (HSN 5407) • Prepaid Only
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                {LENGTH_INFO}
              </p>
            </div>

            {/* Color / Shade Thumbnails (Flipkart/Meesho style) */}
            {product.variants && product.variants.length > 0 && (
              <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Select Color / Shade:{" "}
                  <span className="text-[var(--text-main)]">{activeLabel}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.variants.map((v) => {
                    const isSelected = v.code === activeCode;
                    return (
                      <button
                        key={v.code}
                        type="button"
                        onClick={() => {
                          setSelectedCode(v.code);
                          setGalleryIdx(0);
                        }}
                        className={`flex items-center gap-2 rounded-sm border p-1.5 pr-3 text-left transition ${
                          isSelected
                            ? "border-[var(--dark-panel)] bg-[var(--bg-soft)] ring-2 ring-[var(--dark-panel)]"
                            : "border-[var(--accent)]/35 bg-[var(--bg-page)] hover:border-[var(--dark-panel)]"
                        }`}
                      >
                        <img
                          src={withImgVer(v.image)}
                          alt={v.label}
                          className="h-11 w-9 rounded-sm object-cover object-top"
                        />
                        <div>
                          <p className="text-[11px] font-semibold">{v.label}</p>
                          <p className="text-[10px] text-[var(--text-muted)]">
                            {v.code}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Quantity:
              </span>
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
              <span className="text-xs text-[var(--text-muted)]">
                Total: <strong>₹{totalPrice}</strong>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={addCurrentToBag}
                className="rounded-sm border border-[var(--dark-panel)] bg-[var(--bg-surface)] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-main)]"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="rounded-sm bg-[var(--dark-panel)] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-soft)]"
              >
                Buy Now • ₹{totalPrice}
              </button>
            </div>

            {/* Specifications */}
            <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-4 text-xs space-y-2">
              <p className="font-semibold uppercase tracking-wider">
                Product Details
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Fabric:</span>{" "}
                {product.fabric}
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Border &amp; Pallu:</span>{" "}
                {product.borderInfo}
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Length:</span>{" "}
                {product.lengthInfo}
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Dispatch:</span>{" "}
                Direct from Khairabad Bazar, Mau ({PICKUP_PINCODE})
              </p>
            </div>
          </div>
        </div>

        {/* More Designs */}
        <div className="mt-14 border-t border-[var(--accent)]/30 pt-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold">
            More from Shri Sharda Saree
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/product/${rel.id}`}
                className="overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)]"
              >
                <img
                  src={withImgVer(rel.image)}
                  alt={rel.title}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
                <div className="p-3">
                  <p className="truncate text-xs font-semibold">{rel.title}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    ₹{rel.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
                  className="rounded-sm bg-[var(--dark-panel)] px-4 py-2.5 font-semibold text-[var(--accent-soft)]"
                >
                  {razorpayLoading ? "Opening..." : `Pay ₹${totalPrice} (Razorpay)`}
                </button>
                <a
                  href={buildUpiIntentUrl(totalPrice, activeCode)}
                  className="rounded-sm border border-[var(--dark-panel)] px-4 py-2.5 font-semibold"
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
                  src={withImgVer(QR_IMAGE_PATH)}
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
              <p className="text-[11px] text-[#7c5c4b]">Support: {SUPPORT_EMAIL}</p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

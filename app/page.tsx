"use client";

import React, { useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

const WHATSAPP_NUMBER = "919236760668";
const SITE_URL = "https://shrishardasaree.com";
const PRICE_PER_SAREE = 699;
const UPI_ID = "9236069089.ibz@icici";
const PAYEE_NAME = "Shri Sharda Saree";
const SUPPORT_EMAIL = "shrishardasareefizr@gmail.com";
const QR_IMAGE_PATH = "/saree/qr.png";

const heroBanners = [
  {
    src: "/saree/banner-new.png",
    alt: "Layer 1 — Shri Sharda Saree Power Loom & Boutique Banner",
    kicker: "DIRECT POWER LOOM UNIT • KHAIRABAD BAZAR, MAU",
    title: "Quiet luxury, woven in Mau",
    subtitle: `Prepaid retail at flat ₹${PRICE_PER_SAREE} (shipping charges apply) with Razorpay & UPI, plus bulk B2B dispatch.`,
  },
  {
    src: "/saree/banner_New -1.jpg",
    alt: "Layer 2 — Tissue Cotton Saree Collection",
    kicker: "NEW LOOM ARRIVAL • 6 SHADES AVAILABLE",
    title: "Tissue Cotton & Boutique Sets",
    subtitle:
      "Fresh powerloom weaves crafted for everyday grace, prepaid dispatch, and B2B wholesale sets.",
  },
  {
    src: "/saree/power-loom-1.jpeg",
    alt: "Layer 3 — Powerloom Daily Wear",
    kicker: "POWERLOOM EDIT",
    title: "Everyday Loom Classics",
    subtitle:
      "Balanced border symmetry and comfortable 5.5m drape with blouse piece.",
  },
  {
    src: "/saree/kashmiri-linen.jpeg",
    alt: "Layer 4 — Kashmiri Linen Saree",
    kicker: "KASHMIRI LINEN",
    title: "Soft Linen, Clean Lines",
    subtitle:
      "Lightweight texture suited for year-round wear and boutique shelves.",
  },
  {
    src: "/saree/Maroon_Silk_Saree.jpg",
    alt: "Layer 5 — Banarasi Silk Saree",
    kicker: "BANARASI SILK",
    title: "Festive Weaves & Pallu",
    subtitle:
      "Traditional motifs for gatherings, celebrations, and reseller catalogs.",
  },
  {
    src: "/saree/Silk-saree.jpeg",
    alt: "Layer 6 — Cotton Silk Saree",
    kicker: "COTTON SILK • SKU 1133",
    title: "Subtle Sheen, Easy Drape",
    subtitle: "Blended weave that holds pleats neatly from morning to evening.",
  },
  {
    src: "/saree/banner-new.png",
    alt: "Layer 7 — Wholesale & B2B Sets",
    kicker: "WHOLESALE / B2B",
    title: "Direct Lot & Shade Quotes",
    subtitle: "Assorted sets and transport/courier dispatch straight from Mau.",
  },
  {
    src: "/saree/banner_New -1.jpg",
    alt: "Layer 8 — Prepaid Checkout",
    kicker: "PREPAID ONLY",
    title: "Razorpay, UPI & QR Ready",
    subtitle:
      "No COD; shipping charges apply as per location and parcel weight.",
  },
];

type SareeVariant = {
  code: string;
  label: string;
  image: string;
};

type SareeItem = {
  id: string;
  code: string;
  category: "Powerloom" | "Kashmiri Linen" | "Banarasi Silk" | "Cotton Silk";
  badge: string;
  title: string;
  price: number;
  lengthInfo: string;
  fabric: string;
  borderInfo: string;
  note: string;
  image: string;
  variants?: SareeVariant[];
};

type CustomerOrderForm = {
  fullName: string;
  fullAddress: string;
  landmark: string;
  areaPincode: string;
  callingNo: string;
  alternativeNo: string;
  utrNumber: string;
  isReselling: boolean;
  resellFinalPrice: string;
};

type WholesaleForm = {
  buyerName: string;
  businessName: string;
  cityPincode: string;
  phone: string;
  quantitySets: string;
  notes: string;
};

type PolicyKey = "privacy" | "shipping" | "terms" | null;

const emptyOrderForm: CustomerOrderForm = {
  fullName: "",
  fullAddress: "",
  landmark: "",
  areaPincode: "",
  callingNo: "",
  alternativeNo: "",
  utrNumber: "",
  isReselling: false,
  resellFinalPrice: "",
};

const emptyWholesaleForm: WholesaleForm = {
  buyerName: "",
  businessName: "",
  cityPincode: "",
  phone: "",
  quantitySets: "10–25 sarees (Assorted shades)",
  notes: "",
};

const cardAccent: Record<string, { badge: string; button: string }> = {
  "1133-E": {
    badge: "border border-[#dfd5c5] bg-[#f7f5f0]/95 text-[#2b1d16]",
    button: "bg-[#2b1d16] hover:bg-[#3d291f] text-[#f5e6d3]",
  },
  "1133-F": {
    badge: "border border-[#dfd5c5] bg-[#f7f5f0]/95 text-[#2b1d16]",
    button: "bg-[#2b1d16] hover:bg-[#3d291f] text-[#f5e6d3]",
  },
};

const b2bFeatureCards = [
  {
    title: "MOQ & Set Options",
    desc: "Assorted color sets and volume slabs quoted on WhatsApp based on quantity.",
    boxClass: "border-[#5a3f32] bg-[#36251c]",
    titleClass: "text-[#f5e6d3]",
  },
  {
    title: "Custom Shade Weaving",
    desc: "Border, pallu, and shade coordination for boutiques and repeat B2B buyers.",
    boxClass: "border-[#5a3f32] bg-[#36251c]",
    titleClass: "text-[#f5e6d3]",
  },
  {
    title: "Transport & Courier",
    desc: "Single-piece courier for retail; transport/parcel dispatch for bulk orders (shipping charges apply).",
    boxClass: "border-[#5a3f32] bg-[#36251c]",
    titleClass: "text-[#f5e6d3]",
  },
  {
    title: "Prepaid UPI & Razorpay",
    desc: "Direct UPI checkout, Razorpay popup, optional QR code, and reseller billing.",
    boxClass: "border-[#5a3f32] bg-[#36251c]",
    titleClass: "text-[#f5e6d3]",
  },
];

const sku1133Variants: SareeVariant[] = [
  {
    code: "1133-A",
    label: "Rose & Peach",
    image: "/saree/cs-1133-rose-peach.jpg",
  },
  {
    code: "1133-B",
    label: "Sky & Rust",
    image: "/saree/cs-1133-sky-rust.jpg",
  },
  {
    code: "1133-C",
    label: "Mustard & Rose",
    image: "/saree/cs-1133-mustard-rose.jpg",
  },
  {
    code: "1133-D",
    label: "Rust & Sky",
    image: "/saree/cs-1133-rust-sky.jpg",
  },
  {
    code: "1133-E",
    label: "Pista & Rose",
    image: "/saree/cs-1133-pista-rose.jpg",
  },
  {
    code: "1133-F",
    label: "Berry & Pista",
    image: "/saree/cs-1133-berry-pista.jpg",
  },
];

const collections: SareeItem[] = [
  {
    id: "powerloom-saree",
    code: "SSS-PL-699",
    category: "Powerloom",
    badge: "Powerloom",
    title: "Powerloom Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: "5.5m + Blouse Piece",
    fabric: "Durable powerloom weave",
    borderInfo: "Defined border and balanced pallu pattern",
    note: "Reliable choice for daily wear and regular boutique stock",
    image: "/saree/power-loom-1.jpeg",
  },
  {
    id: "kashmiri-linen-saree",
    code: "SSS-KL-699",
    category: "Kashmiri Linen",
    badge: "Kashmiri Linen",
    title: "Kashmiri Linen Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: "5.5m + Blouse Piece",
    fabric: "Lightweight and comfortable linen texture",
    borderInfo: "Clean border and classic pallu stripes",
    note: "Soft feel suited for year-round comfort and easy styling",
    image: "/saree/kashmiri-linen.jpeg",
  },
  {
    id: "banarasi-silk-saree",
    code: "SSS-BS-699",
    category: "Banarasi Silk",
    badge: "Banarasi Silk",
    title: "Banarasi Silk Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: "5.5m + Blouse Piece",
    fabric: "Rich Banarasi silk weave",
    borderInfo: "Traditional border and ornate pallu motif",
    note: "Classic pick for festive gatherings and special occasions",
    image: "/saree/Maroon_Silk_Saree.jpg",
  },
  {
    id: "cotton-silk-saree",
    code: "SSS-CS-699",
    category: "Cotton Silk",
    badge: "Cotton Silk",
    title: "Cotton Silk Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: "5.5m + Blouse Piece",
    fabric: "Soft cotton-silk blended weave",
    borderInfo: "Neat border and refined pallu finish",
    note: "Easy drape with subtle sheen for everyday elegance",
    image: "/saree/Silk-saree.jpeg",
  },
  {
    id: "cs-1133-set",
    code: "1133-A",
    category: "Cotton Silk",
    badge: "SKU 1133 • 6 Shades",
    title: "Cotton Silk — SKU 1133",
    price: PRICE_PER_SAREE,
    lengthInfo: "5.5m + Blouse Piece",
    fabric: "Soft cotton-silk weave with subtle motifs",
    borderInfo: "Zari border with pallu & tassels",
    note: "6 shades available inside — click to select your color before ordering",
    image: sku1133Variants[0].image,
    variants: sku1133Variants,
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

const policyContent: Record<
  Exclude<PolicyKey, null>,
  {
    title: string;
    updated: string;
    sections: Array<{ heading: string; points: string[] }>;
  }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: December 24, 2026",
    sections: [
      {
        heading: "Overview",
        points: [
          "Shri Sharda Saree (shrishardasaree.com) operates retail and wholesale inquiries from Khairabad Bazar, Mau, UP.",
          "Details shared for UPI/Razorpay verification, courier dispatch, or B2B quotes are used only to fulfill your request.",
        ],
      },
      {
        heading: "Contact & Support",
        points: ["WhatsApp: +91 92367 60668", "Email: " + SUPPORT_EMAIL],
      },
    ],
  },
  shipping: {
    title: "Shipping Policy",
    updated: "Last updated: December 24, 2026",
    sections: [
      {
        heading: "Prepaid Dispatch & Shipping Charges",
        points: [
          "Only prepaid orders are accepted (Cash On Delivery is not available).",
          "Shipping charges apply based on delivery location and parcel weight.",
          "Single-piece retail orders dispatch via courier in 3 to 5 days after payment confirmation.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Last updated: December 24, 2026",
    sections: [
      {
        heading: "Pricing & Shades",
        points: [
          "Retail sarees are listed at flat ₹699 per saree (shipping charges extra).",
          "Wholesale rates are quoted on WhatsApp based on quantity, design code, and shade availability.",
        ],
      },
    ],
  },
};

function buildUpiIntentUrl(amount: number, noteText: string) {
  return (
    "upi://pay?pa=" +
    encodeURIComponent(UPI_ID) +
    "&pn=" +
    encodeURIComponent(PAYEE_NAME) +
    "&am=" +
    encodeURIComponent(String(amount)) +
    "&cu=INR&tn=" +
    encodeURIComponent(noteText)
  );
}

function buildRetailWhatsAppUrl(item?: SareeItem, form?: CustomerOrderForm) {
  const f = form ?? emptyOrderForm;
  const lines = item
    ? [
        "*Shri Sharda Saree — Retail Order*",
        "Selected Saree: " + item.title + " (" + item.code + ")",
        "Length: " + item.lengthInfo,
        "Price: ₹" + item.price + " (Shipping Charges Extra)",
        "Saree Photo: " + SITE_URL + item.image,
        "UPI ID: " + UPI_ID,
        "UTR / Payment Ref : " +
          (f.utrNumber.trim() || "(Will share screenshot)"),
        ...(f.isReselling
          ? [
              "Reselling Order: YES",
              "Final Price to Collect: ₹" +
                (f.resellFinalPrice.trim() || String(item.price)),
            ]
          : []),
        "",
        "• Prepaid Only — Cash On Delivery Not Available ❌",
        "• Shipping charges apply as per location",
        "Delivery in 3 to 5 days via courier",
        "",
        "*Shipping Details:*",
        "Full Name : " + f.fullName.trim(),
        "Full Address : " + f.fullAddress.trim(),
        "Landmark : " + f.landmark.trim(),
        "Area Pincode : " + f.areaPincode.trim(),
        "Calling No. : " + f.callingNo.trim(),
        "Alternative Mo. No. : " + f.alternativeNo.trim(),
      ]
    : [
        "*Shri Sharda Saree Atelier*",
        "Inquiry For: Saree Collection (Flat ₹" +
          PRICE_PER_SAREE +
          " / Saree, Shipping Extra)",
        "Email: " + SUPPORT_EMAIL,
        "UPI ID: " + UPI_ID,
      ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
  );
}

function buildWholesaleWhatsAppUrl(
  item?: SareeItem | null,
  form?: WholesaleForm
) {
  const f = form ?? emptyWholesaleForm;
  const lines = [
    "*Shri Sharda Saree — Wholesale / B2B Inquiry*",
    "Design: " +
      (item ? item.title + " (" + item.code + ")" : "All Loom Categories"),
    "Quantity / Sets: " + f.quantitySets.trim(),
    "Buyer Name: " + f.buyerName.trim(),
    "Shop / Firm: " + f.businessName.trim(),
    "City & Pincode: " + f.cityPincode.trim(),
    "Phone: " + f.phone.trim(),
    ...(f.notes.trim() ? ["Notes / Shades: " + f.notes.trim()] : []),
    "Unit: Power Loom Direct (Khairabad Bazar, Mau)",
  ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
  );
}

export default function HomePage() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewSaree, setQuickViewSaree] = useState<SareeItem | null>(null);
  const [selectedVariantCode, setSelectedVariantCode] = useState<string | null>(
    null
  );

  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(
    null
  );
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  const [wholesaleItem, setWholesaleItem] = useState<SareeItem | null | "ALL">(
    null
  );
  const [wholesaleForm, setWholesaleForm] =
    useState<WholesaleForm>(emptyWholesaleForm);

  const [openPolicy, setOpenPolicy] = useState<PolicyKey>(null);

  useEffect(() => {
    if (pauseBanner || heroBanners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const visibleItems = collections.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesVariant = item.variants?.some(
      (v) =>
        v.code.toLowerCase().includes(q) || v.label.toLowerCase().includes(q)
    );
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      Boolean(matchesVariant);
    return matchesCategory && matchesSearch;
  });

  function openQuickView(item: SareeItem) {
    setQuickViewSaree(item);
    setSelectedVariantCode(item.variants?.[0]?.code ?? null);
  }

  function resolveItemWithVariant(item: SareeItem): SareeItem {
    if (!item.variants?.length) return item;
    const chosen =
      item.variants.find((v) => v.code === selectedVariantCode) ??
      item.variants[0];
    return {
      ...item,
      code: chosen.code,
      title: `Cotton Silk — ${chosen.label}`,
      image: chosen.image,
    };
  }

  function openOrderModal(item: SareeItem) {
    const finalItem = resolveItemWithVariant(item);
    setQuickViewSaree(null);
    setActiveOrderSaree(finalItem);
    setOrderForm(emptyOrderForm);
    setCopiedUpi(false);
    setShowQr(false);
    setRazorpayLoading(false);
  }

  function openWholesaleModal(item: SareeItem | "ALL") {
    const finalItem = item === "ALL" ? "ALL" : resolveItemWithVariant(item);
    setQuickViewSaree(null);
    setWholesaleItem(finalItem);
    setWholesaleForm(emptyWholesaleForm);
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

  async function handleRazorpayPayment(item: SareeItem) {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      alert("Razorpay Key ID set nahi hai. Vercel mein Redeploy karein.");
      return;
    }

    try {
      setRazorpayLoading(true);

      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Razorpay script failed"));
          document.body.appendChild(script);
        });
      }

      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: item.price,
          sareeTitle: item.title,
          sareeCode: item.code,
        }),
      });

      const orderData = await res.json();
      if (!res.ok || !orderData?.id) {
        alert(orderData?.error || "Razorpay order nahi ban paya.");
        return;
      }

      const rzp = new window.Razorpay!({
        key: keyId,
        amount: orderData.amount,
        currency: "INR",
        name: PAYEE_NAME,
        description: `${item.title} (${item.code})`,
        order_id: orderData.id,
        prefill: {
          name: orderForm.fullName,
          contact: orderForm.callingNo,
        },
        theme: { color: "#12100f" },
        handler: (response: { razorpay_payment_id?: string }) => {
          const updatedForm = {
            ...orderForm,
            utrNumber: response.razorpay_payment_id || orderForm.utrNumber,
          };
          setOrderForm(updatedForm);
          const url = buildRetailWhatsAppUrl(item, updatedForm);
          window.open(url, "_blank", "noopener,noreferrer");
          setActiveOrderSaree(null);
        },
      });

      rzp.open();
    } catch {
      alert("Razorpay checkout open karne mein dikkat aayi.");
    } finally {
      setRazorpayLoading(false);
    }
  }

  function handleRetailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeOrderSaree) return;
    const url = buildRetailWhatsAppUrl(activeOrderSaree, orderForm);
    window.open(url, "_blank", "noopener,noreferrer");
    setActiveOrderSaree(null);
  }

  function handleWholesaleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const item = wholesaleItem && wholesaleItem !== "ALL" ? wholesaleItem : null;
    const url = buildWholesaleWhatsAppUrl(item, wholesaleForm);
    window.open(url, "_blank", "noopener,noreferrer");
    setWholesaleItem(null);
  }

  const currentBanner = heroBanners[activeBanner];
  const activeQuickVariant =
    quickViewSaree?.variants?.find((v) => v.code === selectedVariantCode) ??
    quickViewSaree?.variants?.[0] ??
    null;

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#2b1d16]">
      <div className="bg-[#2b1d16] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.26em] text-[#ede3d8]">
        DIRECT FROM LOOM &nbsp;•&nbsp; RETAIL ₹{PRICE_PER_SAREE} &nbsp;•&nbsp;
        PREPAID ONLY &nbsp;•&nbsp; MAU, UP
      </div>

      <header className="sticky top-0 z-20 border-b border-[#e6dfd3] bg-[#f7f5f0]/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-4 sm:px-8">
          <nav className="hidden items-center gap-6 text-[12px] font-medium tracking-[0.08em] text-[#5c463b] md:flex">
            <a href="#collections" className="transition hover:text-[#2b1d16]">
              Collections
            </a>
            <a
              href="#wholesale-b2b"
              className="transition hover:text-[#2b1d16]"
            >
              Wholesale
            </a>
            <a href="#our-craft" className="transition hover:text-[#2b1d16]">
              Our Loom
            </a>
          </nav>

          <div className="col-span-2 md:col-span-1 md:text-center">
            <a
              href="#"
              className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-[0.14em] text-[#2b1d16] sm:text-2xl"
            >
              SHRI SHARDA SAREE
            </a>
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#7c5c4b]">
              SAREE ATELIER • MAU
            </p>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => openWholesaleModal("ALL")}
              className="rounded-sm border border-[#2b1d16]/30 bg-transparent px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2b1d16] transition hover:border-[#2b1d16] hover:bg-[#2b1d16] hover:text-[#f5e6d3]"
            >
              B2B Quote
            </button>
          </div>
        </div>
      </header>

      <section className="relative w-full overflow-hidden bg-[#2b1d16]">
        <div
          className="relative w-full"
          onMouseEnter={() => setPauseBanner(true)}
          onMouseLeave={() => setPauseBanner(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeBanner * 100}%)` }}
          >
            {heroBanners.map((banner, i) => (
              <div
                key={`${banner.src}-${i}`}
                className="relative h-[470px] w-full shrink-0 sm:h-[560px] lg:h-[600px]"
              >
                <img
                  src={banner.src}
                  alt={banner.alt}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1f140f]/85 via-[#2b1d16]/45 to-transparent" />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-14 sm:justify-center sm:px-12 sm:pb-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#e8d3b9]">
              {currentBanner.kicker}
            </p>
            <h1 className="mt-3 max-w-xl font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.12] text-white sm:text-6xl">
              {currentBanner.title}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#ede3d8] sm:text-base">
              {currentBanner.subtitle}
            </p>

            <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="rounded-sm bg-[#f7f5f0] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2b1d16] transition hover:bg-[#ece3d5]"
              >
                Shop Retail • ₹{PRICE_PER_SAREE}
              </a>
              <button
                type="button"
                onClick={() => openWholesaleModal("ALL")}
                className="rounded-sm border border-[#f5e6d3]/65 bg-transparent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f5e6d3] transition hover:border-[#f5e6d3] hover:bg-[#2b1d16]/40"
              >
                Wholesale / B2B
              </button>
            </div>
          </div>

          <div className="absolute right-0 bottom-5 left-0 z-10 flex items-center justify-center gap-2">
            {heroBanners.map((banner, index) => (
              <button
                key={`${banner.src}-dot-${index}`}
                type="button"
                onClick={() => setActiveBanner(index)}
                aria-label={`Banner ${index + 1}`}
                className={
                  index === activeBanner
                    ? "h-1.5 w-8 rounded-full bg-[#f5e6d3] transition-all"
                    : "h-1.5 w-1.5 rounded-full bg-[#f5e6d3]/45 transition-all hover:bg-[#f5e6d3]/80"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#e6dfd3] bg-[#fbf9f5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#e6dfd3] sm:grid-cols-4">
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#2b1d16]">
              Prepaid only
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c5c4b]">
              Razorpay, UPI &amp; QR checkout
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#2b1d16]">
              Shipping charges apply
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c5c4b]">
              Courier / parcel extra by location
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#2b1d16]">
              Loom QC verified
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c5c4b]">
              Border, pallu &amp; shade checked
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#2b1d16]">
              100% Authentic loom
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c5c4b]">
              Direct from Khairabad Bazar, Mau
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-16 pb-6 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#8c7362]">
          — The Edit —
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#2b1d16] sm:text-5xl">
          Dressed for every moment
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5c463b]">
          From everyday powerloom drapes to festive silk weaves — curated pieces
          at flat ₹{PRICE_PER_SAREE} with prepaid dispatch and bulk B2B sets.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { label: "Powerloom Daily", src: "/saree/power-loom-1.jpeg" },
            { label: "Cotton Silk 1133", src: "/saree/cs-1133-rose-peach.jpg" },
            { label: "Kashmiri Linen", src: "/saree/kashmiri-linen.jpeg" },
          ].map((card) => (
            <a
              key={card.label}
              href="#collections"
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#e6dfd3] bg-white transition hover:border-[#b89f82]"
            >
              <img
                src={card.src}
                alt={card.label}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f140f]/75 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 font-[family-name:var(--font-playfair)] text-base font-medium text-[#f5e6d3]">
                {card.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        id="collections"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#e6dfd3] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8c7362]">
              Curated Selection
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#2b1d16] sm:text-4xl">
              Shop by weave
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saree or code (e.g. 1133)..."
              className="rounded-sm border border-[#dfd5c5] bg-white px-3.5 py-2 text-xs text-[#2b1d16] placeholder:text-[#9c8273] focus:border-[#2b1d16] focus:outline-none"
            />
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
                        ? "rounded-sm bg-[#2b1d16] px-4 py-2 text-xs font-medium tracking-wide text-[#f5e6d3] transition"
                        : "rounded-sm border border-[#dfd5c5] bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-[#5c463b] transition hover:border-[#2b1d16]"
                    }
                  >
                    {filterLabels[option]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="rounded-sm border border-[#e6dfd3] bg-white p-10 text-center text-sm text-[#5c463b]">
            No sarees matched &ldquo;{searchQuery}&rdquo;. Try another keyword
            or click{" "}
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="font-semibold text-[#2b1d16] underline"
            >
              Show All
            </button>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => {
              const accent = cardAccent[item.code] ?? {
                badge: "border border-[#dfd5c5] bg-[#f7f5f0]/95 text-[#2b1d16]",
                button: "bg-[#2b1d16] hover:bg-[#3d291f] text-[#f5e6d3]",
              };

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-sm border border-[#e6dfd3] bg-white transition duration-300 hover:border-[#b89f82]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openQuickView(item)}
                      className="relative block aspect-[3/4] w-full overflow-hidden bg-[#f4f1ea] text-left"
                      aria-label={`Quick view ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-sm px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] ${accent.badge}`}
                      >
                        {item.badge}
                      </span>
                      <span className="absolute right-3 bottom-3 rounded-sm border border-[#f5e6d3]/30 bg-[#1f140f]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#f5e6d3] opacity-0 transition group-hover:opacity-100">
                        {item.variants?.length ? "6 Shades" : "Quick View"}
                      </span>
                    </button>

                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#2b1d16]">
                          {item.title}
                        </h3>
                        <span className="shrink-0 text-sm font-semibold text-[#2b1d16]">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[#8c7362]">
                        {item.variants?.length
                          ? `${item.variants.length} Colors • ${item.lengthInfo}`
                          : `${item.code} • ${item.lengthInfo}`}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#5c463b]">
                        {item.fabric}. {item.borderInfo}.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-[#ece6da] bg-[#fbf9f5] p-4">
                    <button
                      type="button"
                      onClick={() =>
                        item.variants?.length
                          ? openQuickView(item)
                          : openOrderModal(item)
                      }
                      className={`block w-full rounded-sm px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.16em] transition ${accent.button}`}
                    >
                      {item.variants?.length
                        ? `Select Color (6) • ₹${item.price}`
                        : `Order on WhatsApp • ₹${item.price}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => openWholesaleModal(item)}
                      className="block w-full px-2 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#6d5344] underline-offset-4 transition hover:text-[#2b1d16] hover:underline"
                    >
                      Ask Wholesale Rate (B2B)
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section
        id="our-craft"
        className="border-y border-[#e6dfd3] bg-[#2b1d16] text-[#ede3d8]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#cbb8a6]">
              Heritage &amp; Loom
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Woven honestly at our powerloom unit in Mau
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d9c8b4]">
              Every saree is checked for border symmetry, pallu finish, and true
              shade accuracy before it leaves Khairabad Bazar. Whether you buy a
              single piece for your wardrobe or bulk sets for your boutique, you
              receive direct loom pricing without middlemen.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openWholesaleModal("ALL")}
                className="rounded-sm bg-[#f7f5f0] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2b1d16] transition hover:bg-[#ece3d5]"
              >
                Request Bulk Rate Card
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-[#cbb8a6]/50 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f5e6d3] transition hover:border-[#f5e6d3] hover:bg-[#3d291f]"
              >
                WhatsApp Loom Desk
              </a>
            </div>
          </div>

          <div
            id="wholesale-b2b"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {b2bFeatureCards.map((card) => (
              <div
                key={card.title}
                className={`rounded-sm border p-5 ${card.boxClass}`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.14em] ${card.titleClass}`}
                >
                  {card.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#e6d7c6]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2a2523] bg-[#12100f] text-[#ede3d8]">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2a2523] pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                Need help choosing a saree or wholesale lot?
              </p>
              <p className="mt-1 text-xs text-[#b8a99a]">
                Message us on WhatsApp or pay directly via Razorpay for instant
                dispatch.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
              >
                Chat on WhatsApp
              </a>
              <a
                href="#collections"
                className="rounded-sm bg-[#f7f5f0] px-4 py-2 text-xs font-semibold text-[#12100f] transition hover:bg-[#e8e2d7]"
              >
                Razorpay
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 text-xs sm:grid-cols-4">
            <div>
              <p className="font-semibold uppercase tracking-wider text-white">
                SHRI SHARDA SAREE
              </p>
              <p className="mt-2 leading-relaxed text-[#b8a99a]">
                Powerloom sarees, retail ₹{PRICE_PER_SAREE}, and B2B wholesale
                dispatch from Khairabad Bazar, Mau, UP.
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-white">
                Shop
              </p>
              <ul className="mt-2 space-y-1.5 text-[#b8a99a]">
                <li>
                  <a href="#collections" className="hover:text-white">
                    Retail ₹{PRICE_PER_SAREE}
                  </a>
                </li>
                <li>
                  <a href="#wholesale-b2b" className="hover:text-white">
                    Wholesale / B2B
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal("ALL")}
                    className="hover:text-white"
                  >
                    Bulk Rate Card
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-white">
                Help
              </p>
              <ul className="mt-2 space-y-1.5 text-[#b8a99a]">
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("shipping")}
                    className="hover:text-white"
                  >
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("privacy")}
                    className="hover:text-white"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("terms")}
                    className="hover:text-white"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-white">
                Contact
              </p>
              <ul className="mt-2 space-y-1.5 text-[#b8a99a]">
                <li>Khairabad Bazar, Mau, UP</li>
                <li>WhatsApp: +91 92367 60668</li>
                <li>{SUPPORT_EMAIL}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#2a2523] pt-6 text-[11px] text-[#9c8d7f] sm:flex-row">
            <p>© 2026 Shri Sharda Saree. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="uppercase tracking-wider">Secure Checkout</span>
              <span className="rounded-sm bg-white px-2 py-0.5 font-semibold text-[#12100f]">
                Razorpay
              </span>
              <span className="rounded-sm border border-[#3a3431] px-2 py-0.5 text-[#ede3d8]">
                UPI
              </span>
              <span className="rounded-sm border border-[#3a3431] px-2 py-0.5 text-[#ede3d8]">
                VISA
              </span>
            </div>
          </div>
        </div>
      </footer>

      {quickViewSaree && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#2b1d16]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-sm border border-[#dfd5c5] bg-[#f7f5f0] shadow-2xl sm:grid-cols-2">
            <div className="bg-[#f4f1ea]">
              <img
                src={activeQuickVariant?.image ?? quickViewSaree.image}
                alt={
                  activeQuickVariant
                    ? `${quickViewSaree.title} — ${activeQuickVariant.label}`
                    : quickViewSaree.title
                }
                className="h-full max-h-[480px] w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-sm border border-[#b89f82] bg-[#f7f5f0] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#2b1d16]">
                    {activeQuickVariant
                      ? `${activeQuickVariant.code} • ${activeQuickVariant.label}`
                      : quickViewSaree.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewSaree(null)}
                    className="rounded-sm border border-[#cbb8a6] bg-white px-2.5 py-1 text-xs font-semibold text-[#2b1d16]"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#2b1d16]">
                  {activeQuickVariant
                    ? `Cotton Silk — ${activeQuickVariant.label}`
                    : quickViewSaree.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#7c5c4b]">
                  {activeQuickVariant?.code ?? quickViewSaree.code} •{" "}
                  {quickViewSaree.lengthInfo}
                </p>
                <p className="mt-3 text-xl font-bold text-[#2b1d16]">
                  ₹{quickViewSaree.price}{" "}
                  <span className="text-xs font-normal text-[#7c5c4b]">
                    (Prepaid • Shipping Extra)
                  </span>
                </p>

                {quickViewSaree.variants?.length ? (
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c463b]">
                      Select Color ({quickViewSaree.variants.length} Shades)
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {quickViewSaree.variants.map((variant) => {
                        const isSelected =
                          variant.code === activeQuickVariant?.code;
                        return (
                          <button
                            key={variant.code}
                            type="button"
                            onClick={() => setSelectedVariantCode(variant.code)}
                            className={
                              isSelected
                                ? "flex items-center gap-2 rounded-sm border-2 border-[#2b1d16] bg-white p-1.5 text-left text-[10px] font-semibold text-[#2b1d16]"
                                : "flex items-center gap-2 rounded-sm border border-[#dfd5c5] bg-white p-1.5 text-left text-[10px] text-[#5c463b] hover:border-[#2b1d16]"
                            }
                          >
                            <img
                              src={variant.image}
                              alt={variant.label}
                              className="h-9 w-8 shrink-0 rounded-xs object-cover object-top"
                            />
                            <span className="leading-tight">
                              <span className="block font-mono font-bold">
                                {variant.code}
                              </span>
                              <span className="line-clamp-1">
                                {variant.label}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="mt-4 space-y-2 border-t border-[#e5dfd3] pt-4 text-xs leading-relaxed text-[#4a3429]">
                  <p>
                    <strong>Fabric:</strong> {quickViewSaree.fabric}
                  </p>
                  <p>
                    <strong>Border &amp; Pallu:</strong>{" "}
                    {quickViewSaree.borderInfo}
                  </p>
                  <p>
                    <strong>Note:</strong> {quickViewSaree.note}
                  </p>
                  <p>
                    <strong>Dispatch:</strong> 3–5 days pan-India via courier
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openOrderModal(quickViewSaree)}
                  className="block w-full rounded-sm bg-[#2b1d16] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5e6d3] hover:bg-[#3d291f]"
                >
                  Buy Now / Razorpay • ₹{quickViewSaree.price}
                </button>
                <button
                  type="button"
                  onClick={() => openWholesaleModal(quickViewSaree)}
                  className="block w-full rounded-sm border border-[#4a3429] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2b1d16] hover:bg-[#f4f1ea]"
                >
                  Ask Wholesale Rate (B2B)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeOrderSaree && (
        <div
          id="checkout"
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#2b1d16]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#dfd5c5] bg-[#f7f5f0] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#e5dfd3] pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeOrderSaree.image}
                  alt={activeOrderSaree.title}
                  className="h-16 w-14 shrink-0 rounded-sm border border-[#dfd5c5] bg-white object-cover object-top"
                />
                <div>
                  <span className="inline-block rounded-sm bg-[#2b1d16] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f5e6d3]">
                    Prepaid Retail • {activeOrderSaree.code}
                  </span>
                  <h4 className="mt-1 font-[family-name:var(--font-playfair)] text-lg font-bold text-[#2b1d16]">
                    {activeOrderSaree.title}
                  </h4>
                  <p className="text-sm font-semibold text-[#4a3429]">
                    Price: ₹{activeOrderSaree.price} (Shipping charges apply)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveOrderSaree(null)}
                className="rounded-sm border border-[#cbb8a6] bg-white px-2.5 py-1 text-xs font-semibold text-[#2b1d16]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 rounded-sm border border-[#dfd5c5] bg-white p-4 text-xs text-[#2b1d16]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#2b1d16]">
                    Pay Online — Razorpay &amp; UPI (₹{activeOrderSaree.price})
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#4a3429]">
                    UPI ID: {UPI_ID}
                  </p>
                  <p className="mt-1 text-[11px] text-[#7c5c4b]">
                    Prepaid Only (No COD) • Shipping charges extra by location
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRazorpayPayment(activeOrderSaree)}
                    disabled={razorpayLoading}
                    className="rounded-sm bg-[#2b1d16] px-3 py-1.5 text-[11px] font-semibold text-[#f5e6d3] hover:bg-[#3d291f] disabled:opacity-60"
                  >
                    {razorpayLoading ? "Opening..." : "Pay with Razorpay"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="rounded-sm border border-[#4a3429] bg-[#f7f5f0] px-2.5 py-1.5 text-[11px] font-semibold text-[#2b1d16]"
                  >
                    {copiedUpi ? "Copied ✓" : "Copy UPI ID"}
                  </button>
                  <a
                    href={buildUpiIntentUrl(
                      activeOrderSaree.price,
                      activeOrderSaree.title
                    )}
                    className="rounded-sm border border-[#2b1d16] px-3 py-1.5 text-[11px] font-semibold text-[#2b1d16]"
                  >
                    Pay via UPI App
                  </a>
                </div>
              </div>

              <div className="mt-3 border-t border-[#ece6da] pt-3">
                <button
                  type="button"
                  onClick={() => setShowQr((prev) => !prev)}
                  className="rounded-sm bg-[#3d291f] px-3.5 py-1.5 text-[11px] font-semibold text-[#f5e6d3] transition hover:bg-[#2b1d16]"
                >
                  {showQr ? "Hide QR Code" : "View QR Code"}
                </button>
                <span className="ml-2 text-[11px] text-[#5c463b]">
                  Optional — click to view &amp; scan with any UPI app
                </span>

                {showQr && (
                  <div className="mt-3 flex flex-col items-center rounded-sm border border-[#dfd5c5] bg-[#f7f5f0] p-3.5">
                    <img
                      src={QR_IMAGE_PATH}
                      alt="ICICI Bank UPI QR Code — Shri Sharda Saree"
                      className="h-52 w-52 rounded-sm object-contain"
                    />
                    <p className="mt-2 text-center text-[11px] font-semibold text-[#2b1d16]">
                      SHRI SHARDA SAREE • Pay ₹{activeOrderSaree.price}
                    </p>
                    <p className="mt-0.5 text-center text-[10px] text-[#5c463b]">
                      Scan using GPay, PhonePe, Paytm, or BHIM
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 rounded-sm border border-[#e5dfd3] bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#2b1d16]">
                    Reselling the order?
                  </p>
                  <p className="text-[11px] text-[#5c463b]">
                    Click Yes to add Final Price for your customer
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOrderForm({
                        ...orderForm,
                        isReselling: false,
                        resellFinalPrice: "",
                      })
                    }
                    className={
                      !orderForm.isReselling
                        ? "rounded-sm bg-[#2b1d16] px-3.5 py-1 text-xs font-semibold text-[#f5e6d3]"
                        : "rounded-sm border border-[#cbb8a6] bg-[#f7f5f0] px-3.5 py-1 text-xs font-semibold text-[#4a3429]"
                    }
                  >
                    No
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOrderForm({ ...orderForm, isReselling: true })
                    }
                    className={
                      orderForm.isReselling
                        ? "rounded-sm bg-[#2b1d16] px-3.5 py-1 text-xs font-semibold text-[#f5e6d3]"
                        : "rounded-sm border border-[#cbb8a6] bg-[#f7f5f0] px-3.5 py-1 text-xs font-semibold text-[#4a3429]"
                    }
                  >
                    Yes
                  </button>
                </div>
              </div>
              {orderForm.isReselling && (
                <input
                  type="text"
                  value={orderForm.resellFinalPrice}
                  onChange={(e) =>
                    setOrderForm({
                      ...orderForm,
                      resellFinalPrice: e.target.value,
                    })
                  }
                  placeholder="Enter Final Price to show on bill (e.g. 999)"
                  className="mt-2.5 w-full rounded-sm border border-[#cbb8a6] bg-[#f7f5f0] px-3 py-2 text-xs text-[#2b1d16]"
                />
              )}
            </div>

            <form onSubmit={handleRetailSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={orderForm.fullName}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, fullName: e.target.value })
                }
                placeholder="Full Name *"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <textarea
                rows={2}
                required
                value={orderForm.fullAddress}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, fullAddress: e.target.value })
                }
                placeholder="Full Address (House, street, city, state) *"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={orderForm.landmark}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, landmark: e.target.value })
                  }
                  placeholder="Landmark"
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
                <input
                  type="text"
                  required
                  value={orderForm.areaPincode}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, areaPincode: e.target.value })
                  }
                  placeholder="6-digit Pincode *"
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="tel"
                  required
                  value={orderForm.callingNo}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, callingNo: e.target.value })
                  }
                  placeholder="Calling No. *"
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
                <input
                  type="tel"
                  value={orderForm.alternativeNo}
                  onChange={(e) =>
                    setOrderForm({
                      ...orderForm,
                      alternativeNo: e.target.value,
                    })
                  }
                  placeholder="Alternative Mo. No."
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
              </div>
              <input
                type="text"
                value={orderForm.utrNumber}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, utrNumber: e.target.value })
                }
                placeholder="UPI UTR / Razorpay Payment ID (Optional)"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <button
                type="submit"
                className="w-full rounded-sm bg-[#2b1d16] px-4 py-3 text-xs font-semibold uppercase tracking-widest text-[#f5e6d3] hover:bg-[#3d291f]"
              >
                Place Order on WhatsApp • ₹{activeOrderSaree.price}
              </button>
            </form>
          </div>
        </div>
      )}

      {wholesaleItem && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#2b1d16]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-sm border border-[#dfd5c5] bg-[#f7f5f0] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#e5dfd3] pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7c5c4b]">
                  B2B / Bulk Inquiry
                </p>
                <h4 className="mt-0.5 font-[family-name:var(--font-playfair)] text-xl font-bold text-[#2b1d16]">
                  {wholesaleItem === "ALL"
                    ? "All Loom Categories — Wholesale"
                    : `${wholesaleItem.title} (${wholesaleItem.code})`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setWholesaleItem(null)}
                className="rounded-sm border border-[#cbb8a6] bg-white px-2.5 py-1 text-xs text-[#2b1d16]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleWholesaleSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={wholesaleForm.buyerName}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    buyerName: e.target.value,
                  })
                }
                placeholder="Your Name *"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <input
                type="text"
                required
                value={wholesaleForm.businessName}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    businessName: e.target.value,
                  })
                }
                placeholder="Shop / Boutique / Firm Name *"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={wholesaleForm.cityPincode}
                  onChange={(e) =>
                    setWholesaleForm({
                      ...wholesaleForm,
                      cityPincode: e.target.value,
                    })
                  }
                  placeholder="City & Pincode *"
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
                <input
                  type="tel"
                  required
                  value={wholesaleForm.phone}
                  onChange={(e) =>
                    setWholesaleForm({ ...wholesaleForm, phone: e.target.value })
                  }
                  placeholder="WhatsApp / Calling No. *"
                  className="rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
              </div>
              <input
                type="text"
                required
                value={wholesaleForm.quantitySets}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    quantitySets: e.target.value,
                  })
                }
                placeholder="Quantity / Sets (e.g. 25 sarees)"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <textarea
                rows={2}
                value={wholesaleForm.notes}
                onChange={(e) =>
                  setWholesaleForm({ ...wholesaleForm, notes: e.target.value })
                }
                placeholder="Preferred shades, custom border/pallu, or transport note"
                className="w-full rounded-sm border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <button
                type="submit"
                className="w-full rounded-sm bg-[#2b1d16] px-4 py-3 text-xs font-semibold uppercase tracking-widest text-[#f5e6d3] hover:bg-[#3d291f]"
              >
                Send Wholesale Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {openPolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1d16]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#4a3429] bg-[#2b1d16] p-6 text-[#ede3d8] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#4a3429] pb-3">
              <div>
                <h4 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#f5e6d3]">
                  {policyContent[openPolicy].title}
                </h4>
                <p className="text-[11px] text-[#cbb8a6]">
                  {policyContent[openPolicy].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                className="rounded-sm border border-[#5a3f32] px-2.5 py-1 text-xs text-[#f5e6d3]"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {policyContent[openPolicy].sections.map((sec) => (
                <div key={sec.heading}>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#f5e6d3]">
                    {sec.heading}
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-[#cbb8a6]">
                    {sec.points.map((pt, i) => (
                      <li key={i}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

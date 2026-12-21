"use client";

import React, { useEffect, useState } from "react";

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
    alt: "Shri Sharda Saree Power Loom & Boutique Banner",
    kicker: "DIRECT POWER LOOM UNIT • KHAIRABAD BAZAR, MOHAMDABAD GOHNA (MAU)",
    title: `Retail ₹${PRICE_PER_SAREE} & Wholesale Sarees`,
    subtitle: `Buy single pieces at flat ₹${PRICE_PER_SAREE} with instant UPI checkout, or order sets and bulk quantities directly from our loom for boutiques and traders.`,
  },
  {
    src: "/saree/banner_New -1.jpg",
    alt: "Tissue Cotton Saree Collection — 6 Colors Available",
    kicker: "NEW LOOM ARRIVAL • 6 COLORS AVAILABLE",
    title: "Tissue Cotton & Boutique Sets",
    subtitle:
      "Fresh powerloom shades ready for retail dispatch and B2B wholesale set orders.",
  },
];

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
    updated: "Last updated: December 21, 2026",
    sections: [
      {
        heading: "Overview",
        points: [
          "Shri Sharda Saree (shrishardasaree.com) operates retail and wholesale inquiries from Khairabad Bazar, Mau, UP.",
          "Details shared for UPI verification, courier dispatch, or B2B quotes are used only to fulfill your request.",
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
    updated: "Last updated: December 21, 2026",
    sections: [
      {
        heading: "Retail & Bulk Dispatch",
        points: [
          "Single-piece retail orders dispatch via courier in 3 to 5 days after UPI confirmation (COD not available).",
          "Wholesale/B2B orders dispatch via courier or transport based on set quantity and destination.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Last updated: December 21, 2026",
    sections: [
      {
        heading: "Pricing & Shades",
        points: [
          "Retail sarees are listed at flat ₹699 per saree.",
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
        "Price: ₹" + item.price,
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
        "• Cash On Delivery Not Available ❌",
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
        "*Shri Sharda Saree*",
        "Inquiry For: Saree Collection (Flat ₹" + PRICE_PER_SAREE + " / Saree)",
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
  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(
    null
  );
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);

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
    }, 4500);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const visibleItems =
    selectedCategory === "All"
      ? collections
      : collections.filter((item) => item.category === selectedCategory);

  function openOrderModal(item: SareeItem) {
    setActiveOrderSaree(item);
    setOrderForm(emptyOrderForm);
    setCopiedUpi(false);
    setShowQr(false);
  }

  function openWholesaleModal(item: SareeItem | "ALL") {
    setWholesaleItem(item);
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

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#2b1d16]">
      {/* Announcement Bar */}
      <div className="bg-[#2b1d16] px-4 py-2 text-center text-[11px] font-medium tracking-[0.16em] text-[#ede3d8]">
        RETAIL ₹{PRICE_PER_SAREE} / SAREE &nbsp;/&nbsp; WHOLESALE &amp; B2B
        LOOM DISPATCH &nbsp;/&nbsp; KHAIRABAD BAZAR, MAU
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[#e5dfd3] bg-[#f7f5f0]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7c5c4b]">
              shrishardasaree.com • B2C &amp; B2B
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-[0.08em] text-[#2b1d16] sm:text-2xl">
              SHRI SHARDA SAREE
            </h1>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4a3429] md:flex">
            <a href="#collections" className="transition hover:text-[#2b1d16]">
              Collections
            </a>
            <a
              href="#wholesale-b2b"
              className="transition hover:text-[#2b1d16]"
            >
              Wholesale / B2B
            </a>
            <a href="#footer-info" className="transition hover:text-[#2b1d16]">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openWholesaleModal("ALL")}
            className="rounded-lg bg-[#2b1d16] px-4 py-2.5 text-sm font-semibold text-[#f5e6d3] shadow-sm transition hover:bg-[#3d291f]"
          >
            B2B Quote
          </button>
        </div>
      </header>

      {/* Auto-Scrolling Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-[#dfd5c5] bg-[#2b1d16] shadow-md"
          onMouseEnter={() => setPauseBanner(true)}
          onMouseLeave={() => setPauseBanner(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeBanner * 100}%)` }}
          >
            {heroBanners.map((banner) => (
              <div
                key={banner.src}
                className="relative h-[440px] w-full shrink-0 sm:h-[520px]"
              >
                <img
                  src={banner.src}
                  alt={banner.alt}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2b1d16]/85 via-[#2b1d16]/45 to-transparent" />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-6 sm:justify-center sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5e6d3]">
              {currentBanner.kicker}
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-playfair)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              {currentBanner.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#ede3d8] sm:text-base">
              {currentBanner.subtitle}
            </p>

            <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="rounded-md bg-[#f5e6d3] px-5 py-3 text-sm font-semibold text-[#2b1d16] shadow-sm transition hover:bg-[#e8d3b9]"
              >
                Shop Retail • ₹{PRICE_PER_SAREE}
              </a>
              <button
                type="button"
                onClick={() => openWholesaleModal("ALL")}
                className="rounded-md border border-[#f5e6d3]/75 bg-[#2b1d16]/60 px-5 py-3 text-sm font-semibold text-[#f5e6d3] backdrop-blur-xs transition hover:bg-[#3d291f]"
              >
                Wholesale / B2B Inquiry
              </button>
            </div>
          </div>

          {/* Prev / Next & Dots */}
          <button
            type="button"
            onClick={() =>
              setActiveBanner(
                (prev) => (prev - 1 + heroBanners.length) % heroBanners.length
              )
            }
            aria-label="Previous banner"
            className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full bg-[#2b1d16]/65 px-3 py-1.5 text-sm font-bold text-[#f5e6d3] hover:bg-[#2b1d16]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveBanner((prev) => (prev + 1) % heroBanners.length)
            }
            aria-label="Next banner"
            className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full bg-[#2b1d16]/65 px-3 py-1.5 text-sm font-bold text-[#f5e6d3] hover:bg-[#2b1d16]"
          >
            ›
          </button>

          <div className="absolute right-0 bottom-4 left-0 z-10 flex items-center justify-center gap-2">
            {heroBanners.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                onClick={() => setActiveBanner(index)}
                aria-label={`Banner ${index + 1}`}
                className={
                  index === activeBanner
                    ? "h-2.5 w-7 rounded-full bg-[#f5e6d3] transition-all"
                    : "h-2.5 w-2.5 rounded-full bg-[#f5e6d3]/45 transition-all hover:bg-[#f5e6d3]/80"
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section
        id="collections"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
      >
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5dfd3] pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7c5c4b]">
              Hybrid Catalog • B2C &amp; B2B
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#2b1d16]">
              Shop by category
            </h3>
            <p className="mt-1 text-sm text-[#5c463b]">
              Single-piece retail at ₹{PRICE_PER_SAREE} or set/bulk quotes on
              WhatsApp.
            </p>
          </div>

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
                      ? "rounded-full bg-[#2b1d16] px-4 py-1.5 text-xs font-semibold text-[#f5e6d3] shadow-xs transition"
                      : "rounded-full border border-[#d6c9b8] bg-white px-4 py-1.5 text-xs font-semibold text-[#4a3429] transition hover:border-[#2b1d16] hover:bg-[#f4f1ea]"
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
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#7c5c4b] hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f1ea]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-[#e5dfd3] bg-[#f7f5f0]/95 px-3 py-1 text-[11px] font-semibold text-[#2b1d16] shadow-xs">
                    {item.badge}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-[#2b1d16]/90 px-2.5 py-1 text-xs font-bold text-[#f5e6d3]">
                    ₹{item.price}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] text-[#7c5c4b]">
                        {item.code}
                      </p>
                      <h4 className="text-base font-bold leading-snug text-[#2b1d16]">
                        {item.title}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#e5dfd3] bg-[#f7f5f0] px-2 py-0.5 text-sm font-bold text-[#2b1d16]">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[#5c463b]">
                    Length: {item.lengthInfo} • Shades available
                  </p>
                  <p className="mt-1.5 text-xs text-[#4a3429]">
                    <strong className="font-semibold text-[#2b1d16]">
                      Weave:
                    </strong>{" "}
                    {item.fabric}
                  </p>
                  <p className="mt-1 text-xs text-[#4a3429]">
                    <strong className="font-semibold text-[#2b1d16]">
                      Border &amp; Pallu:
                    </strong>{" "}
                    {item.borderInfo}
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#ece6da] bg-[#fbf9f5] p-3.5">
                <button
                  type="button"
                  onClick={() => openOrderModal(item)}
                  className="block w-full rounded-lg bg-[#2b1d16] px-4 py-2.5 text-center text-xs font-semibold text-[#f5e6d3] shadow-xs transition hover:bg-[#3d291f]"
                >
                  Order on WhatsApp • ₹{item.price}
                </button>
                <button
                  type="button"
                  onClick={() => openWholesaleModal(item)}
                  className="block w-full rounded-lg border border-[#4a3429] bg-white px-4 py-2 text-center text-xs font-semibold text-[#2b1d16] transition hover:bg-[#f4f1ea]"
                >
                  Ask Wholesale Rate (B2B)
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wholesale & Manufacturing Section */}
      <section
        id="wholesale-b2b"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
      >
        <div className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#ece6da] pb-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7c5c4b]">
                Bulk &amp; Trader Desk
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#2b1d16]">
                Wholesale / B2B &amp; Power Loom Dispatch
              </h3>
              <p className="mt-1 text-sm text-[#5c463b]">
                Direct loom supply from Khairabad Bazar, Mohamdabad Gohna, Mau.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openWholesaleModal("ALL")}
              className="shrink-0 rounded-lg bg-[#2b1d16] px-5 py-3 text-sm font-semibold text-[#f5e6d3] transition hover:bg-[#3d291f]"
            >
              Request Bulk Rate Card
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#ece6da] bg-[#f7f5f0] p-4">
              <p className="text-sm font-bold text-[#2b1d16]">
                MOQ &amp; Set Options
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5c463b]">
                Assorted color sets and volume slabs quoted on WhatsApp based on
                quantity.
              </p>
            </div>
            <div className="rounded-2xl border border-[#ece6da] bg-[#f7f5f0] p-4">
              <p className="text-sm font-bold text-[#2b1d16]">
                Custom Shade Weaving
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5c463b]">
                Border, pallu, and shade coordination for boutiques and repeat
                B2B buyers.
              </p>
            </div>
            <div className="rounded-2xl border border-[#ece6da] bg-[#f7f5f0] p-4">
              <p className="text-sm font-bold text-[#2b1d16]">
                Transport &amp; Courier
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5c463b]">
                Single-piece courier for retail; transport/parcel dispatch for
                bulk orders.
              </p>
            </div>
            <div className="rounded-2xl border border-[#ece6da] bg-[#f7f5f0] p-4">
              <p className="text-sm font-bold text-[#2b1d16]">
                Retail ₹{PRICE_PER_SAREE} UPI Flow
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5c463b]">
                Direct UPI checkout with optional QR code and UTR capture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Retail Order + Optional QR + Reselling Checkout Modal */}
      {activeOrderSaree && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#2b1d16]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfd5c5] bg-[#f7f5f0] p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#e5dfd3] pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeOrderSaree.image}
                  alt={activeOrderSaree.title}
                  className="h-16 w-14 shrink-0 rounded-lg border border-[#dfd5c5] bg-white object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#3d291f] px-2.5 py-0.5 text-[11px] font-semibold text-[#f5e6d3]">
                    Retail • {activeOrderSaree.code}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-[#2b1d16]">
                    {activeOrderSaree.title}
                  </h4>
                  <p className="text-sm font-bold text-[#4a3429]">
                    Order Total: ₹{activeOrderSaree.price}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveOrderSaree(null)}
                className="rounded-lg border border-[#cbb8a6] bg-white px-2.5 py-1 text-xs font-semibold text-[#2b1d16]"
              >
                ✕
              </button>
            </div>

            {/* Pay Online / UPI + Optional View QR Code Box */}
            <div className="mt-4 rounded-xl border border-[#dfd5c5] bg-white p-4 text-xs text-[#2b1d16]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#2b1d16]">
                    Pay Online — UPI (₹{activeOrderSaree.price})
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#4a3429]">
                    UPI ID: {UPI_ID}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="rounded-lg border border-[#4a3429] bg-[#f7f5f0] px-2.5 py-1.5 text-[11px] font-semibold text-[#2b1d16]"
                  >
                    {copiedUpi ? "Copied ✓" : "Copy UPI ID"}
                  </button>
                  <a
                    href={buildUpiIntentUrl(
                      activeOrderSaree.price,
                      activeOrderSaree.title
                    )}
                    className="rounded-lg bg-[#2b1d16] px-3 py-1.5 text-[11px] font-semibold text-[#f5e6d3]"
                  >
                    Pay via UPI App
                  </a>
                </div>
              </div>

              {/* Optional Scan & Pay QR Toggle */}
              <div className="mt-3 border-t border-[#ece6da] pt-3">
                <button
                  type="button"
                  onClick={() => setShowQr((prev) => !prev)}
                  className="rounded-md bg-[#3d291f] px-3.5 py-1.5 text-[11px] font-semibold text-[#f5e6d3] shadow-xs transition hover:bg-[#2b1d16]"
                >
                  {showQr ? "Hide QR Code" : "View QR Code"}
                </button>
                <span className="ml-2 text-[11px] text-[#5c463b]">
                  Optional — click to view &amp; scan with any UPI app
                </span>

                {showQr && (
                  <div className="mt-3 flex flex-col items-center rounded-xl border border-[#dfd5c5] bg-[#f7f5f0] p-3.5">
                    <img
                      src={QR_IMAGE_PATH}
                      alt="ICICI Bank UPI QR Code — Shri Sharda Saree"
                      className="h-52 w-52 rounded-lg object-contain"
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

            {/* Reselling Option */}
            <div className="mt-3 rounded-xl border border-[#e5dfd3] bg-white p-3.5">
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
                        ? "rounded-full bg-[#2b1d16] px-3.5 py-1 text-xs font-semibold text-[#f5e6d3]"
                        : "rounded-full border border-[#cbb8a6] bg-[#f7f5f0] px-3.5 py-1 text-xs font-semibold text-[#4a3429]"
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
                        ? "rounded-full bg-[#2b1d16] px-3.5 py-1 text-xs font-semibold text-[#f5e6d3]"
                        : "rounded-full border border-[#cbb8a6] bg-[#f7f5f0] px-3.5 py-1 text-xs font-semibold text-[#4a3429]"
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
                  className="mt-2.5 w-full rounded-lg border border-[#cbb8a6] bg-[#f7f5f0] px-3 py-2 text-xs text-[#2b1d16]"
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
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <textarea
                rows={2}
                required
                value={orderForm.fullAddress}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, fullAddress: e.target.value })
                }
                placeholder="Full Address (House, street, city, state) *"
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={orderForm.landmark}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, landmark: e.target.value })
                  }
                  placeholder="Landmark"
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
                <input
                  type="text"
                  required
                  value={orderForm.areaPincode}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, areaPincode: e.target.value })
                  }
                  placeholder="6-digit Pincode *"
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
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
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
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
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
              </div>
              <input
                type="text"
                value={orderForm.utrNumber}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, utrNumber: e.target.value })
                }
                placeholder="UPI UTR / Transaction ID (Optional)"
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#2b1d16] px-4 py-2.5 text-sm font-semibold text-[#f5e6d3] hover:bg-[#3d291f]"
              >
                Place Order on WhatsApp • ₹{activeOrderSaree.price}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Wholesale / B2B Modal */}
      {wholesaleItem && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#2b1d16]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#dfd5c5] bg-[#f7f5f0] p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-[#e5dfd3] pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7c5c4b]">
                  B2B / Bulk Inquiry
                </p>
                <h4 className="text-lg font-bold text-[#2b1d16]">
                  {wholesaleItem === "ALL"
                    ? "All Loom Categories — Wholesale Rate"
                    : `${wholesaleItem.title} (${wholesaleItem.code})`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setWholesaleItem(null)}
                className="rounded-lg border border-[#cbb8a6] bg-white px-2.5 py-1 text-xs text-[#2b1d16]"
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
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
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
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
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
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
                />
                <input
                  type="tel"
                  required
                  value={wholesaleForm.phone}
                  onChange={(e) =>
                    setWholesaleForm({ ...wholesaleForm, phone: e.target.value })
                  }
                  placeholder="WhatsApp / Calling No. *"
                  className="rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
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
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <textarea
                rows={2}
                value={wholesaleForm.notes}
                onChange={(e) =>
                  setWholesaleForm({ ...wholesaleForm, notes: e.target.value })
                }
                placeholder="Preferred shades, custom border/pallu, or transport note"
                className="w-full rounded-lg border border-[#cbb8a6] bg-white px-3 py-2 text-sm text-[#2b1d16]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#2b1d16] px-4 py-2.5 text-sm font-semibold text-[#f5e6d3] hover:bg-[#3d291f]"
              >
                Send Wholesale Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Policy Modal */}
      {openPolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1d16]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#4a3429] bg-[#2b1d16] p-6 text-[#ede3d8] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#4a3429] pb-3">
              <div>
                <h4 className="text-lg font-bold text-[#f5e6d3]">
                  {policyContent[openPolicy].title}
                </h4>
                <p className="text-[11px] text-[#cbb8a6]">
                  {policyContent[openPolicy].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                className="rounded-lg border border-[#5a3f32] px-2.5 py-1 text-xs text-[#f5e6d3]"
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

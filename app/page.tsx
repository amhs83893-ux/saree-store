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
        points: [
          "WhatsApp: +91 92367 60668",
          "Email: " + SUPPORT_EMAIL,
        ],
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

function buildRetailWhatsAppUrl(
  item?: SareeItem,
  form?: CustomerOrderForm
) {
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

  const generalWhatsAppLink = buildRetailWhatsAppUrl();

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
    <main className="min-h-screen bg-[#fbf8f3] text-[#241715]">
      {/* Announcement Bar */}
      <div className="bg-[#241715] px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-[#f6ead9]">
        RETAIL ₹{PRICE_PER_SAREE} / SAREE &nbsp;/&nbsp; WHOLESALE &amp; B2B LOOM DISPATCH &nbsp;/&nbsp; KHAIRABAD BAZAR, MAU
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[#e5d4b7] bg-[#fffdf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9a6224]">
              shrishardasaree.com • B2C &amp; B2B
            </p>
            <h1 className="text-xl font-bold tracking-[0.12em] text-[#241715] sm:text-2xl">
              SHRI SHARDA SAREE
            </h1>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4e3832] md:flex">
            <a href="#collections" className="transition hover:text-[#5e1924]">
              Collections
            </a>
            <a href="#wholesale-b2b" className="transition hover:text-[#5e1924]">
              Wholesale / B2B
            </a>
            <a href="#footer-info" className="transition hover:text-[#5e1924]">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openWholesaleModal("ALL")}
            className="rounded-lg bg-[#5e1924] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#46111a]"
          >
            B2B Quote
          </button>
        </div>
      </header>

      {/* Auto-Scrolling Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-[#e3cfa8] bg-[#241715] shadow-md"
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
                <div className="absolute inset-0 bg-gradient-to-r from-[#160e0d]/92 via-[#160e0d]/65 to-transparent" />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-6 sm:justify-center sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e7cfa3]">
              {currentBanner.kicker}
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              {currentBanner.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#f2e6d5] sm:text-base">
              {currentBanner.subtitle}
            </p>

            <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="rounded-md bg-[#1b7a4b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#145e39]"
              >
                Shop Retail • ₹{PRICE_PER_SAREE}
              </a>
              <button
                type="button"
                onClick={() => openWholesaleModal("ALL")}
                className="rounded-md border border-white/80 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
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
            className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full bg-black/45 px-3 py-1.5 text-sm font-bold text-white hover:bg-black/70"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveBanner((prev) => (prev + 1) % heroBanners.length)
            }
            aria-label="Next banner"
            className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full bg-black/45 px-3 py-1.5 text-sm font-bold text-white hover:bg-black/70"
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
                    ? "h-2.5 w-7 rounded-full bg-[#e7cfa3] transition-all"
                    : "h-2.5 w-2.5 rounded-full bg-white/50 transition-all hover:bg-white/80"
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5d4b7] pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6224]">
              Hybrid Catalog • B2C &amp; B2B
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[#241715]">Shop by category</h3>
            <p className="mt-1 text-sm text-[#58423b]">
              Single-piece retail at ₹{PRICE_PER_SAREE} or set/bulk quotes on WhatsApp.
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
                    <div>
                      <p className="font-mono text-[10px] text-[#9a6224]">{item.code}</p>
                      <h4 className="text-base font-bold leading-snug text-[#241715]">
                        {item.title}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#e3cfa8] bg-[#fdf5e6] px-2 py-0.5 text-sm font-bold text-[#5e1924]">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[#5e1924]">
                    Length: {item.lengthInfo} • Shades available
                  </p>
                  <p className="mt-1.5 text-xs text-[#4e3832]">
                    <strong className="font-semibold text-[#241715]">Weave:</strong> {item.fabric}
                  </p>
                  <p className="mt-1 text-xs text-[#4e3832]">
                    <strong className="font-semibold text-[#241715]">Border &amp; Pallu:</strong>{" "}
                    {item.borderInfo}
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#efe2ce] bg-[#fffdf9] p-3.5">
                <button
                  type="button"
                  onClick={() => openOrderModal(item)}
                  className="block w-full rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-center text-xs font-semibold text-white shadow-xs transition hover:bg-[#145e39]"
                >
                  Order on WhatsApp • ₹{item.price}
                </button>
                <button
                  type="button"
                  onClick={() => openWholesaleModal(item)}
                  className="block w-full rounded-lg border border-[#9a6224] bg-[#fdf5e6] px-4 py-2 text-center text-xs font-semibold text-[#5e1924] transition hover:bg-[#f5e6cb]"
                >
                  Ask Wholesale Rate (B2B)
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wholesale & Manufacturing Section */}
      <section id="wholesale-b2b" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="rounded-3xl border border-[#e3cfa8] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#efe2ce] pb-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6224]">
                Bulk &amp; Trader Desk
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#241715]">
                Wholesale / B2B &amp; Power Loom Dispatch
              </h3>
              <p className="mt-1 text-sm text-[#58423b]">
                Direct loom supply from Khairabad Bazar, Mohamdabad Gohna, Mau.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openWholesaleModal("ALL")}
              className="shrink-0 rounded-lg bg-[#5e1924] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#46111a]"
            >
              Request Bulk Rate Card
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
              <p className="text-sm font-bold text-[#5e1924]">MOQ &amp; Set Options</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#58423b]">
                Assorted color sets and volume slabs quoted on WhatsApp based on quantity.
              </p>
            </div>
            <div className="rounded-2xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
              <p className="text-sm font-bold text-[#5e1924]">Custom Shade Weaving</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#58423b]">
                Border, pallu, and shade coordination for boutiques and repeat B2B buyers.
              </p>
            </div>
            <div className="rounded-2xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
              <p className="text-sm font-bold text-[#5e1924]">Transport &amp; Courier</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#58423b]">
                Single-piece courier for retail; transport/parcel dispatch for bulk orders.
              </p>
            </div>
            <div className="rounded-2xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
              <p className="text-sm font-bold text-[#5e1924]">Retail ₹{PRICE_PER_SAREE} UPI Flow</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#58423b]">
                Direct UPI checkout with optional QR code and UTR capture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Retail Order + Optional QR + Reselling Checkout Modal */}
      {activeOrderSaree && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#241715]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e3cfa8] bg-[#fffdf9] p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#efe2ce] pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeOrderSaree.image}
                  alt={activeOrderSaree.title}
                  className="h-16 w-14 shrink-0 rounded-lg border border-[#e3cfa8] bg-[#f4ece0] object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#fdf5e6] px-2.5 py-0.5 text-[11px] font-semibold text-[#7c4d16]">
                    Retail • {activeOrderSaree.code}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-[#241715]">
                    {activeOrderSaree.title}
                  </h4>
                  <p className="text-sm font-bold text-[#5e1924]">
                    Order Total: ₹{activeOrderSaree.price}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveOrderSaree(null)}
                className="rounded-lg border border-[#dcc5a5] px-2.5 py-1 text-xs font-semibold text-[#4e3832]"
              >
                ✕
              </button>
            </div>

            {/* Pay Online / UPI + Optional View QR Code Box */}
            <div className="mt-4 rounded-xl border border-[#dec392] bg-[#fdf5e6] p-4 text-xs text-[#241715]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#5e1924]">
                    Pay Online — UPI (₹{activeOrderSaree.price})
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold">
                    UPI ID: {UPI_ID}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="rounded-lg border border-[#9a6224] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#5e1924]"
                  >
                    {copiedUpi ? "Copied ✓" : "Copy UPI ID"}
                  </button>
                  <a
                    href={buildUpiIntentUrl(
                      activeOrderSaree.price,
                      activeOrderSaree.title
                    )}
                    className="rounded-lg bg-[#5e1924] px-3 py-1.5 text-[11px] font-semibold text-white"
                  >
                    Pay via UPI App
                  </a>
                </div>
              </div>

              {/* Optional Scan & Pay QR Toggle */}
              <div className="mt-3 border-t border-[#e7d4b3] pt-3">
                <button
                  type="button"
                  onClick={() => setShowQr((prev) => !prev)}
                  className="rounded-md bg-[#2563eb] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-xs transition hover:bg-[#1d4ed8]"
                >
                  {showQr ? "Hide QR Code" : "View QR Code"}
                </button>
                <span className="ml-2 text-[11px] text-[#58423b]">
                  Optional — click to view &amp; scan with any UPI app
                </span>

                {showQr && (
                  <div className="mt-3 flex flex-col items-center rounded-xl border border-[#dec392] bg-white p-3.5">
                    <img
                      src={QR_IMAGE_PATH}
                      alt="ICICI Bank UPI QR Code — Shri Sharda Saree"
                      className="h-52 w-52 rounded-lg object-contain"
                    />
                    <p className="mt-2 text-center text-[11px] font-semibold text-[#241715]">
                      SHRI SHARDA SAREE • Pay ₹{activeOrderSaree.price}
                    </p>
                    <p className="mt-0.5 text-center text-[10px] text-[#6b554d]">
                      Scan using GPay, PhonePe, Paytm, or BHIM
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Reselling Option */}
            <div className="mt-3 rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#241715]">
                    Reselling the order?
                  </p>
                  <p className="text-[11px] text-[#6b554d]">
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
                        ? "rounded-full bg-[#5e1924] px-3.5 py-1 text-xs font-semibold text-white"
                        : "rounded-full border border-[#d6be9b] bg-white px-3.5 py-1 text-xs font-semibold text-[#4e3832]"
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
                        ? "rounded-full bg-[#5e1924] px-3.5 py-1 text-xs font-semibold text-white"
                        : "rounded-full border border-[#d6be9b] bg-white px-3.5 py-1 text-xs font-semibold text-[#4e3832]"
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
                  className="mt-2.5 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-xs"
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
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                required
                value={orderForm.fullAddress}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, fullAddress: e.target.value })
                }
                placeholder="Full Address (House, street, city, state) *"
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={orderForm.landmark}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, landmark: e.target.value })
                  }
                  placeholder="Landmark"
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  value={orderForm.areaPincode}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, areaPincode: e.target.value })
                  }
                  placeholder="6-digit Pincode *"
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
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
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
                />
                <input
                  type="tel"
                  value={orderForm.alternativeNo}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, alternativeNo: e.target.value })
                  }
                  placeholder="Alternative Mo. No."
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
                />
              </div>
              <input
                type="text"
                value={orderForm.utrNumber}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, utrNumber: e.target.value })
                }
                placeholder="UPI UTR / Transaction ID (Optional)"
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#145e39]"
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
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#241715]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#e3cfa8] bg-[#fffdf9] p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-[#efe2ce] pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6224]">
                  B2B / Bulk Inquiry
                </p>
                <h4 className="text-lg font-bold text-[#241715]">
                  {wholesaleItem === "ALL"
                    ? "All Loom Categories — Wholesale Rate"
                    : `${wholesaleItem.title} (${wholesaleItem.code})`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setWholesaleItem(null)}
                className="rounded-lg border border-[#dcc5a5] px-2.5 py-1 text-xs"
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
                  setWholesaleForm({ ...wholesaleForm, buyerName: e.target.value })
                }
                placeholder="Your Name *"
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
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
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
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
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={wholesaleForm.phone}
                  onChange={(e) =>
                    setWholesaleForm({ ...wholesaleForm, phone: e.target.value })
                  }
                  placeholder="WhatsApp / Calling No. *"
                  className="rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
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
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={wholesaleForm.notes}
                onChange={(e) =>
                  setWholesaleForm({ ...wholesaleForm, notes: e.target.value })
                }
                placeholder="Preferred shades, custom border/pallu, or transport note"
                className="w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#5e1924] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#46111a]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241715]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#4a3733] bg-[#1d1413] p-6 text-[#f6ead9] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#3a2a27] pb-3">
              <div>
                <h4 className="text-lg font-bold text-[#e7cfa3]">
                  {policyContent[openPolicy].title}
                </h4>
                <p className="text-[11px] text-[#a79382]">
                  {policyContent[openPolicy].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                className="rounded-lg border border-[#4a3733] px-2.5 py-1 text-xs text-[#e7cfa3]"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {policyContent[openPolicy].sections.map((sec) => (
                <div key={sec.heading}>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#e7cfa3]">
                    {sec.heading}
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-[#d9c8b4]">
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

      {/* Dark Boutique Footer */}
      <footer
        id="footer-info"
        className="border-t border-[#3b2926] bg-[#160f0e] text-[#e7d9c6]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-2xl font-bold tracking-[0.18em] text-[#f5e7d0]">
                SHRI SHARDA SAREE
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#b9a695]">
                Power loom sarees, retail ₹{PRICE_PER_SAREE}, and wholesale B2B
                dispatch from Khairabad Bazar, Mau, UP.
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#d6b174]">
                UPI: {UPI_ID}
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a79382]">
                Shop
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-[#dfd0be]">
                <li>
                  <a href="#collections" className="hover:text-[#e7cfa3]">
                    Retail ₹{PRICE_PER_SAREE}
                  </a>
                </li>
                <li>
                  <a href="#wholesale-b2b" className="hover:text-[#e7cfa3]">
                    Wholesale / B2B
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal("ALL")}
                    className="hover:text-[#e7cfa3]"
                  >
                    Bulk Rate Card
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a79382]">
                Help
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-[#dfd0be]">
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("privacy")}
                    className="hover:text-[#e7cfa3]"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("shipping")}
                    className="hover:text-[#e7cfa3]"
                  >
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("terms")}
                    className="hover:text-[#e7cfa3]"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a79382]">
                Contact
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-[#dfd0be]">
                <li>Khairabad Bazar, Mau, UP</li>
                <li>WhatsApp: +91 92367 60668</li>
                <li>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="underline-offset-2 hover:text-[#e7cfa3] hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </li>
                <li>shrishardasaree.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2f211e] pt-6 text-xs text-[#9c8978] sm:flex-row sm:items-center">
            <p>© 2026 Shri Sharda Saree. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded border border-[#4a3733] bg-[#221715] px-3 py-1.5 text-[11px] font-medium text-[#f5e7d0]">
                India | ₹ INR
              </span>
              <span className="rounded border border-[#4a3733] bg-[#221715] px-2.5 py-1.5 text-[11px] font-semibold text-[#e7cfa3]">
                UPI
              </span>
              <span className="rounded border border-[#4a3733] bg-[#221715] px-2.5 py-1.5 text-[11px] font-semibold text-[#e7cfa3]">
                B2B LOOM
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={generalWhatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-5 bottom-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#0b2414] shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <span>Chat with us</span>
      </a>
    </main>
  );
}
"use client";

import React, { useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

interface FooterProps {
  amountInRupees?: number;
  productName?: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  onPaymentSuccess?: (paymentId: string, orderId: string) => void;
}

export default function Footer({
  amountInRupees = 699,
  productName = "Shri Sharda Saree Order",
  customerName = "",
  customerPhone = "",
  customerEmail = "shrishardasareefizr@gmail.com",
  onPaymentSuccess,
}: FooterProps) {
  const [isScriptReady, setIsScriptReady] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const openRazorpayCheckout = async () => {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      alert("Razorpay Key ID configurated nahi hai. Vercel mein NEXT_PUBLIC_RAZORPAY_KEY_ID check karein.");
      return;
    }

    if (!window.Razorpay) {
      alert("Razorpay checkout abhi load ho raha hai, ek second baad dobara click karein.");
      return;
    }

    try {
      setIsPaying(true);

      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountInRupees,
          currency: "INR",
          receipt: `sss_${Date.now()}`,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.id) {
        throw new Error(data?.error || "Razorpay order create nahi ho saka.");
      }

      const options = {
        key: keyId,
        amount: data.amount,
        currency: data.currency || "INR",
        name: "Shri Sharda Saree",
        description: productName,
        order_id: data.id,
        prefill: {
          name: customerName,
          contact: customerPhone,
          email: customerEmail,
        },
        notes: {
          location: "Khairabad Bazar, Mau, UP",
          store: "shrishardasaree.com",
        },
        theme: {
          color: "#184e77",
        },
        handler: function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
        }) {
          if (onPaymentSuccess) {
            onPaymentSuccess(response.razorpay_payment_id, response.razorpay_order_id);
          } else {
            alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Payment start karne mein error aaya.";
      alert(message);
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setIsScriptReady(true)}
      />

      <footer className="bg-[#0b1320] text-slate-200 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
          {/* Top CTA Banner */}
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
                className="px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium transition"
              >
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={openRazorpayCheckout}
                disabled={isPaying}
                className="px-4 py-2 rounded-md bg-white hover:bg-slate-100 text-[#0b1320] text-sm font-semibold transition disabled:opacity-60"
              >
                {isPaying ? "Opening Razorpay..." : "Pay with Razorpay"}
              </button>
            </div>
          </div>

          {/* 4-Column Links */}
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
                <li><a href="#retail" className="hover:text-white">Retail ₹699</a></li>
                <li><a href="#wholesale" className="hover:text-white">Wholesale / B2B</a></li>
                <li><a href="#bulk-rate" className="hover:text-white">Bulk Rate Card</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-white mb-2">Help</div>
              <ul className="space-y-1 text-slate-400">
                <li><a href="/shipping-policy" className="hover:text-white">Shipping Policy</a></li>
                <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white">Terms &amp; Conditions</a></li>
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

          {/* Bottom Bar with Secure Checkout & Razorpay */}
          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© 2026 Shri Sharda Saree. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="uppercase tracking-wide text-slate-300 mr-1">
                Secure Checkout
              </span>
              <button
                type="button"
                onClick={openRazorpayCheckout}
                disabled={isPaying}
                className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition disabled:opacity-60"
                title={isScriptReady ? "Pay with Razorpay" : "Loading Razorpay"}
              >
                Razorpay
              </button>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">UPI</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">VISA</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">GPay</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "919236760668";
const SITE_URL = "https://shrishardasaree.com";
const PRICE_PER_SAREE = 699;
const UPI_ID = "9236069089.ibz@icici";
const PAYEE_NAME = "Shri Sharda Saree";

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

type CustomerOrderForm = {
  fullName: string;
  fullAddress: string;
  landmark: string;
  areaPincode: string;
  callingNo: string;
  alternativeNo: string;
  utrNumber: string;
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

const policyContent: Record<
  Exclude<PolicyKey, null>,
  { title: string; updated: string; sections: Array<{ heading: string; points: string[] }> }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: December 18, 2026",
    sections: [
      {
        heading: "Overview",
        points: [
          "Shri Sharda Saree (shrishardasaree.com) operates this storefront and order inquiry flow from Khairabad Bazar, Mau, UP.",
          "This Privacy Policy explains how we collect and use details shared during browsing, UPI payment confirmation, and WhatsApp ordering.",
        ],
      },
      {
        heading: "Personal Information We Collect",
        points: [
          "Contact & Shipping Details: Full name, full address, landmark, 6-digit area pincode, calling number, and alternative mobile number.",
          "Payment Reference Data: UPI ID used (9236069089.ibz@icici), UTR / transaction reference, or payment proof shared on WhatsApp.",
          "Order & Communication Data: Selected saree, ₹699 pricing context, and messages sent to our WhatsApp desk (+91 92367 60668).",
          "Device & Usage Data: Basic browser/network signals needed to load pages and open WhatsApp links.",
        ],
      },
      {
        heading: "How We Use Information",
        points: [
          "To verify pincode serviceability, confirm UPI payments, dispatch single-piece orders via courier, and share tracking updates.",
          "To respond to shade, weave, and support inquiries and prevent fraud or misuse.",
        ],
      },
      {
        heading: "Sharing & Third Parties",
        points: [
          "Shipping details are shared only with courier/logistics partners (such as Delhivery / Shiprocket) to deliver your order.",
          "We do not sell customer contact details to third-party data brokers.",
        ],
      },
      {
        heading: "Children's Data & Contact",
        points: [
          "Our storefront is not intended for children to place orders independently.",
          "For privacy questions, contact us on WhatsApp at +91 92367 60668.",
        ],
      },
    ],
  },
  shipping: {
    title: "Shipping Policy",
    updated: "Last updated: December 18, 2026",
    sections: [
      {
        heading: "Dispatch & Delivery",
        points: [
          "Orders are dispatched via courier within 3 to 5 days after UPI payment verification.",
          "Please provide an active calling number and accurate 6-digit pincode for single-piece delivery.",
          "Cash on delivery is not available; prepaid UPI orders are processed on confirmation.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Last updated: December 18, 2026",
    sections: [
      {
        heading: "Pricing & Shades",
        points: [
          "Featured sarees carry a flat price of ₹699 unless stated otherwise on WhatsApp.",
          "Minor shade variations can occur due to lighting, weave batch, and screen calibration.",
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

function buildWhatsAppUrl(
  itemTitle?: string,
  price?: number,
  imagePath?: string,
  form?: CustomerOrderForm
) {
  const fullPhotoUrl = imagePath ? SITE_URL + imagePath : "";
  const f = form ?? emptyOrderForm;
  const orderPrice = price ?? PRICE_PER_SAREE;

  const lines = itemTitle
    ? [
        "*Shri Sharda Saree*",
        "Selected Saree: " + itemTitle,
        "Price: ₹" + orderPrice,
        ...(fullPhotoUrl ? ["Saree Photo: " + fullPhotoUrl] : []),
        "UPI ID: " + UPI_ID,
        "UTR / Payment Ref : " +
          (f.utrNumber.trim() || "(Will share screenshot)"),
        "",
        "• Please make sure calling is available on the mobile number you send",
        "• Cash On Delivery Not Available ❌",
        "• कैश ऑन डिलीवरी उपलब्ध नहीं है ❌",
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
        "Inquiry For: Saree Collection (Flat ₹" +
          PRICE_PER_SAREE +
          " / Saree)",
        "UPI ID: " + UPI_ID,
        "",
        "• Please make sure calling is available on the mobile number you send",
        "• Cash On Delivery Not Available ❌",
        "• कैश ऑन डिलीवरी उपलब्ध नहीं है ❌",
        "Delivery in 3 to 5 days via courier",
        "",
        "*Shipping Details:*",
        "Full Name : " + f.fullName.trim(),
        "Full Address : " + f.fullAddress.trim(),
        "Landmark : " + f.landmark.trim(),
        "Area Pincode : " + f.areaPincode.trim(),
        "Calling No. : " + f.callingNo.trim(),
        "Alternative Mo. No. : " + f.alternativeNo.trim(),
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
  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(
    null
  );
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [openPolicy, setOpenPolicy] = useState<PolicyKey>(null);

  const visibleItems =
    selectedCategory === "All"
      ? collections
      : collections.filter((item) => item.category === selectedCategory);

  const generalWhatsAppLink = buildWhatsAppUrl();

  function openOrderModal(item: SareeItem) {
    setActiveOrderSaree(item);
    setOrderForm(emptyOrderForm);
    setCopiedUpi(false);
  }

  function closeOrderModal() {
    setActiveOrderSaree(null);
    setCopiedUpi(false);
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

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeOrderSaree) return;
    const url = buildWhatsAppUrl(
      activeOrderSaree.title,
      activeOrderSaree.price,
      activeOrderSaree.image,
      orderForm
    );
    window.open(url, "_blank", "noopener,noreferrer");
    closeOrderModal();
  }

  return (
    <main className="min-h-screen bg-[#fbf8f3] text-[#241715]">
      {/* Top Announcement Bar */}
      <div className="bg-[#241715] px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-[#f6ead9]">
        FLAT ₹{PRICE_PER_SAREE} PER SAREE &nbsp;/&nbsp; SINGLE-PIECE COURIER DISPATCH &nbsp;/&nbsp; DIRECT WHATSAPP ORDERING
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-[#e5d4b7] bg-[#fffdf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9a6224]">
              shrishardasaree.com
            </p>
            <h1 className="text-xl font-bold tracking-[0.12em] text-[#241715] sm:text-2xl">
              SHRI SHARDA SAREE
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

      {/* Editorial Hero Banner (SEERAT-inspired full-bleed banner) */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#e3cfa8] bg-[#241715] shadow-md">
          <img
            src="/saree/Maroon_Silk_Saree.jpg"
            alt="Shri Sharda Saree Editorial Banner"
            className="h-[430px] w-full object-cover object-center sm:h-[520px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#160e0d]/92 via-[#160e0d]/65 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:justify-center sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e7cfa3]">
              FLAT ₹{PRICE_PER_SAREE} EDIT &nbsp;•&nbsp; MADE WITH CARE
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Down to the last weave
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#f2e6d5] sm:text-base">
              Powerloom, Kashmiri Linen, Banarasi Silk, and Cotton Silk sarees at ₹
              {PRICE_PER_SAREE}. True shades, clear border details, and direct WhatsApp ordering.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="rounded-md bg-[#5e1924] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#46111a]"
              >
                Shop new arrivals
              </a>
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/75 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Ask on WhatsApp
              </a>
            </div>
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
            <h3 className="mt-1 text-2xl font-bold text-[#241715]">Shop by category</h3>
            <p className="mt-1 text-sm text-[#58423b]">
              Every saree is priced at flat ₹{PRICE_PER_SAREE} with border and pallu details clearly noted.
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
                <button
                  type="button"
                  onClick={() => openOrderModal(item)}
                  className="block w-full rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-[#145e39]"
                >
                  Order on WhatsApp • ₹{item.price}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Order Details & UPI Payment Popup Modal */}
      {activeOrderSaree && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#241715]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#e3cfa8] bg-[#fffdf9] p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#efe2ce] pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeOrderSaree.image}
                  alt={activeOrderSaree.title}
                  className="h-16 w-14 shrink-0 rounded-lg border border-[#e3cfa8] bg-[#f4ece0] object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#fdf5e6] px-2.5 py-0.5 text-[11px] font-semibold text-[#7c4d16]">
                    {activeOrderSaree.badge}
                  </span>
                  <h4
                    id="order-modal-title"
                    className="mt-1 text-base font-bold text-[#241715]"
                  >
                    {activeOrderSaree.title}
                  </h4>
                  <p className="text-sm font-bold text-[#5e1924]">
                    Amount to Pay: ₹{activeOrderSaree.price}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeOrderModal}
                aria-label="Close order form"
                className="rounded-lg border border-[#dcc5a5] px-2.5 py-1 text-xs font-semibold text-[#4e3832] transition hover:bg-[#f6efe5]"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 rounded-xl border border-[#dec392] bg-[#fdf5e6] p-3.5 text-xs text-[#241715]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#5e1924]">
                    Online UPI Payment — ₹{activeOrderSaree.price}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#241715]">
                    UPI ID: {UPI_ID}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="rounded-lg border border-[#9a6224] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#5e1924] transition hover:bg-[#fbf8f3]"
                  >
                    {copiedUpi ? "Copied ✓" : "Copy UPI ID"}
                  </button>
                  <a
                    href={buildUpiIntentUrl(
                      activeOrderSaree.price,
                      activeOrderSaree.title
                    )}
                    className="rounded-lg bg-[#5e1924] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#46111a]"
                  >
                    Pay ₹{activeOrderSaree.price} via UPI App
                  </a>
                </div>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#58423b]">
                Pay ₹{activeOrderSaree.price} using any UPI app (GPay, PhonePe, Paytm, BHIM) and
                enter the UTR / Transaction ID below or share payment proof on WhatsApp.
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-3 text-xs leading-relaxed text-[#4e3832]">
              <p>• Please make sure calling is available on the mobile number you send</p>
              <p>• Cash On Delivery Not Available ❌ • कैश ऑन डिलीवरी उपलब्ध नहीं है ❌</p>
              <p className="mt-0.5 font-medium text-[#241715]">
                Delivery in 3 to 5 days via courier
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#241715]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={orderForm.fullName}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, fullName: e.target.value })
                  }
                  placeholder="Enter full name"
                  className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#241715]">
                  Full Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={orderForm.fullAddress}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, fullAddress: e.target.value })
                  }
                  placeholder="House no., street, locality, city, state"
                  className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#241715]">
                    Landmark
                  </label>
                  <input
                    type="text"
                    value={orderForm.landmark}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, landmark: e.target.value })
                    }
                    placeholder="Nearby landmark"
                    className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241715]">
                    Area Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.areaPincode}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, areaPincode: e.target.value })
                    }
                    placeholder="6-digit pincode"
                    className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#241715]">
                    Calling No. *
                  </label>
                  <input
                    type="tel"
                    required
                    value={orderForm.callingNo}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, callingNo: e.target.value })
                    }
                    placeholder="Active calling number"
                    className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241715]">
                    Alternative Mo. No.
                  </label>
                  <input
                    type="tel"
                    value={orderForm.alternativeNo}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, alternativeNo: e.target.value })
                    }
                    placeholder="Optional second number"
                    className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#241715]">
                  UPI UTR / Transaction ID (Optional)
                </label>
                <input
                  type="text"
                  value={orderForm.utrNumber}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, utrNumber: e.target.value })
                  }
                  placeholder="Enter 12-digit UTR or leave blank to send screenshot"
                  className="mt-1 w-full rounded-lg border border-[#d6be9b] bg-white px-3 py-2 text-sm text-[#241715] focus:border-[#5e1924] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#1b7a4b] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-[#145e39]"
                >
                  Send Order on WhatsApp • ₹{activeOrderSaree.price}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    activeOrderSaree.title,
                    activeOrderSaree.price,
                    activeOrderSaree.image
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#d6be9b] bg-white px-4 py-2.5 text-center text-xs font-semibold text-[#241715] transition hover:bg-[#f6efe5] sm:flex sm:items-center"
                >
                  Direct Chat
                </a>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Policy Info Modal */}
      {openPolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241715]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#4a3733] bg-[#1d1413] p-6 text-[#f6ead9] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#3a2a27] pb-3">
              <div>
                <h4 className="text-lg font-bold text-[#e7cfa3]">
                  {policyContent[openPolicy].title}
                </h4>
                <p className="mt-0.5 text-[11px] text-[#a79382]">
                  {policyContent[openPolicy].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                className="rounded-lg border border-[#4a3733] px-2.5 py-1 text-xs text-[#e7cfa3] hover:bg-[#2c1f1d]"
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
                    {sec.points.map((pt, idx) => (
                      <li key={idx}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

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
            <p className="text-sm font-bold text-[#5e1924]">Direct UPI Checkout</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Pay ₹{PRICE_PER_SAREE} via UPI app or copy UPI ID right inside the order box.
            </p>
          </div>
          <div className="rounded-xl border border-[#efe2ce] bg-[#fbf8f3] p-4">
            <p className="text-sm font-bold text-[#5e1924]">Guided Order Box</p>
            <p className="mt-1 text-xs leading-relaxed text-[#58423b]">
              Enter name, address, pincode, and calling number right on the site.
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
                Considered sarees, curated weaves, and single-piece dispatch from
                Khairabad Bazar, Mau, UP.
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
                  <a href="#collections" className="transition hover:text-[#e7cfa3]">
                    All Sarees
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("Powerloom");
                      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="transition hover:text-[#e7cfa3]"
                  >
                    Powerloom
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("Banarasi Silk");
                      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="transition hover:text-[#e7cfa3]"
                  >
                    Banarasi Silk
                  </button>
                </li>
                <li>
                  <a href="#highlights" className="transition hover:text-[#e7cfa3]">
                    Highlights
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a79382]">
                Help
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-[#dfd0be]">
                <li>
                  <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#e7cfa3]">
                    Contact Information
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("privacy")}
                    className="transition hover:text-[#e7cfa3]"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("shipping")}
                    className="transition hover:text-[#e7cfa3]"
                  >
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy("terms")}
                    className="transition hover:text-[#e7cfa3]"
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
                <li>shrishardasaree.com</li>
                <li>Flat ₹{PRICE_PER_SAREE} / Saree</li>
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
                DELHIVERY
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Chat Button */}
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

"use client";

import Link from "next/link";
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
const LENGTH_INFO = "6.1m Saree + 0.8m Blouse";
const UPI_ID = "9236069089.ibz@icici";
const PAYEE_NAME = "Shri Sharda Saree";
const SUPPORT_EMAIL = "shrishardasareefizr@gmail.com";
const QR_IMAGE_PATH = "/saree/qr.png";
const PICKUP_PINCODE = "276403";
const ORDERS_STORAGE_KEY = "sss_orders_v1";
const BAG_STORAGE_KEY = "sss_bag_v1";
const IMG_VER = "v=20261226-1311";

function withImgVer(src: string) {
  if (!src) return src;
  return `${src}${src.includes("?") ? "&" : "?"}${IMG_VER}`;
}

type ThemeKey = "ivory-zari" | "royal-maroon" | "emerald-gold";

const themeLabels: Record<ThemeKey, string> = {
  "ivory-zari": "Ivory",
  "royal-maroon": "Maroon",
  "emerald-gold": "Emerald",
};

const PAISLEY_1298_FOLDER =
  "/saree/Women%27s%20Paisley%20Buta%20Copper%20Zari%20Border%20Soft%20Silk_1298";

const sku1298BlackImages = [
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298BlueImages = [
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298DarkPurpleImages = [
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298MauveImages = [
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298PurpleImages = [
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298RedImages = [
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const COPPER_FOLDER = "/saree/Copper%20Zari%20Floral%20Buta%20Banarasi%20Saree";

const copper1268BottleGreenImages = [
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral.jpg`,
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral%20Back.webp`,
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral%20CloseUp.webp`,
];

const copper1268TealBlueImages = [
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral.jpg`,
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral%20Back.webp`,
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral%20closeUp.webp`,
];

const copper1268Variants = [
  {
    code: "1268-BG",
    label: "Bottle Green",
    swatch: "#164232",
    image: copper1268BottleGreenImages[0],
    images: copper1268BottleGreenImages,
  },
  {
    code: "1268-TB",
    label: "Teal Blue",
    swatch: "#1c6b78",
    image: copper1268TealBlueImages[0],
    images: copper1268TealBlueImages,
  },
  {
    code: "1268-MR",
    label: "Maroon",
    swatch: "#5a141c",
    image: `${COPPER_FOLDER}/Women%27s-Maroon-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${COPPER_FOLDER}/Women%27s-Navy-Blue-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-OG",
    label: "Olive Green",
    swatch: "#5b6336",
    image: `${COPPER_FOLDER}/Women%27s-Olive-Green-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-PR",
    label: "Purple",
    swatch: "#4d235c",
    image: `${COPPER_FOLDER}/Women%27s-Purple-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${COPPER_FOLDER}/Women%27s-Royal-Blue-Banarasi-Soft-Silk-1268.jpg`,
  },
];

const sku1274GreenImages = [
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton%20CloseUp.webp",
];

const sku1274LavenderImages = [
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton%20CloseUp.webp",
];

const sku1274PinkImages = [
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton%20CloseUp.webp",
];

const sku1274SageImages = [
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton%20CloseUp.webp",
];

const sku1297LimeImages = [
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti.webp",
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti%20Back%20View.webp",
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti%20CloseUp%20View.webp",
];

const sku1297MintImages = [
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti.webp",
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti%20Back%20view.webp",
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti%20CloseUp%20view.webp",
];

const SKU1311_FOLDER = "/saree/SKU1311%20Checks%20Butta%20Cotton%20Silk";

type SareeVariant = {
  code: string;
  label: string;
  swatch: string;
  image: string;
  images?: string[];
};

const sku1311Variants: SareeVariant[] = [
  {
    code: "1311-BK",
    label: "Black",
    swatch: "#1e1e22",
    image: `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
  {
    code: "1311-GB",
    label: "Grey Blue",
    swatch: "#5a738a",
    image: `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
  {
    code: "1311-MR",
    label: "Maroon",
    swatch: "#5a141c",
    image: `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side%20%281%29.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side%20%282%29.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
    ],
  },
  {
    code: "1311-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
];

const heroBanners = [
  {
    src: "/saree/banner-new.png",
    alt: "Shri Sharda Saree Power Loom & Boutique Banner",
    kicker: "DIRECT POWER LOOM UNIT • KHAIRABAD BAZAR, MAU",
    title: "Quiet luxury, woven in Mau",
    subtitle: `Prepaid retail at flat ₹${PRICE_PER_SAREE} (${LENGTH_INFO}, shipping extra) with Razorpay & UPI, plus bulk B2B dispatch.`,
  },
  {
    src: sku1311Variants[0].image,
    alt: "Checks Butta Cotton Silk Saree 1311",
    kicker: "NEW ARRIVAL • SKU 1311 (4 SHADES)",
    title: "Checks Butta Cotton Silk — 1311",
    subtitle: `Black, Grey Blue, Maroon & Royal Blue (${LENGTH_INFO}) with Copper Zari Border & Tassel Pallu.`,
  },
  {
    src: sku1298BlackImages[0],
    alt: "Paisley Buta Copper Zari Border Soft Silk Saree 1298",
    kicker: "NEW ARRIVAL • SKU 1298 (6 SHADES)",
    title: "Paisley Buta Copper Zari Silk — 1298",
    subtitle: `Black, Blue, Dark Purple, Mauve, Purple & Red (${LENGTH_INFO}) with Front, Back & CloseUp gallery.`,
  },
  {
    src: sku1274GreenImages[0],
    alt: "Cream Border Cotton Saree 1274",
    kicker: "NEW ARRIVAL • SKU 1274 (4 SHADES)",
    title: "Cream Border Cotton — 1274",
    subtitle: `Green, Lavender, Pink & Sage Green borders (${LENGTH_INFO}) with Front, Back & CloseUp gallery.`,
  },
  {
    src: copper1268BottleGreenImages[0],
    alt: "Copper Zari Floral Buta Banarasi Saree 1268",
    kicker: "NEW ARRIVAL • SKU 1268 (7 SHADES)",
    title: "Copper Zari Floral Buta Banarasi",
    subtitle: `Soft silk Banarasi weave (${LENGTH_INFO}) in Bottle Green, Teal Blue, Maroon, Navy, Olive, Purple & Royal Blue.`,
  },
  {
    src: sku1297LimeImages[0],
    alt: "Cotton Buti Pink Border Saree 1297",
    kicker: "NEW ARRIVAL • SKU 1297 (2 SHADES)",
    title: "Cotton Buti Pink Border — 1297",
    subtitle: `Fresh Lime Green & Mint Green weaves (${LENGTH_INFO}) with contrast pink border & closeup gallery.`,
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
  variants?: SareeVariant[];
};

type BagEntry = {
  key: string;
  item: SareeItem;
  qty: number;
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

type TrackedOrder = {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  pincode: string;
  itemsSummary: string;
  totalAmount: number;
  paymentRef?: string;
  awb?: string;
  courierName?: string;
  stageIndex: number;
  source: "local" | "shiprocket";
};

type PolicyKey = "privacy" | "shipping" | "terms" | null;

const TRACKING_STEPS = [
  "Order Placed",
  "Loom QC & Packing",
  "Picked Up",
  "In Transit",
  "Delivered",
];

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

const b2bFeatureCards = [
  {
    title: "MOQ & Set Options",
    desc: "Assorted color sets and volume slabs quoted on WhatsApp based on quantity.",
  },
  {
    title: "Custom Shade Weaving",
    desc: "Border, pallu, and shade coordination for boutiques and repeat B2B buyers.",
  },
  {
    title: "Transport & Courier",
    desc: "Single-piece courier for retail; transport/parcel dispatch for bulk orders (shipping charges apply).",
  },
  {
    title: "Prepaid UPI & Razorpay",
    desc: "Direct UPI checkout, Razorpay popup, optional QR code, and reseller billing.",
  },
];

const sku1298Variants: SareeVariant[] = [
  { code: "1298-BK", label: "Black", swatch: "#1e1e22", image: sku1298BlackImages[0], images: sku1298BlackImages },
  { code: "1298-BL", label: "Blue", swatch: "#265599", image: sku1298BlueImages[0], images: sku1298BlueImages },
  { code: "1298-DP", label: "Dark Purple", swatch: "#3b1d54", image: sku1298DarkPurpleImages[0], images: sku1298DarkPurpleImages },
  { code: "1298-MV", label: "Mauve", swatch: "#9e6b7c", image: sku1298MauveImages[0], images: sku1298MauveImages },
  { code: "1298-PR", label: "Purple", swatch: "#633282", image: sku1298PurpleImages[0], images: sku1298PurpleImages },
  { code: "1298-RD", label: "Red", swatch: "#9e1b24", image: sku1298RedImages[0], images: sku1298RedImages },
];

const sku1274Variants: SareeVariant[] = [
  { code: "1274-CG", label: "Cream Green Border", swatch: "#4f8a5b", image: sku1274GreenImages[0], images: sku1274GreenImages },
  { code: "1274-CL", label: "Cream Lavender Border", swatch: "#9c88c4", image: sku1274LavenderImages[0], images: sku1274LavenderImages },
  { code: "1274-CP", label: "Cream Pink Border", swatch: "#d47a9a", image: sku1274PinkImages[0], images: sku1274PinkImages },
  { code: "1274-CS", label: "Cream Sage Green Border", swatch: "#7b9b82", image: sku1274SageImages[0], images: sku1274SageImages },
];

const sku1297Variants: SareeVariant[] = [
  { code: "1297-LG", label: "Lime Green", swatch: "#8ab82e", image: sku1297LimeImages[0], images: sku1297LimeImages },
  { code: "1297-MG", label: "Mint Green", swatch: "#6bc2a3", image: sku1297MintImages[0], images: sku1297MintImages },
];

const sku1133Variants: SareeVariant[] = [
  { code: "1133-A", label: "Rose & Peach", swatch: "#e09f9f", image: "/saree/cs-1133-rose-peach.jpg" },
  { code: "1133-B", label: "Sky & Rust", swatch: "#8fb3c9", image: "/saree/cs-1133-sky-rust.jpg" },
  { code: "1133-C", label: "Mustard & Rose", swatch: "#d4a843", image: "/saree/cs-1133-mustard-rose.jpg" },
  { code: "1133-D", label: "Rust & Sky", swatch: "#b55d3d", image: "/saree/cs-1133-rust-sky.jpg" },
  { code: "1133-E", label: "Pista & Rose", swatch: "#9cb89c", image: "/saree/cs-1133-pista-rose.jpg" },
  { code: "1133-F", label: "Berry & Pista", swatch: "#8a3b58", image: "/saree/cs-1133-berry-pista.jpg" },
];

const sku1261Variants: SareeVariant[] = [
  { code: "1261-A", label: "Lavender & Teal", swatch: "#9a86b8", image: "/saree/saree-lavender-teal.jpg" },
  { code: "1261-B", label: "Rose Pink & Teal", swatch: "#d97a96", image: "/saree/saree-rose-teal.jpg" },
  { code: "1261-C", label: "Dusty Rose & Purple", swatch: "#b87a8a", image: "/saree/saree-dusty-rose-purple.jpg" },
  { code: "1261-D", label: "Pistachio Green & Purple", swatch: "#97b387", image: "/saree/saree-pista-purple.jpg" },
  { code: "1261-E", label: "Royal Blue & Purple", swatch: "#36569c", image: "/saree/saree-royal-blue-purple.jpg" },
  { code: "1261-F", label: "Mustard & Purple", swatch: "#cca035", image: "/saree/saree-mustard-purple.jpg" },
];

const all1268Images = copper1268Variants.map((x) => x.image);
const sku1268Variants: SareeVariant[] = copper1268Variants.map((v) => ({
  ...v,
  images: v.images?.length ? v.images : all1268Images,
}));

const collections: SareeItem[] = [
  {
    id: "checks-butta-1311",
    code: "1311-BK",
    category: "Cotton Silk",
    badge: "SKU 1311 • 4 Shades",
    title: "Checks Butta Cotton Silk — 1311",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Checks butta cotton silk weave with tassel pallu",
    borderInfo: "Copper zari border & pallu",
    note: "Black, Grey Blue, Maroon & Royal Blue — Front, Side, Back & CloseUp",
    image: sku1311Variants[0].image,
    variants: sku1311Variants,
  },
  {
    id: "paisley-copper-1298",
    code: "1298-BK",
    category: "Banarasi Silk",
    badge: "SKU 1298 • 6 Shades",
    title: "Paisley Buta Copper Zari Silk — 1298",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft silk weave with woven paisley buta motifs",
    borderInfo: "Copper zari border & pallu",
    note: "Black, Blue, Dark Purple, Mauve, Purple & Red — Front, Back & CloseUp",
    image: sku1298Variants[0].image,
    variants: sku1298Variants,
  },
  {
    id: "cream-cotton-1274",
    code: "1274-CG",
    category: "Cotton Silk",
    badge: "SKU 1274 • 4 Shades",
    title: "Cream Border Cotton — 1274",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cream cotton weave with contrast border",
    borderInfo: "Green, Lavender, Pink & Sage Green borders",
    note: "4 shades — tap photo to see all colors & views",
    image: sku1274Variants[0].image,
    variants: sku1274Variants,
  },
  {
    id: "copper-zari-1268",
    code: "1268-BG",
    category: "Banarasi Silk",
    badge: "Copper Zari • 7 Shades",
    title: "Copper Zari Floral Buta Banarasi — 1268",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft silk Banarasi weave with copper zari floral buta",
    borderInfo: "Traditional woven border & pallu",
    note: "7 shades (Bottle Green & Teal Blue with Back/CloseUp views)",
    image: sku1268Variants[0].image,
    variants: sku1268Variants,
  },
  {
    id: "cotton-buti-1297",
    code: "1297-LG",
    category: "Cotton Silk",
    badge: "SKU 1297 • 2 Shades",
    title: "Pink Border Cotton Buti — 1297",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cotton silk weave with woven buti motifs",
    borderInfo: "Contrast pink woven border & matching pallu",
    note: "Lime Green & Mint Green — tap photo to see details",
    image: sku1297Variants[0].image,
    variants: sku1297Variants,
  },
  {
    id: "powerloom-saree",
    code: "SSS-PL-699",
    category: "Powerloom",
    badge: "Powerloom",
    title: "Powerloom Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cotton-silk weave with subtle motifs",
    borderInfo: "Zari border with pallu & tassels",
    note: "6 shades available",
    image: sku1133Variants[0].image,
    variants: sku1133Variants,
  },
  {
    id: "cs-1261-set",
    code: "1261-A",
    category: "Powerloom",
    badge: "SKU 1261 • 6 Shades",
    title: "Zari Border Loom — SKU 1261",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Powerloom weave with contrast zari border",
    borderInfo: "Woven pallu with tassels",
    note: "6 shades available",
    image: sku1261Variants[0].image,
    variants: sku1261Variants,
  },
];

const lookbookCards = [
  {
    tag: "Checks Cotton • 1311",
    title: "Checks Butta Cotton Silk",
    caption: "4 shades • Copper zari & tassel pallu.",
    category: "Cotton Silk" as const,
    images: sku1311Variants.map((v) => v.image),
  },
  {
    tag: "Paisley Silk • 1298",
    title: "Copper Zari Paisley Buta",
    caption: "6 shades • Front, Back & CloseUp.",
    category: "Banarasi Silk" as const,
    images: sku1298Variants.map((v) => v.image),
  },
  {
    tag: "Copper Zari • 1268",
    title: "Banarasi Floral Buta",
    caption: "All 7 shades rotating • Soft silk weave.",
    category: "Banarasi Silk" as const,
    images: copper1268Variants.map((v) => v.image),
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
    updated: "Last updated: December 26, 2026",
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
    updated: "Last updated: December 26, 2026",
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
    title: "Terms & Conditions",
    updated: "Last updated: December 26, 2026",
    sections: [
      {
        heading: "Specs, Pricing & Shades",
        points: [
          `Each saree includes ${LENGTH_INFO} at flat ₹699 (shipping charges extra).`,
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

function buildBagWhatsAppUrl(
  entries: BagEntry[],
  form: CustomerOrderForm,
  shippingInfo: string,
  orderId: string
) {
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const itemLines = entries.flatMap((e) => [
    `- ${e.item.title} (${e.item.code}) x ${e.qty} = ₹${e.item.price * e.qty} [${LENGTH_INFO}]`,
    `  Photo: ${SITE_URL}${e.item.image}`,
  ]);

  const lines = [
    "*Shri Sharda Saree — Order Confirmation*",
    `Order ID: ${orderId}`,
    ...itemLines,
    `Total Sarees: ${totalQty}`,
    `Subtotal: ₹${subtotal} (Shipping Charges Extra)`,
    ...(shippingInfo ? [`Courier Quote: ${shippingInfo}`] : []),
    `GST: 5% (HSN 5407)`,
    `UPI ID: ${UPI_ID}`,
    `UTR / Payment Ref : ${form.utrNumber.trim() || "(Will share screenshot)"}`,
    ...(form.isReselling
      ? [
          "Reselling Order: YES",
          `Final Price to Collect: ₹${form.resellFinalPrice.trim() || subtotal}`,
        ]
      : []),
    "",
    "• Prepaid Only — Cash On Delivery Not Available ❌",
    "• Delivery in 3 to 5 days via courier",
    "",
    "*Shipping Details:*",
    `Full Name : ${form.fullName.trim()}`,
    `Full Address : ${form.fullAddress.trim()}`,
    `Landmark : ${form.landmark.trim()}`,
    `Area Pincode : ${form.areaPincode.trim()}`,
    `Calling No. : ${form.callingNo.trim()}`,
    `Alternative Mo. No. : ${form.alternativeNo.trim()}`,
  ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
  );
}

function buildRetailWhatsAppUrl(
  item?: SareeItem,
  form?: CustomerOrderForm,
  shippingInfo?: string,
  orderId?: string
) {
  if (item) {
    return buildBagWhatsAppUrl(
      [{ key: `${item.id}-${item.code}`, item, qty: 1 }],
      form ?? emptyOrderForm,
      shippingInfo ?? "",
      orderId ?? `SSS-${Date.now()}`
    );
  }
  const lines = [
    "*Shri Sharda Saree Atelier*",
    `Inquiry For: Saree Collection (${LENGTH_INFO}, Flat ₹${PRICE_PER_SAREE}, Shipping Extra)`,
    `Email: ${SUPPORT_EMAIL}`,
    `UPI ID: ${UPI_ID}`,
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
    `Spec: ${LENGTH_INFO}`,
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
  const [themeName, setThemeName] = useState<ThemeKey>("royal-maroon");
  const [activeBanner, setActiveBanner] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const [lookbookSlideIndices, setlookbookSlideIndices] = useState<number[]>([
    0, 0, 0,
  ]);

  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cardVariantMap, setCardVariantMap] = useState<Record<string, string>>({
    "checks-butta-1311": sku1311Variants[0].code,
    "paisley-copper-1298": sku1298Variants[0].code,
    "cream-cotton-1274": sku1274Variants[0].code,
    "copper-zari-1268": sku1268Variants[0].code,
    "cotton-buti-1297": sku1297Variants[0].code,
    "cs-1133-set": sku1133Variants[0].code,
    "cs-1261-set": sku1261Variants[0].code,
  });

  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagToast, setBagToast] = useState<string>("");

  const [trackedOrders, setTrackedOrders] = useState<TrackedOrder[]>([]);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [trackInput, setTrackInput] = useState("");
  const [trackResult, setTrackResult] = useState<TrackedOrder | null>(null);
  const [trackStatusMsg, setTrackStatusMsg] = useState("");
  const [fetchingTrack, setFetchingTrack] = useState(false);

  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(
    null
  );
  const [isBagCheckout, setIsBagCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  const [shippingQuote, setShippingQuote] = useState<string>("");
  const [checkingShipping, setCheckingShipping] = useState(false);
  const [bookingOrder, setBookingOrder] = useState(false);

  const [wholesaleItem, setWholesaleItem] = useState<SareeItem | null | "ALL">(
    null
  );
  const [wholesaleForm, setWholesaleForm] =
    useState<WholesaleForm>(emptyWholesaleForm);

  const [openPolicy, setOpenPolicy] = useState<PolicyKey>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeName);
  }, [themeName]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setlookbookSlideIndices((prev) =>
        prev.map((idx, cardIdx) => {
          const total = lookbookCards[cardIdx]?.images.length || 1;
          return (idx + 1) % total;
        })
      );
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TrackedOrder[];
        if (Array.isArray(parsed)) setTrackedOrders(parsed);
      }
      const rawBag = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (rawBag) {
        const parsedBag = JSON.parse(rawBag) as BagEntry[];
        if (Array.isArray(parsedBag)) setBagEntries(parsedBag);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function saveOrderRecord(order: TrackedOrder) {
    setTrackedOrders((prev) => {
      const withoutDup = prev.filter((o) => o.orderId !== order.orderId);
      const next = [order, ...withoutDup].slice(0, 20);
      try {
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setTrackResult(order);
  }

  useEffect(() => {
    if (pauseBanner || heroBanners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const bagCount = bagEntries.reduce((sum, e) => sum + e.qty, 0);
  const bagSubtotal = bagEntries.reduce(
    (sum, e) => sum + e.item.price * e.qty,
    0
  );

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

  function resolveItemWithVariant(
    item: SareeItem,
    overrideCode?: string | null
  ): SareeItem {
    if (!item.variants?.length) return item;
    const code =
      overrideCode ?? cardVariantMap[item.id] ?? item.variants[0].code;
    const chosen =
      item.variants.find((v) => v.code === code) ?? item.variants[0];
    return {
      ...item,
      code: chosen.code,
      title: `${item.category} — ${chosen.label} (${chosen.code})`,
      image: chosen.image,
    };
  }

  function addToBag(item: SareeItem, overrideCode?: string | null) {
    const resolved = resolveItemWithVariant(item, overrideCode);
    const key = `${resolved.id}-${resolved.code}`;
    setBagEntries((prev) => {
      const existing = prev.find((e) => e.key === key);
      const next = existing
        ? prev.map((e) => (e.key === key ? { ...e, qty: e.qty + 1 } : e))
        : [...prev, { key, item: resolved, qty: 1 }];
      try {
        window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setBagToast(`Added ${resolved.code} to bag`);
    window.setTimeout(() => setBagToast(""), 2000);
  }

  function updateBagQty(key: string, delta: number) {
    setBagEntries((prev) => {
      const next = prev
        .map((e) => (e.key === key ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0);
      try {
        window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function openOrderModal(item: SareeItem, overrideCode?: string | null) {
    const finalItem = resolveItemWithVariant(item, overrideCode);
    setBagOpen(false);
    setIsBagCheckout(false);
    setActiveOrderSaree(finalItem);
    setOrderForm(emptyOrderForm);
    setShippingQuote("");
    setCopiedUpi(false);
    setShowQr(false);
    setRazorpayLoading(false);
  }

  function openBagCheckoutModal() {
    if (bagEntries.length === 0) return;
    setBagOpen(false);
    setIsBagCheckout(true);
    setActiveOrderSaree(bagEntries[0].item);
    setOrderForm(emptyOrderForm);
    setShippingQuote("");
    setCopiedUpi(false);
    setShowQr(false);
    setRazorpayLoading(false);
  }

  function openWholesaleModal(item: SareeItem | "ALL") {
    const finalItem = item === "ALL" ? "ALL" : resolveItemWithVariant(item);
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

  async function checkShiprocketServiceability() {
    const pin = orderForm.areaPincode.trim();
    if (!/^\d{6}$/.test(pin)) {
      setShippingQuote("Enter valid 6-digit pincode");
      return;
    }
    const totalWeight = isBagCheckout
      ? Math.max(0.75, bagCount * 0.75)
      : 0.75;
    try {
      setCheckingShipping(true);
      const res = await fetch(
        `/api/shipping?pincode=${encodeURIComponent(pin)}&weight=${totalWeight}&cod=0`
      );
      const data = await res.json();
      const couriers = data?.data?.available_courier_companies || [];
      if (res.ok && couriers.length > 0) {
        const best = [...couriers].sort(
          (a, b) =>
            Number(a.rate ?? a.freight_charge ?? 999) -
            Number(b.rate ?? b.freight_charge ?? 999)
        )[0];
        setShippingQuote(
          `${best.courier_name} • ₹${best.rate ?? best.freight_charge} • ETD ${best.etd}`
        );
      } else {
        setShippingQuote("Serviceability unavailable for this pincode");
      }
    } catch {
      setShippingQuote("Could not check pincode right now");
    } finally {
      setCheckingShipping(false);
    }
  }

  async function bookShiprocketOrder(item: SareeItem) {
    if (
      !orderForm.fullName.trim() ||
      !/^\d{10}$/.test(orderForm.callingNo.trim()) ||
      !orderForm.fullAddress.trim() ||
      !/^\d{6}$/.test(orderForm.areaPincode.trim())
    ) {
      alert("Fill Full Name, 10-digit Calling No., Address, and 6-digit Pincode.");
      return;
    }

    const orderId = `SSS-${Date.now()}`;
    const itemsToShip = isBagCheckout
      ? bagEntries.map((e) => ({
          name: e.item.title,
          sku: e.item.code,
          units: e.qty,
          selling_price: e.item.price,
        }))
      : [
          {
            name: item.title,
            sku: item.code,
            units: 1,
            selling_price: item.price,
          },
        ];

    const subtotal = itemsToShip.reduce(
      (sum, it) => sum + it.selling_price * it.units,
      0
    );
    const totalUnits = itemsToShip.reduce((sum, it) => sum + it.units, 0);

    try {
      setBookingOrder(true);
      const payload = {
        order_id: orderId,
        order_date: new Date().toISOString().slice(0, 16).replace("T", " "),
        pickup_location: "work",
        billing_customer_name: orderForm.fullName.trim(),
        billing_last_name: "",
        billing_address: `${orderForm.fullAddress.trim()}${
          orderForm.landmark ? `, ${orderForm.landmark.trim()}` : ""
        }`,
        billing_city: "Mau",
        billing_pincode: orderForm.areaPincode.trim(),
        billing_state: "Uttar Pradesh",
        billing_country: "India",
        billing_email: SUPPORT_EMAIL,
        billing_phone: orderForm.callingNo.trim(),
        shipping_is_billing: true,
        order_items: itemsToShip,
        payment_method: "Prepaid",
        sub_total: subtotal,
        length: 35,
        breadth: 28,
        height: Math.min(35, Math.max(5, totalUnits * 5)),
        weight: Math.max(0.75, totalUnits * 0.75),
      };

      const res = await fetch("/api/shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data?.order_id) {
        saveOrderRecord({
          orderId: String(data.order_id),
          createdAt: new Date().toLocaleString("en-IN"),
          customerName: orderForm.fullName.trim(),
          phone: orderForm.callingNo.trim(),
          pincode: orderForm.areaPincode.trim(),
          itemsSummary: itemsToShip
            .map((i) => `${i.name} x${i.units}`)
            .join(", "),
          totalAmount: subtotal,
          paymentRef: orderForm.utrNumber.trim() || undefined,
          awb: data?.awb_code ? String(data.awb_code) : undefined,
          courierName: data?.courier_name
            ? String(data.courier_name)
            : "Shiprocket",
          stageIndex: 1,
          source: "shiprocket",
        });
        setTrackModalOpen(true);
        alert(`Shiprocket order created: #${data.order_id}`);
      } else {
        alert(data?.message || data?.error || "Shiprocket booking failed.");
      }
    } catch {
      alert("Error connecting to Shiprocket API.");
    } finally {
      setBookingOrder(false);
    }
  }

  function recordOrderAndOpenWhatsApp(
    item: SareeItem,
    form: CustomerOrderForm,
    paymentRef?: string
  ) {
    const orderId = `SSS-${Date.now()}`;
    const entries: BagEntry[] = isBagCheckout
      ? bagEntries
      : [{ key: `${item.id}-${item.code}`, item, qty: 1 }];
    const totalAmount = entries.reduce(
      (sum, e) => sum + e.item.price * e.qty,
      0
    );

    saveOrderRecord({
      orderId,
      createdAt: new Date().toLocaleString("en-IN"),
      customerName: form.fullName.trim() || "Customer",
      phone: form.callingNo.trim(),
      pincode: form.areaPincode.trim(),
      itemsSummary: entries.map((e) => `${e.item.title} x${e.qty}`).join(", "),
      totalAmount,
      paymentRef: paymentRef || form.utrNumber.trim() || undefined,
      stageIndex: 0,
      source: "local",
    });

    const url = isBagCheckout
      ? buildBagWhatsAppUrl(bagEntries, form, shippingQuote, orderId)
      : buildRetailWhatsAppUrl(item, form, shippingQuote, orderId);

    window.open(url, "_blank", "noopener,noreferrer");
    if (isBagCheckout) {
      setBagEntries([]);
      try {
        window.localStorage.removeItem(BAG_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    setActiveOrderSaree(null);
    setIsBagCheckout(false);
    setTrackModalOpen(true);
  }

  async function handleRazorpayPayment(item: SareeItem) {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      alert("Razorpay Key ID set nahi hai. Vercel mein Redeploy karein.");
      return;
    }

    const payAmount = isBagCheckout ? bagSubtotal : item.price;
    const desc = isBagCheckout
      ? `${bagCount} Sarees (${bagEntries.map((e) => e.item.code).join(", ")})`
      : `${item.title} (${item.code})`;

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
          amount: payAmount,
          sareeTitle: desc,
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
        description: desc,
        order_id: orderData.id,
        prefill: {
          name: orderForm.fullName,
          contact: orderForm.callingNo,
        },
        theme: { color: "#4a151b" },
        handler: (response: { razorpay_payment_id?: string }) => {
          const updatedForm = {
            ...orderForm,
            utrNumber: response.razorpay_payment_id || orderForm.utrNumber,
          };
          setOrderForm(updatedForm);
          recordOrderAndOpenWhatsApp(
            item,
            updatedForm,
            response.razorpay_payment_id
          );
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
    recordOrderAndOpenWhatsApp(activeOrderSaree, orderForm);
  }

  async function handleTrackLookup(e: React.FormEvent) {
    e.preventDefault();
    const q = trackInput.trim();
    setTrackStatusMsg("");
    if (!q) return;

    const localMatch = trackedOrders.find(
      (o) =>
        o.orderId.toLowerCase() === q.toLowerCase() ||
        o.phone === q ||
        (o.awb && o.awb.toLowerCase() === q.toLowerCase())
    );
    if (localMatch) {
      setTrackResult(localMatch);
    }

    try {
      setFetchingTrack(true);
      const res = await fetch(
        `/api/shipping?track=${encodeURIComponent(q)}`
      );
      if (res.ok) {
        const data = await res.json();
        const statusText =
          data?.tracking_data?.shipment_track?.[0]?.current_status ||
          data?.status;
        if (statusText) {
          const mappedStage = statusText.toLowerCase().includes("deliver")
            ? 4
            : statusText.toLowerCase().includes("transit")
              ? 3
              : statusText.toLowerCase().includes("pick")
                ? 2
                : 1;
          const merged: TrackedOrder = {
            orderId: localMatch?.orderId || q,
            createdAt: localMatch?.createdAt || "Live Shiprocket",
            customerName: localMatch?.customerName || "Customer",
            phone: localMatch?.phone || "",
            pincode: localMatch?.pincode || "",
            itemsSummary: localMatch?.itemsSummary || "Saree Parcel",
            totalAmount: localMatch?.totalAmount || PRICE_PER_SAREE,
            awb: data?.awb_code || localMatch?.awb,
            courierName: data?.courier_name || "Shiprocket",
            stageIndex: mappedStage,
            source: "shiprocket",
          };
          setTrackResult(merged);
          setTrackStatusMsg(`Live Status: ${statusText}`);
          return;
        }
      }
      if (!localMatch) {
        setTrackStatusMsg(
          "Is device par order nahi mila. WhatsApp par Order ID bhej kar live tracking le sakte hain."
        );
      }
    } catch {
      if (!localMatch) {
        setTrackStatusMsg("Tracking API reachable nahi hai.");
      }
    } finally {
      setFetchingTrack(false);
    }
  }

  function handleWholesaleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const item = wholesaleItem && wholesaleItem !== "ALL" ? wholesaleItem : null;
    const url = buildWholesaleWhatsAppUrl(item, wholesaleForm);
    window.open(url, "_blank", "noopener,noreferrer");
    setWholesaleItem(null);
  }

  const currentBanner = heroBanners[activeBanner];
  const checkoutAmount = isBagCheckout
    ? bagSubtotal
    : activeOrderSaree?.price ?? PRICE_PER_SAREE;

  return (
    <main className="min-h-screen bg-[var(--bg-page)] pb-16 text-[var(--text-main)] md:pb-0">
      <div className="border-b border-[var(--accent)]/35 bg-[var(--dark-panel)] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent-soft)]">
        DIRECT FROM LOOM &nbsp;•&nbsp; ₹{PRICE_PER_SAREE} ({LENGTH_INFO})
        &nbsp;•&nbsp; GST 5% (HSN 5407) &nbsp;•&nbsp; PREPAID ONLY &nbsp;•&nbsp;
        MAU ({PICKUP_PINCODE})
      </div>

      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center gap-2 px-4 py-4 sm:px-8">
          <nav className="hidden items-center gap-6 text-[12px] font-medium tracking-[0.08em] text-[var(--text-muted)] md:flex">
        <a href="#lookbook" className="whitespace-nowrap transition hover:text-[var(--text-main)]">Lookbook</a>
<a href="/shop" className="whitespace-nowrap transition hover:text-[var(--text-main)]">Shop</a>
<a href="#wholesale-b2b" className="whitespace-nowrap transition hover:text-[var(--text-main)]">Wholesale</a>
          </nav>

          <div className="col-span-2 md:col-span-1 md:text-center">
            <a
              href="#"
              className="inline-block border-b border-[var(--accent)] pb-0.5 font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.12em] text-[var(--text-main)] sm:text-2xl"
            >
              SHRI SHARDA SAREE
            </a>
            <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.3em] text-[var(--text-muted)]">
              ROYAL LOOM • MAU
            </p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setTrackResult(trackedOrders[0] ?? null);
                setTrackModalOpen(true);
              }}
              className="shrink-0 whitespace-nowrap rounded-sm border border-[var(--accent)] bg-[var(--bg-surface)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-main)] transition hover:bg-[var(--bg-soft)]"
            >
              Track ({trackedOrders.length})
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="shrink-0 whitespace-nowrap rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-soft)] transition"
            >
              Bag ({bagCount})
            </button>
          </div>
        </div>

        <div className="border-t border-[var(--accent)]/20 bg-[var(--bg-soft)] px-4 py-2">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] sm:px-4">
            <span className="font-medium text-[var(--text-muted)]">
              Theme Switcher:
            </span>
            <div className="flex items-center gap-1.5">
              {(["ivory-zari", "royal-maroon", "emerald-gold"] as const).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setThemeName(t)}
                    className={
                      themeName === t
                        ? "rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-soft)]"
                        : "rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--text-main)]"
                    }
                  >
                    {themeLabels[t]}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </header>

      {bagToast && (
        <div className="fixed top-24 right-5 z-40 rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2.5 text-xs font-medium text-[var(--accent-soft)] shadow-lg">
          {bagToast}
        </div>
      )}

      <section className="relative w-full overflow-hidden bg-[var(--dark-panel)]">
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
                  src={withImgVer(banner.src)}
                  alt={banner.alt}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = withImgVer("/saree/banner-new.png");
                  }}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous banner"
            onClick={() =>
              setActiveBanner(
                (prev) => (prev - 1 + heroBanners.length) % heroBanners.length
              )
            }
            className="absolute top-1/2 left-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-soft)]/50 bg-black/55 text-white transition hover:border-[var(--accent-soft)] sm:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() =>
              setActiveBanner((prev) => (prev + 1) % heroBanners.length)
            }
            className="absolute top-1/2 right-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-soft)]/50 bg-black/55 text-white transition hover:border-[var(--accent-soft)] sm:flex"
          >
            ›
          </button>

          <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-14 sm:justify-center sm:px-14 sm:pb-0">
            <div className="max-w-xl rounded-sm border border-[var(--accent)]/50 bg-black/55 p-6 backdrop-blur-[3px] sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--accent-soft)]">
                {currentBanner.kicker}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.12] text-white sm:text-5xl">
                {currentBanner.title}
              </h1>
              <p className="mt-3.5 text-sm leading-relaxed text-[#ede3d8] sm:text-base">
                {currentBanner.subtitle}
              </p>

              <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
                <a
                  href="#collections"
                  className="rounded-sm bg-[var(--accent-soft)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--dark-panel)] transition hover:bg-white"
                >
                  Shop Retail • ₹{PRICE_PER_SAREE}
                </a>
                <button
                  type="button"
                  onClick={() => openWholesaleModal("ALL")}
                  className="rounded-sm border border-[var(--accent-soft)]/80 bg-transparent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-soft)] transition hover:border-white hover:bg-black/40"
                >
                  Wholesale / B2B
                </button>
              </div>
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
                    ? "h-1.5 w-8 rounded-full bg-[var(--accent-soft)] transition-all"
                    : "h-1.5 w-1.5 rounded-full bg-white/45 transition-all hover:bg-white/80"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--accent)]/30 bg-[var(--bg-soft)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[var(--accent)]/25 sm:grid-cols-4">
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">{LENGTH_INFO}</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Full drape + blouse piece
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">Prepaid only</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Razorpay, UPI &amp; QR checkout
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">
              Live order tracking
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Order ID &amp; Shiprocket stages
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">
              100% Authentic loom
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Direct from Khairabad Bazar, Mau
            </p>
          </div>
        </div>
      </section>

      <section id="lookbook" className="mx-auto max-w-7xl px-4 pt-14 pb-4 sm:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {lookbookCards.map((card, cardIdx) => {
            const currentIdx = lookbookSlideIndices[cardIdx] ?? 0;
            const currentImg = card.images[currentIdx] ?? card.images[0];
const skuMatch = card.tag.match(/\d{4}/)?.[0] ?? "";
      const shopHref = skuMatch
        ? `/shop?category=${encodeURIComponent(card.category)}&q=${encodeURIComponent(skuMatch)}`
        : `/shop?category=${encodeURIComponent(card.category)}`;
   return (
     <div
       key={card.title}
       className="group relative h-80 overflow-hidden rounded-sm border border-[var(--accent)]/65 bg-[var(--dark-panel)] shadow-md sm:h-96"
     >
       <a href={shopHref} className="block h-full w-full text-left">
         <img
           src={withImgVer(currentImg)}
           alt={card.title}
           onError={(e) => {
             e.currentTarget.onerror = null;
             e.currentTarget.src = withImgVer("/saree/Silk-saree.jpeg");
           }}
           className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
         <div className="absolute right-5 bottom-11 left-5 text-white">
           <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-soft)]">
             {card.tag} • {currentIdx + 1}/{card.images.length}
           </p>
           <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-xl font-semibold">
             {card.title}
           </h3>
           <p className="mt-1 text-xs text-[#ede3d8]">{card.caption}</p>
         </div>
       </a>
                  className="h-full w-full text-left"
                >
                  <img
                    src={withImgVer(currentImg)}
                    alt={card.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = withImgVer("/saree/Silk-saree.jpeg");
                    }}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute right-5 bottom-11 left-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                      {card.tag} • {currentIdx + 1}/{card.images.length}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-xl font-semibold">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#ede3d8]">{card.caption}</p>
                  </div>
                </button>

                <div className="absolute right-4 bottom-4 left-4 flex items-center gap-1">
                  {card.images.slice(0, 8).map((img, i) => (
                    <button
                      key={`${card.title}-${img}-${i}`}
                      type="button"
                      aria-label={`${card.title} photo ${i + 1}`}
                      onClick={() =>
                        setlookbookSlideIndices((prev) =>
                          prev.map((val, idx) => (idx === cardIdx ? i : val))
                        )
                      }
                      className={
                        i === currentIdx % 8
                          ? "h-1.5 flex-1 rounded-full bg-[var(--accent-soft)] transition-all"
                          : "h-1.5 flex-1 rounded-full bg-white/35 transition-all hover:bg-white/70"
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-6 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--text-muted)]">
          — The Edit —
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-5xl">
          Dressed for every moment
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          Flat ₹{PRICE_PER_SAREE} ({LENGTH_INFO}) with prepaid dispatch, live
          order tracking, and bulk B2B sets.
        </p>
      </section>

      <section
        id="collections"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--accent)]/30 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--text-muted)]">
              Curated Selection
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-4xl">
              Shop by weave
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saree or code (1311, 1298, 1274, 1268)..."
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-main)] focus:border-[var(--dark-panel)] focus:outline-none"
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
                        ? "rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--accent-soft)] transition"
                        : "rounded-sm border border-[var(--accent)]/35 bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-[var(--text-muted)] transition hover:border-[var(--accent)]"
                    }
                  >
                    {filterLabels[option]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const activeCode = cardVariantMap[item.id] ?? item.code;
            const activeVariant =
              item.variants?.find((v) => v.code === activeCode) ??
              item.variants?.[0] ??
              null;
            const displayImage = activeVariant?.image ?? item.image;
            const displayCode = activeVariant?.code ?? item.code;

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div>
                  <Link
                    href={`/product/${item.id}?shade=${encodeURIComponent(displayCode)}`}
                    className="relative block aspect-[3/4] w-full overflow-hidden bg-[var(--bg-soft)] text-left"
                    aria-label={`Open ${item.title}`}
                  >
                    <img
                      src={withImgVer(displayImage)}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = withImgVer("/saree/Silk-saree.jpeg");
                      }}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 rounded-sm border border-[var(--accent)]/70 bg-[var(--bg-page)]/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-main)]">
                      {item.badge}
                    </span>
                    <span className="absolute top-3 right-3 rounded-sm bg-black/80 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                      {item.lengthInfo}
                    </span>
                    <span className="absolute right-3 bottom-3 rounded-sm border border-[var(--accent-soft)]/50 bg-black/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-soft)] opacity-0 transition group-hover:opacity-100">
                      View Details &amp; Shades
                    </span>
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {displayCode} • {item.lengthInfo}
                      </p>
                      <span className="rounded-sm bg-[var(--bg-soft)] px-1.5 py-0.5 text-[9px] font-semibold uppercase text-[var(--text-muted)]">
                        GST 5%
                      </span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-lg font-semibold">
                      <Link
                        href={`/product/${item.id}?shade=${encodeURIComponent(displayCode)}`}
                        className="hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-semibold">
                      ₹{item.price}{" "}
                      <span className="text-xs font-normal text-[var(--text-muted)]">
                        + shipping
                      </span>
                    </p>

                    {item.variants && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {item.variants.map((v) => {
                          const selected = v.code === displayCode;
                          return (
                            <button
                              key={v.code}
                              type="button"
                              title={`${v.code} — ${v.label}`}
                              aria-label={`${v.code} — ${v.label}`}
                              onClick={() =>
                                setCardVariantMap((prev) => ({
                                  ...prev,
                                  [item.id]: v.code,
                                }))
                              }
                              style={{ backgroundColor: v.swatch }}
                              className={
                                selected
                                  ? "h-5 w-5 rounded-full ring-2 ring-[var(--dark-panel)] ring-offset-2 transition"
                                  : "h-5 w-5 rounded-full border border-black/15 opacity-80 transition hover:opacity-100"
                              }
                            />
                          );
                        })}
                        <span className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                          {activeVariant?.label}
                        </span>
                      </div>
                    )}

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.note}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 border-t border-[var(--accent)]/25 bg-[var(--bg-soft)] p-3.5">
                  <button
                    type="button"
                    onClick={() => openOrderModal(item, displayCode)}
                    className="rounded-sm bg-[var(--dark-panel)] px-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-soft)] transition"
                  >
                    Order
                  </button>
                  <button
                    type="button"
                    onClick={() => addToBag(item, displayCode)}
                    className="rounded-sm border border-[var(--accent)] bg-[var(--bg-surface)] px-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-main)] transition hover:bg-[var(--bg-soft)]"
                  >
                    + Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal(item)}
                    className="rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-2 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)] transition hover:border-[var(--dark-panel)] hover:text-[var(--text-main)]"
                  >
                    B2B
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[var(--accent)]/45 bg-[var(--dark-panel)] px-4 py-10 text-center text-[var(--accent-soft)] sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em]">
            Khairabad Bazar, Mau • {LENGTH_INFO} • HSN 5407
          </p>
          <p className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-medium italic text-white sm:text-3xl">
            &ldquo;Honest powerloom weaves, faithful shades, and direct dispatch
            from our loom to your doorstep.&rdquo;
          </p>
        </div>
      </section>

      <section
        id="wholesale-b2b"
        className="border-t border-[var(--accent)]/40 bg-[var(--dark-panel)] px-4 py-16 text-[var(--accent-soft)] sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em]">
                Direct Power Loom Supply
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-white sm:text-4xl">
                Wholesale &amp; Boutique B2B
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openWholesaleModal("ALL")}
              className="w-fit rounded-sm bg-[var(--accent-soft)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dark-panel)] transition hover:bg-white"
            >
              Request Wholesale Quote
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {b2bFeatureCards.map((card) => (
              <div
                key={card.title}
                className="rounded-sm border border-[var(--accent)]/35 bg-black/25 p-5"
              >
                <h3 className="font-semibold text-[var(--accent-soft)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="our-craft"
        className="border-t border-white/10 bg-[var(--footer-bg)] text-[#d6d8d2]"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-white">
                Need help choosing a saree or wholesale lot?
              </h3>
              <p className="mt-1 text-xs text-[#a3a89f]">
                Message us on WhatsApp or pay directly via Razorpay for instant
                dispatch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildRetailWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
              >
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => openOrderModal(collections[0])}
                className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#e5e7eb]"
              >
                Razorpay
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-b border-white/10 py-9 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                SHRI SHARDA SAREE
              </p>
              <p className="leading-relaxed text-[#a3a89f]">
                Powerloom sarees ({LENGTH_INFO}), retail ₹{PRICE_PER_SAREE}, and
                B2B wholesale dispatch from Khairabad Bazar, Mau, UP.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                SHOP
              </p>
              <ul className="space-y-1.5 text-[#a3a89f]">
                <li>
                  <a href="#collections" className="hover:text-white">
                    Retail ₹{PRICE_PER_SAREE}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTrackModalOpen(true)}
                    className="hover:text-white"
                  >
                    Track Order
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal("ALL")}
                    className="hover:text-white"
                  >
                    Wholesale / B2B
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                HELP
              </p>
              <ul className="space-y-1.5 text-[#a3a89f]">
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
                "use client";

import Link from "next/link";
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
const LENGTH_INFO = "6.1m Saree + 0.8m Blouse";
const UPI_ID = "9236069089.ibz@icici";
const PAYEE_NAME = "Shri Sharda Saree";
const SUPPORT_EMAIL = "shrishardasareefizr@gmail.com";
const QR_IMAGE_PATH = "/saree/qr.png";
const PICKUP_PINCODE = "276403";
const ORDERS_STORAGE_KEY = "sss_orders_v1";
const BAG_STORAGE_KEY = "sss_bag_v1";
const IMG_VER = "v=20261226-1312";

function withImgVer(src: string) {
  if (!src) return src;
  return `${src}${src.includes("?") ? "&" : "?"}${IMG_VER}`;
}

type ThemeKey = "ivory-zari" | "royal-maroon" | "emerald-gold";

const themeLabels: Record<ThemeKey, string> = {
  "ivory-zari": "Ivory",
  "royal-maroon": "Maroon",
  "emerald-gold": "Emerald",
};

const PAISLEY_1298_FOLDER =
  "/saree/Women%27s%20Paisley%20Buta%20Copper%20Zari%20Border%20Soft%20Silk_1298";

const sku1298BlackImages = [
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Black%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298BlueImages = [
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Blue%20Paisley%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298DarkPurpleImages = [
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Dark%20Purple%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298MauveImages = [
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Mauve%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298PurpleImages = [
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Purple%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const sku1298RedImages = [
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree.jpg`,
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree%20Back.webp`,
  `${PAISLEY_1298_FOLDER}/Red%20Paisley%20Copper%20Zari%20Saree%20CloseUp.webp`,
];

const COPPER_FOLDER = "/saree/Copper%20Zari%20Floral%20Buta%20Banarasi%20Saree";

const copper1268BottleGreenImages = [
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral.jpg`,
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral%20Back.webp`,
  `${COPPER_FOLDER}/1268%20-%20Bottle%20Green%20Copper%20Zari%20Floral%20CloseUp.webp`,
];

const copper1268TealBlueImages = [
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral.jpg`,
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral%20Back.webp`,
  `${COPPER_FOLDER}/1268%20-%20Teal%20Blue%20Copper%20Zari%20Floral%20closeUp.webp`,
];

const copper1268Variants = [
  {
    code: "1268-BG",
    label: "Bottle Green",
    swatch: "#164232",
    image: copper1268BottleGreenImages[0],
    images: copper1268BottleGreenImages,
  },
  {
    code: "1268-TB",
    label: "Teal Blue",
    swatch: "#1c6b78",
    image: copper1268TealBlueImages[0],
    images: copper1268TealBlueImages,
  },
  {
    code: "1268-MR",
    label: "Maroon",
    swatch: "#5a141c",
    image: `${COPPER_FOLDER}/Women%27s-Maroon-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${COPPER_FOLDER}/Women%27s-Navy-Blue-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-OG",
    label: "Olive Green",
    swatch: "#5b6336",
    image: `${COPPER_FOLDER}/Women%27s-Olive-Green-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-PR",
    label: "Purple",
    swatch: "#4d235c",
    image: `${COPPER_FOLDER}/Women%27s-Purple-Banarasi-Soft-Silk-1268.jpg`,
  },
  {
    code: "1268-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${COPPER_FOLDER}/Women%27s-Royal-Blue-Banarasi-Soft-Silk-1268.jpg`,
  },
];

const sku1274GreenImages = [
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Green%20Border%20Cotton%20CloseUp.webp",
];

const sku1274LavenderImages = [
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Lavender%20Border%20Cotton%20CloseUp.webp",
];

const sku1274PinkImages = [
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Pink%20Border%20Cotton%20CloseUp.webp",
];

const sku1274SageImages = [
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton.jpg",
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton%20Back.webp",
  "/saree/1274%20-%20Cream%20Sage%20Green%20Border%20Cotton%20CloseUp.webp",
];

const sku1297LimeImages = [
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti.webp",
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti%20Back%20View.webp",
  "/saree/1297%20-%20Lime%20Green%20Pink%20Border%20Cotton%20Buti%20CloseUp%20View.webp",
];

const sku1297MintImages = [
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti.webp",
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti%20Back%20view.webp",
  "/saree/1297%20-%20Mint%20Green%20Pink%20Border%20Cotton%20Buti%20CloseUp%20view.webp",
];

const SKU1311_FOLDER = "/saree/SKU1311%20Checks%20Butta%20Cotton%20Silk";
const SKU1312_FOLDER =
  "/saree/SKU1312%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border";

type SareeVariant = {
  code: string;
  label: string;
  swatch: string;
  image: string;
  images?: string[];
};

const sku1311Variants: SareeVariant[] = [
  {
    code: "1311-BK",
    label: "Black",
    swatch: "#1e1e22",
    image: `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Black%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
  {
    code: "1311-GB",
    label: "Grey Blue",
    swatch: "#5a738a",
    image: `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Grey%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
  {
    code: "1311-MR",
    label: "Maroon",
    swatch: "#5a141c",
    image: `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side%20%281%29.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side%20%282%29.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Maroon%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
    ],
  },
  {
    code: "1311-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
    images: [
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20side.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20back.webp`,
      `${SKU1311_FOLDER}/SKU1311%20Royal%20Blue%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border%20and%20Tassel%20Pallu%20closeup.webp`,
    ],
  },
];

const sku1312Variants: SareeVariant[] = [
  {
    code: "1312-BG",
    label: "Bottle Green",
    swatch: "#164232",
    image: `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk-Side.webp`,
    images: [
      `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk-Side.webp`,
      `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk-Back.webp`,
      `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk-CloseUp.webp`,
    ],
  },
  {
    code: "1312-TB",
    label: "Teal Blue",
    swatch: "#1c6b78",
    image: `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk-Side.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk-Back.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk-CloseUp.webp`,
    ],
  },
  {
    code: "1312-BL",
    label: "Blue",
    swatch: "#265599",
    image: `${SKU1312_FOLDER}/SKU1312%20Blue%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Blue%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Blue%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Blue%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Blue%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-DM",
    label: "Dark Maroon",
    swatch: "#4a1219",
    image: `${SKU1312_FOLDER}/SKU1312%20Dark%20Maroon%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Dark%20Maroon%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Dark%20Maroon%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Dark%20Maroon%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Dark%20Maroon%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-MR",
    label: "Maroon Red",
    swatch: "#8c1d28",
    image: `${SKU1312_FOLDER}/SKU1312%20Maroon%20Red%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Maroon%20Red%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Maroon%20Red%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Maroon%20Red%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Maroon%20Red%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${SKU1312_FOLDER}/SKU1312%20Navy%20Blue%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Navy%20Blue%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Navy%20Blue%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Navy%20Blue%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Navy%20Blue%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-PR",
    label: "Purple",
    swatch: "#633282",
    image: `${SKU1312_FOLDER}/SKU1312%20Purple%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Purple%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Purple%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Purple%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Purple%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-RG",
    label: "Rama Green",
    swatch: "#156d6b",
    image: `${SKU1312_FOLDER}/SKU1312%20Rama%20Green%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Rama%20Green%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rama%20Green%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rama%20Green%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rama%20Green%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-RP",
    label: "Rani Pink",
    swatch: "#b8286a",
    image: `${SKU1312_FOLDER}/SKU1312%20Rani%20Pink%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Rani%20Pink%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rani%20Pink%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rani%20Pink%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Rani%20Pink%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-TG",
    label: "Teal Green",
    swatch: "#1f7a6d",
    image: `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk%20Back%20%282%29.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Teal%20Green%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-WP",
    label: "Wine Purple",
    swatch: "#592347",
    image: `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk%20Side.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk%20Back.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk%20Back%20%282%29.webp`,
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
];

const heroBanners = [
  {
    src: "/saree/banner-new.png",
    alt: "Shri Sharda Saree Power Loom & Boutique Banner",
    kicker: "DIRECT POWER LOOM UNIT • KHAIRABAD BAZAR, MAU",
    title: "Quiet luxury, woven in Mau",
    subtitle: `Prepaid retail at flat ₹${PRICE_PER_SAREE} (${LENGTH_INFO}, shipping extra) with Razorpay & UPI, plus bulk B2B dispatch.`,
  },
  {
    src: sku1312Variants[0].image,
    alt: "Copper Zari Cotton Silk Saree 1312",
    kicker: "NEW ARRIVAL • SKU 1312 (11 SHADES)",
    title: "Copper Zari Cotton Silk — 1312",
    subtitle: `11 shades (${LENGTH_INFO}) with Front, Side, Back & CloseUp gallery.`,
  },
  {
    src: sku1311Variants[0].image,
    alt: "Checks Butta Cotton Silk Saree 1311",
    kicker: "NEW ARRIVAL • SKU 1311 (4 SHADES)",
    title: "Checks Butta Cotton Silk — 1311",
    subtitle: `Black, Grey Blue, Maroon & Royal Blue (${LENGTH_INFO}) with Copper Zari Border & Tassel Pallu.`,
  },
  {
    src: sku1298BlackImages[0],
    alt: "Paisley Buta Copper Zari Border Soft Silk Saree 1298",
    kicker: "NEW ARRIVAL • SKU 1298 (6 SHADES)",
    title: "Paisley Buta Copper Zari Silk — 1298",
    subtitle: `Black, Blue, Dark Purple, Mauve, Purple & Red (${LENGTH_INFO}) with Front, Back & CloseUp gallery.`,
  },
  {
    src: sku1274GreenImages[0],
    alt: "Cream Border Cotton Saree 1274",
    kicker: "NEW ARRIVAL • SKU 1274 (4 SHADES)",
    title: "Cream Border Cotton — 1274",
    subtitle: `Green, Lavender, Pink & Sage Green borders (${LENGTH_INFO}) with Front, Back & CloseUp gallery.`,
  },
  {
    src: copper1268BottleGreenImages[0],
    alt: "Copper Zari Floral Buta Banarasi Saree 1268",
    kicker: "NEW ARRIVAL • SKU 1268 (7 SHADES)",
    title: "Copper Zari Floral Buta Banarasi",
    subtitle: `Soft silk Banarasi weave (${LENGTH_INFO}) in Bottle Green, Teal Blue, Maroon, Navy, Olive, Purple & Royal Blue.`,
  },
  {
    src: sku1297LimeImages[0],
    alt: "Cotton Buti Pink Border Saree 1297",
    kicker: "NEW ARRIVAL • SKU 1297 (2 SHADES)",
    title: "Cotton Buti Pink Border — 1297",
    subtitle: `Fresh Lime Green & Mint Green weaves (${LENGTH_INFO}) with contrast pink border & closeup gallery.`,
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
  variants?: SareeVariant[];
};

type BagEntry = {
  key: string;
  item: SareeItem;
  qty: number;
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

type TrackedOrder = {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  pincode: string;
  itemsSummary: string;
  totalAmount: number;
  paymentRef?: string;
  awb?: string;
  courierName?: string;
  stageIndex: number;
  source: "local" | "shiprocket";
};

type PolicyKey = "privacy" | "shipping" | "terms" | null;

const TRACKING_STEPS = [
  "Order Placed",
  "Loom QC & Packing",
  "Picked Up",
  "In Transit",
  "Delivered",
];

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

const b2bFeatureCards = [
  {
    title: "MOQ & Set Options",
    desc: "Assorted color sets and volume slabs quoted on WhatsApp based on quantity.",
  },
  {
    title: "Custom Shade Weaving",
    desc: "Border, pallu, and shade coordination for boutiques and repeat B2B buyers.",
  },
  {
    title: "Transport & Courier",
    desc: "Single-piece courier for retail; transport/parcel dispatch for bulk orders (shipping charges apply).",
  },
  {
    title: "Prepaid UPI & Razorpay",
    desc: "Direct UPI checkout, Razorpay popup, optional QR code, and reseller billing.",
  },
];

const sku1298Variants: SareeVariant[] = [
  { code: "1298-BK", label: "Black", swatch: "#1e1e22", image: sku1298BlackImages[0], images: sku1298BlackImages },
  { code: "1298-BL", label: "Blue", swatch: "#265599", image: sku1298BlueImages[0], images: sku1298BlueImages },
  { code: "1298-DP", label: "Dark Purple", swatch: "#3b1d54", image: sku1298DarkPurpleImages[0], images: sku1298DarkPurpleImages },
  { code: "1298-MV", label: "Mauve", swatch: "#9e6b7c", image: sku1298MauveImages[0], images: sku1298MauveImages },
  { code: "1298-PR", label: "Purple", swatch: "#633282", image: sku1298PurpleImages[0], images: sku1298PurpleImages },
  { code: "1298-RD", label: "Red", swatch: "#9e1b24", image: sku1298RedImages[0], images: sku1298RedImages },
];

const sku1274Variants: SareeVariant[] = [
  { code: "1274-CG", label: "Cream Green Border", swatch: "#4f8a5b", image: sku1274GreenImages[0], images: sku1274GreenImages },
  { code: "1274-CL", label: "Cream Lavender Border", swatch: "#9c88c4", image: sku1274LavenderImages[0], images: sku1274LavenderImages },
  { code: "1274-CP", label: "Cream Pink Border", swatch: "#d47a9a", image: sku1274PinkImages[0], images: sku1274PinkImages },
  { code: "1274-CS", label: "Cream Sage Green Border", swatch: "#7b9b82", image: sku1274SageImages[0], images: sku1274SageImages },
];

const sku1297Variants: SareeVariant[] = [
  { code: "1297-LG", label: "Lime Green", swatch: "#8ab82e", image: sku1297LimeImages[0], images: sku1297LimeImages },
  { code: "1297-MG", label: "Mint Green", swatch: "#6bc2a3", image: sku1297MintImages[0], images: sku1297MintImages },
];

const sku1133Variants: SareeVariant[] = [
  { code: "1133-A", label: "Rose & Peach", swatch: "#e09f9f", image: "/saree/cs-1133-rose-peach.jpg" },
  { code: "1133-B", label: "Sky & Rust", swatch: "#8fb3c9", image: "/saree/cs-1133-sky-rust.jpg" },
  { code: "1133-C", label: "Mustard & Rose", swatch: "#d4a843", image: "/saree/cs-1133-mustard-rose.jpg" },
  { code: "1133-D", label: "Rust & Sky", swatch: "#b55d3d", image: "/saree/cs-1133-rust-sky.jpg" },
  { code: "1133-E", label: "Pista & Rose", swatch: "#9cb89c", image: "/saree/cs-1133-pista-rose.jpg" },
  { code: "1133-F", label: "Berry & Pista", swatch: "#8a3b58", image: "/saree/cs-1133-berry-pista.jpg" },
];

const sku1261Variants: SareeVariant[] = [
  { code: "1261-A", label: "Lavender & Teal", swatch: "#9a86b8", image: "/saree/saree-lavender-teal.jpg" },
  { code: "1261-B", label: "Rose Pink & Teal", swatch: "#d97a96", image: "/saree/saree-rose-teal.jpg" },
  { code: "1261-C", label: "Dusty Rose & Purple", swatch: "#b87a8a", image: "/saree/saree-dusty-rose-purple.jpg" },
  { code: "1261-D", label: "Pistachio Green & Purple", swatch: "#97b387", image: "/saree/saree-pista-purple.jpg" },
  { code: "1261-E", label: "Royal Blue & Purple", swatch: "#36569c", image: "/saree/saree-royal-blue-purple.jpg" },
  { code: "1261-F", label: "Mustard & Purple", swatch: "#cca035", image: "/saree/saree-mustard-purple.jpg" },
];

const all1268Images = copper1268Variants.map((x) => x.image);
const sku1268Variants: SareeVariant[] = copper1268Variants.map((v) => ({
  ...v,
  images: v.images?.length ? v.images : all1268Images,
}));

const collections: SareeItem[] = [
  {
    id: "copper-zari-1312",
    code: "1312-BG",
    category: "Cotton Silk",
    badge: "SKU 1312 • 11 Shades",
    title: "Copper Zari Cotton Silk — 1312",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Cotton silk weave with copper zari border",
    borderInfo: "Copper zari border & pallu",
    note: "11 shades — Front, Side, Back & CloseUp",
    image: sku1312Variants[0].image,
    variants: sku1312Variants,
  },
  {
    id: "checks-butta-1311",
    code: "1311-BK",
    category: "Cotton Silk",
    badge: "SKU 1311 • 4 Shades",
    title: "Checks Butta Cotton Silk — 1311",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Checks butta cotton silk weave with tassel pallu",
    borderInfo: "Copper zari border & pallu",
    note: "Black, Grey Blue, Maroon & Royal Blue — Front, Side, Back & CloseUp",
    image: sku1311Variants[0].image,
    variants: sku1311Variants,
  },
  {
    id: "paisley-copper-1298",
    code: "1298-BK",
    category: "Banarasi Silk",
    badge: "SKU 1298 • 6 Shades",
    title: "Paisley Buta Copper Zari Silk — 1298",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft silk weave with woven paisley buta motifs",
    borderInfo: "Copper zari border & pallu",
    note: "Black, Blue, Dark Purple, Mauve, Purple & Red — Front, Back & CloseUp",
    image: sku1298Variants[0].image,
    variants: sku1298Variants,
  },
  {
    id: "cream-cotton-1274",
    code: "1274-CG",
    category: "Cotton Silk",
    badge: "SKU 1274 • 4 Shades",
    title: "Cream Border Cotton — 1274",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cream cotton weave with contrast border",
    borderInfo: "Green, Lavender, Pink & Sage Green borders",
    note: "4 shades — tap photo to see all colors & views",
    image: sku1274Variants[0].image,
    variants: sku1274Variants,
  },
  {
    id: "copper-zari-1268",
    code: "1268-BG",
    category: "Banarasi Silk",
    badge: "Copper Zari • 7 Shades",
    title: "Copper Zari Floral Buta Banarasi — 1268",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft silk Banarasi weave with copper zari floral buta",
    borderInfo: "Traditional woven border & pallu",
    note: "7 shades (Bottle Green & Teal Blue with Back/CloseUp views)",
    image: sku1268Variants[0].image,
    variants: sku1268Variants,
  },
  {
    id: "cotton-buti-1297",
    code: "1297-LG",
    category: "Cotton Silk",
    badge: "SKU 1297 • 2 Shades",
    title: "Pink Border Cotton Buti — 1297",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cotton silk weave with woven buti motifs",
    borderInfo: "Contrast pink woven border & matching pallu",
    note: "Lime Green & Mint Green — tap photo to see details",
    image: sku1297Variants[0].image,
    variants: sku1297Variants,
  },
  {
    id: "powerloom-saree",
    code: "SSS-PL-699",
    category: "Powerloom",
    badge: "Powerloom",
    title: "Powerloom Saree",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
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
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cotton-silk weave with subtle motifs",
    borderInfo: "Zari border with pallu & tassels",
    note: "6 shades available",
    image: sku1133Variants[0].image,
    variants: sku1133Variants,
  },
  {
    id: "cs-1261-set",
    code: "1261-A",
    category: "Powerloom",
    badge: "SKU 1261 • 6 Shades",
    title: "Zari Border Loom — SKU 1261",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Powerloom weave with contrast zari border",
    borderInfo: "Woven pallu with tassels",
    note: "6 shades available",
    image: sku1261Variants[0].image,
    variants: sku1261Variants,
  },
];

const lookbookCards = [
  {
    tag: "Checks Cotton • 1311",
    title: "Checks Butta Cotton Silk",
    caption: "4 shades • Copper zari & tassel pallu.",
    category: "Cotton Silk" as const,
    images: sku1311Variants.map((v) => v.image),
  },
  {
    tag: "Paisley Silk • 1298",
    title: "Copper Zari Paisley Buta",
    caption: "6 shades • Front, Back & CloseUp.",
    category: "Banarasi Silk" as const,
    images: sku1298Variants.map((v) => v.image),
  },
  {
    tag: "Copper Zari • 1268",
    title: "Banarasi Floral Buta",
    caption: "All 7 shades rotating • Soft silk weave.",
    category: "Banarasi Silk" as const,
    images: copper1268Variants.map((v) => v.image),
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
    updated: "Last updated: December 26, 2026",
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
    updated: "Last updated: December 26, 2026",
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
    title: "Terms & Conditions",
    updated: "Last updated: December 26, 2026",
    sections: [
      {
        heading: "Specs, Pricing & Shades",
        points: [
          `Each saree includes ${LENGTH_INFO} at flat ₹699 (shipping charges extra).`,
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

function buildBagWhatsAppUrl(
  entries: BagEntry[],
  form: CustomerOrderForm,
  shippingInfo: string,
  orderId: string
) {
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const itemLines = entries.flatMap((e) => [
    `- ${e.item.title} (${e.item.code}) x ${e.qty} = ₹${e.item.price * e.qty} [${LENGTH_INFO}]`,
    `  Photo: ${SITE_URL}${e.item.image}`,
  ]);

  const lines = [
    "*Shri Sharda Saree — Order Confirmation*",
    `Order ID: ${orderId}`,
    ...itemLines,
    `Total Sarees: ${totalQty}`,
    `Subtotal: ₹${subtotal} (Shipping Charges Extra)`,
    ...(shippingInfo ? [`Courier Quote: ${shippingInfo}`] : []),
    `GST: 5% (HSN 5407)`,
    `UPI ID: ${UPI_ID}`,
    `UTR / Payment Ref : ${form.utrNumber.trim() || "(Will share screenshot)"}`,
    ...(form.isReselling
      ? [
          "Reselling Order: YES",
          `Final Price to Collect: ₹${form.resellFinalPrice.trim() || subtotal}`,
        ]
      : []),
    "",
    "• Prepaid Only — Cash On Delivery Not Available ❌",
    "• Delivery in 3 to 5 days via courier",
    "",
    "*Shipping Details:*",
    `Full Name : ${form.fullName.trim()}`,
    `Full Address : ${form.fullAddress.trim()}`,
    `Landmark : ${form.landmark.trim()}`,
    `Area Pincode : ${form.areaPincode.trim()}`,
    `Calling No. : ${form.callingNo.trim()}`,
    `Alternative Mo. No. : ${form.alternativeNo.trim()}`,
  ];

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(lines.join("\n"))
  );
}

function buildRetailWhatsAppUrl(
  item?: SareeItem,
  form?: CustomerOrderForm,
  shippingInfo?: string,
  orderId?: string
) {
  if (item) {
    return buildBagWhatsAppUrl(
      [{ key: `${item.id}-${item.code}`, item, qty: 1 }],
      form ?? emptyOrderForm,
      shippingInfo ?? "",
      orderId ?? `SSS-${Date.now()}`
    );
  }
  const lines = [
    "*Shri Sharda Saree Atelier*",
    `Inquiry For: Saree Collection (${LENGTH_INFO}, Flat ₹${PRICE_PER_SAREE}, Shipping Extra)`,
    `Email: ${SUPPORT_EMAIL}`,
    `UPI ID: ${UPI_ID}`,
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
    `Spec: ${LENGTH_INFO}`,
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
  const [themeName, setThemeName] = useState<ThemeKey>("royal-maroon");
  const [activeBanner, setActiveBanner] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const [lookbookSlideIndices, setlookbookSlideIndices] = useState<number[]>([
    0, 0, 0,
  ]);

  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SareeItem["category"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cardVariantMap, setCardVariantMap] = useState<Record<string, string>>({
    "copper-zari-1312": sku1312Variants[0].code,
    "checks-butta-1311": sku1311Variants[0].code,
    "paisley-copper-1298": sku1298Variants[0].code,
    "cream-cotton-1274": sku1274Variants[0].code,
    "copper-zari-1268": sku1268Variants[0].code,
    "cotton-buti-1297": sku1297Variants[0].code,
    "cs-1133-set": sku1133Variants[0].code,
    "cs-1261-set": sku1261Variants[0].code,
  });

  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagToast, setBagToast] = useState<string>("");

  const [trackedOrders, setTrackedOrders] = useState<TrackedOrder[]>([]);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [trackInput, setTrackInput] = useState("");
  const [trackResult, setTrackResult] = useState<TrackedOrder | null>(null);
  const [trackStatusMsg, setTrackStatusMsg] = useState("");
  const [fetchingTrack, setFetchingTrack] = useState(false);

  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(
    null
  );
  const [isBagCheckout, setIsBagCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  const [shippingQuote, setShippingQuote] = useState<string>("");
  const [checkingShipping, setCheckingShipping] = useState(false);
  const [bookingOrder, setBookingOrder] = useState(false);

  const [wholesaleItem, setWholesaleItem] = useState<SareeItem | null | "ALL">(
    null
  );
  const [wholesaleForm, setWholesaleForm] =
    useState<WholesaleForm>(emptyWholesaleForm);

  const [openPolicy, setOpenPolicy] = useState<PolicyKey>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeName);
  }, [themeName]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setlookbookSlideIndices((prev) =>
        prev.map((idx, cardIdx) => {
          const total = lookbookCards[cardIdx]?.images.length || 1;
          return (idx + 1) % total;
        })
      );
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TrackedOrder[];
        if (Array.isArray(parsed)) setTrackedOrders(parsed);
      }
      const rawBag = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (rawBag) {
        const parsedBag = JSON.parse(rawBag) as BagEntry[];
        if (Array.isArray(parsedBag)) setBagEntries(parsedBag);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function saveOrderRecord(order: TrackedOrder) {
    setTrackedOrders((prev) => {
      const withoutDup = prev.filter((o) => o.orderId !== order.orderId);
      const next = [order, ...withoutDup].slice(0, 20);
      try {
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setTrackResult(order);
  }

  useEffect(() => {
    if (pauseBanner || heroBanners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const bagCount = bagEntries.reduce((sum, e) => sum + e.qty, 0);
  const bagSubtotal = bagEntries.reduce(
    (sum, e) => sum + e.item.price * e.qty,
    0
  );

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

  function resolveItemWithVariant(
    item: SareeItem,
    overrideCode?: string | null
  ): SareeItem {
    if (!item.variants?.length) return item;
    const code =
      overrideCode ?? cardVariantMap[item.id] ?? item.variants[0].code;
    const chosen =
      item.variants.find((v) => v.code === code) ?? item.variants[0];
    return {
      ...item,
      code: chosen.code,
      title: `${item.category} — ${chosen.label} (${chosen.code})`,
      image: chosen.image,
    };
  }

  function addToBag(item: SareeItem, overrideCode?: string | null) {
    const resolved = resolveItemWithVariant(item, overrideCode);
    const key = `${resolved.id}-${resolved.code}`;
    setBagEntries((prev) => {
      const existing = prev.find((e) => e.key === key);
      const next = existing
        ? prev.map((e) => (e.key === key ? { ...e, qty: e.qty + 1 } : e))
        : [...prev, { key, item: resolved, qty: 1 }];
      try {
        window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setBagToast(`Added ${resolved.code} to bag`);
    window.setTimeout(() => setBagToast(""), 2000);
  }

  function updateBagQty(key: string, delta: number) {
    setBagEntries((prev) => {
      const next = prev
        .map((e) => (e.key === key ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0);
      try {
        window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function openOrderModal(item: SareeItem, overrideCode?: string | null) {
    const finalItem = resolveItemWithVariant(item, overrideCode);
    setBagOpen(false);
    setIsBagCheckout(false);
    setActiveOrderSaree(finalItem);
    setOrderForm(emptyOrderForm);
    setShippingQuote("");
    setCopiedUpi(false);
    setShowQr(false);
    setRazorpayLoading(false);
  }

  function openBagCheckoutModal() {
    if (bagEntries.length === 0) return;
    setBagOpen(false);
    setIsBagCheckout(true);
    setActiveOrderSaree(bagEntries[0].item);
    setOrderForm(emptyOrderForm);
    setShippingQuote("");
    setCopiedUpi(false);
    setShowQr(false);
    setRazorpayLoading(false);
  }

  function openWholesaleModal(item: SareeItem | "ALL") {
    const finalItem = item === "ALL" ? "ALL" : resolveItemWithVariant(item);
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

  async function checkShiprocketServiceability() {
    const pin = orderForm.areaPincode.trim();
    if (!/^\d{6}$/.test(pin)) {
      setShippingQuote("Enter valid 6-digit pincode");
      return;
    }
    const totalWeight = isBagCheckout
      ? Math.max(0.75, bagCount * 0.75)
      : 0.75;
    try {
      setCheckingShipping(true);
      const res = await fetch(
        `/api/shipping?pincode=${encodeURIComponent(pin)}&weight=${totalWeight}&cod=0`
      );
      const data = await res.json();
      const couriers = data?.data?.available_courier_companies || [];
      if (res.ok && couriers.length > 0) {
        const best = [...couriers].sort(
          (a, b) =>
            Number(a.rate ?? a.freight_charge ?? 999) -
            Number(b.rate ?? b.freight_charge ?? 999)
        )[0];
        setShippingQuote(
          `${best.courier_name} • ₹${best.rate ?? best.freight_charge} • ETD ${best.etd}`
        );
      } else {
        setShippingQuote("Serviceability unavailable for this pincode");
      }
    } catch {
      setShippingQuote("Could not check pincode right now");
    } finally {
      setCheckingShipping(false);
    }
  }

  async function bookShiprocketOrder(item: SareeItem) {
    if (
      !orderForm.fullName.trim() ||
      !/^\d{10}$/.test(orderForm.callingNo.trim()) ||
      !orderForm.fullAddress.trim() ||
      !/^\d{6}$/.test(orderForm.areaPincode.trim())
    ) {
      alert("Fill Full Name, 10-digit Calling No., Address, and 6-digit Pincode.");
      return;
    }

    const orderId = `SSS-${Date.now()}`;
    const itemsToShip = isBagCheckout
      ? bagEntries.map((e) => ({
          name: e.item.title,
          sku: e.item.code,
          units: e.qty,
          selling_price: e.item.price,
        }))
      : [
          {
            name: item.title,
            sku: item.code,
            units: 1,
            selling_price: item.price,
          },
        ];

    const subtotal = itemsToShip.reduce(
      (sum, it) => sum + it.selling_price * it.units,
      0
    );
    const totalUnits = itemsToShip.reduce((sum, it) => sum + it.units, 0);

    try {
      setBookingOrder(true);
      const payload = {
        order_id: orderId,
        order_date: new Date().toISOString().slice(0, 16).replace("T", " "),
        pickup_location: "work",
        billing_customer_name: orderForm.fullName.trim(),
        billing_last_name: "",
        billing_address: `${orderForm.fullAddress.trim()}${
          orderForm.landmark ? `, ${orderForm.landmark.trim()}` : ""
        }`,
        billing_city: "Mau",
        billing_pincode: orderForm.areaPincode.trim(),
        billing_state: "Uttar Pradesh",
        billing_country: "India",
        billing_email: SUPPORT_EMAIL,
        billing_phone: orderForm.callingNo.trim(),
        shipping_is_billing: true,
        order_items: itemsToShip,
        payment_method: "Prepaid",
        sub_total: subtotal,
        length: 35,
        breadth: 28,
        height: Math.min(35, Math.max(5, totalUnits * 5)),
        weight: Math.max(0.75, totalUnits * 0.75),
      };

      const res = await fetch("/api/shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data?.order_id) {
        saveOrderRecord({
          orderId: String(data.order_id),
          createdAt: new Date().toLocaleString("en-IN"),
          customerName: orderForm.fullName.trim(),
          phone: orderForm.callingNo.trim(),
          pincode: orderForm.areaPincode.trim(),
          itemsSummary: itemsToShip
            .map((i) => `${i.name} x${i.units}`)
            .join(", "),
          totalAmount: subtotal,
          paymentRef: orderForm.utrNumber.trim() || undefined,
          awb: data?.awb_code ? String(data.awb_code) : undefined,
          courierName: data?.courier_name
            ? String(data.courier_name)
            : "Shiprocket",
          stageIndex: 1,
          source: "shiprocket",
        });
        setTrackModalOpen(true);
        alert(`Shiprocket order created: #${data.order_id}`);
      } else {
        alert(data?.message || data?.error || "Shiprocket booking failed.");
      }
    } catch {
      alert("Error connecting to Shiprocket API.");
    } finally {
      setBookingOrder(false);
    }
  }

  function recordOrderAndOpenWhatsApp(
    item: SareeItem,
    form: CustomerOrderForm,
    paymentRef?: string
  ) {
    const orderId = `SSS-${Date.now()}`;
    const entries: BagEntry[] = isBagCheckout
      ? bagEntries
      : [{ key: `${item.id}-${item.code}`, item, qty: 1 }];
    const totalAmount = entries.reduce(
      (sum, e) => sum + e.item.price * e.qty,
      0
    );

    saveOrderRecord({
      orderId,
      createdAt: new Date().toLocaleString("en-IN"),
      customerName: form.fullName.trim() || "Customer",
      phone: form.callingNo.trim(),
      pincode: form.areaPincode.trim(),
      itemsSummary: entries.map((e) => `${e.item.title} x${e.qty}`).join(", "),
      totalAmount,
      paymentRef: paymentRef || form.utrNumber.trim() || undefined,
      stageIndex: 0,
      source: "local",
    });

    const url = isBagCheckout
      ? buildBagWhatsAppUrl(bagEntries, form, shippingQuote, orderId)
      : buildRetailWhatsAppUrl(item, form, shippingQuote, orderId);

    window.open(url, "_blank", "noopener,noreferrer");
    if (isBagCheckout) {
      setBagEntries([]);
      try {
        window.localStorage.removeItem(BAG_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    setActiveOrderSaree(null);
    setIsBagCheckout(false);
    setTrackModalOpen(true);
  }

  async function handleRazorpayPayment(item: SareeItem) {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      alert("Razorpay Key ID set nahi hai. Vercel mein Redeploy karein.");
      return;
    }

    const payAmount = isBagCheckout ? bagSubtotal : item.price;
    const desc = isBagCheckout
      ? `${bagCount} Sarees (${bagEntries.map((e) => e.item.code).join(", ")})`
      : `${item.title} (${item.code})`;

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
          amount: payAmount,
          sareeTitle: desc,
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
        description: desc,
        order_id: orderData.id,
        prefill: {
          name: orderForm.fullName,
          contact: orderForm.callingNo,
        },
        theme: { color: "#4a151b" },
        handler: (response: { razorpay_payment_id?: string }) => {
          const updatedForm = {
            ...orderForm,
            utrNumber: response.razorpay_payment_id || orderForm.utrNumber,
          };
          setOrderForm(updatedForm);
          recordOrderAndOpenWhatsApp(
            item,
            updatedForm,
            response.razorpay_payment_id
          );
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
    recordOrderAndOpenWhatsApp(activeOrderSaree, orderForm);
  }

  async function handleTrackLookup(e: React.FormEvent) {
    e.preventDefault();
    const q = trackInput.trim();
    setTrackStatusMsg("");
    if (!q) return;

    const localMatch = trackedOrders.find(
      (o) =>
        o.orderId.toLowerCase() === q.toLowerCase() ||
        o.phone === q ||
        (o.awb && o.awb.toLowerCase() === q.toLowerCase())
    );
    if (localMatch) {
      setTrackResult(localMatch);
    }

    try {
      setFetchingTrack(true);
      const res = await fetch(
        `/api/shipping?track=${encodeURIComponent(q)}`
      );
      if (res.ok) {
        const data = await res.json();
        const statusText =
          data?.tracking_data?.shipment_track?.[0]?.current_status ||
          data?.status;
        if (statusText) {
          const mappedStage = statusText.toLowerCase().includes("deliver")
            ? 4
            : statusText.toLowerCase().includes("transit")
              ? 3
              : statusText.toLowerCase().includes("pick")
                ? 2
                : 1;
          const merged: TrackedOrder = {
            orderId: localMatch?.orderId || q,
            createdAt: localMatch?.createdAt || "Live Shiprocket",
            customerName: localMatch?.customerName || "Customer",
            phone: localMatch?.phone || "",
            pincode: localMatch?.pincode || "",
            itemsSummary: localMatch?.itemsSummary || "Saree Parcel",
            totalAmount: localMatch?.totalAmount || PRICE_PER_SAREE,
            awb: data?.awb_code || localMatch?.awb,
            courierName: data?.courier_name || "Shiprocket",
            stageIndex: mappedStage,
            source: "shiprocket",
          };
          setTrackResult(merged);
          setTrackStatusMsg(`Live Status: ${statusText}`);
          return;
        }
      }
      if (!localMatch) {
        setTrackStatusMsg(
          "Is device par order nahi mila. WhatsApp par Order ID bhej kar live tracking le sakte hain."
        );
      }
    } catch {
      if (!localMatch) {
        setTrackStatusMsg("Tracking API reachable nahi hai.");
      }
    } finally {
      setFetchingTrack(false);
    }
  }

  function handleWholesaleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const item = wholesaleItem && wholesaleItem !== "ALL" ? wholesaleItem : null;
    const url = buildWholesaleWhatsAppUrl(item, wholesaleForm);
    window.open(url, "_blank", "noopener,noreferrer");
    setWholesaleItem(null);
  }

  const currentBanner = heroBanners[activeBanner];
  const checkoutAmount = isBagCheckout
    ? bagSubtotal
    : activeOrderSaree?.price ?? PRICE_PER_SAREE;

  return (
    <main className="min-h-screen bg-[var(--bg-page)] pb-16 text-[var(--text-main)] md:pb-0">
      <div className="border-b border-[var(--accent)]/35 bg-[var(--dark-panel)] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent-soft)]">
        DIRECT FROM LOOM &nbsp;•&nbsp; ₹{PRICE_PER_SAREE} ({LENGTH_INFO})
        &nbsp;•&nbsp; GST 5% (HSN 5407) &nbsp;•&nbsp; PREPAID ONLY &nbsp;•&nbsp;
        MAU ({PICKUP_PINCODE})
      </div>

      <header className="sticky top-0 z-20 border-b border-[var(--accent)]/35 bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center gap-2 px-4 py-4 sm:px-8">
          <nav className="hidden items-center gap-6 text-[12px] font-medium tracking-[0.08em] text-[var(--text-muted)] md:flex">
            <a
              href="#lookbook"
              className="whitespace-nowrap transition hover:text-[var(--text-main)]"
            >
              Lookbook
            </a>
            <a
              href="/shop"
              className="whitespace-nowrap transition hover:text-[var(--text-main)]"
            >
              Shop
            </a>
            <a
              href="#wholesale-b2b"
              className="whitespace-nowrap transition hover:text-[var(--text-main)]"
            >
              Wholesale
            </a>
          </nav>

          <div className="col-span-2 md:col-span-1 md:text-center">
            <a
              href="#"
              className="inline-block border-b border-[var(--accent)] pb-0.5 font-[family-name:var(--font-playfair)] text-lg font-bold tracking-[0.12em] text-[var(--text-main)] sm:text-2xl"
            >
              SHRI SHARDA SAREE
            </a>
            <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.3em] text-[var(--text-muted)]">
              ROYAL LOOM • MAU
            </p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setTrackResult(trackedOrders[0] ?? null);
                setTrackModalOpen(true);
              }}
              className="shrink-0 whitespace-nowrap rounded-sm border border-[var(--accent)] bg-[var(--bg-surface)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-main)] transition hover:bg-[var(--bg-soft)]"
            >
              Track ({trackedOrders.length})
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="shrink-0 whitespace-nowrap rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-soft)] transition"
            >
              Bag ({bagCount})
            </button>
          </div>
        </div>

        <div className="border-t border-[var(--accent)]/20 bg-[var(--bg-soft)] px-4 py-2">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] sm:px-4">
            <span className="font-medium text-[var(--text-muted)]">
              Theme Switcher:
            </span>
            <div className="flex items-center gap-1.5">
              {(["ivory-zari", "royal-maroon", "emerald-gold"] as const).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setThemeName(t)}
                    className={
                      themeName === t
                        ? "rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-soft)]"
                        : "rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--text-main)]"
                    }
                  >
                    {themeLabels[t]}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </header>

      {bagToast && (
        <div className="fixed top-24 right-5 z-40 rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2.5 text-xs font-medium text-[var(--accent-soft)] shadow-lg">
          {bagToast}
        </div>
      )}

      <section className="relative w-full overflow-hidden bg-[var(--dark-panel)]">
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
                  src={withImgVer(banner.src)}
                  alt={banner.alt}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = withImgVer("/saree/banner-new.png");
                  }}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous banner"
            onClick={() =>
              setActiveBanner(
                (prev) => (prev - 1 + heroBanners.length) % heroBanners.length
              )
            }
            className="absolute top-1/2 left-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-soft)]/50 bg-black/55 text-white transition hover:border-[var(--accent-soft)] sm:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() =>
              setActiveBanner((prev) => (prev + 1) % heroBanners.length)
            }
            className="absolute top-1/2 right-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-soft)]/50 bg-black/55 text-white transition hover:border-[var(--accent-soft)] sm:flex"
          >
            ›
          </button>

          <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-14 sm:justify-center sm:px-14 sm:pb-0">
            <div className="max-w-xl rounded-sm border border-[var(--accent)]/50 bg-black/55 p-6 backdrop-blur-[3px] sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--accent-soft)]">
                {currentBanner.kicker}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.12] text-white sm:text-5xl">
                {currentBanner.title}
              </h1>
              <p className="mt-3.5 text-sm leading-relaxed text-[#ede3d8] sm:text-base">
                {currentBanner.subtitle}
              </p>

              <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
                <a
                  href="#collections"
                  className="rounded-sm bg-[var(--accent-soft)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--dark-panel)] transition hover:bg-white"
                >
                  Shop Retail • ₹{PRICE_PER_SAREE}
                </a>
                <button
                  type="button"
                  onClick={() => openWholesaleModal("ALL")}
                  className="rounded-sm border border-[var(--accent-soft)]/80 bg-transparent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-soft)] transition hover:border-white hover:bg-black/40"
                >
                  Wholesale / B2B
                </button>
              </div>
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
                    ? "h-1.5 w-8 rounded-full bg-[var(--accent-soft)] transition-all"
                    : "h-1.5 w-1.5 rounded-full bg-white/45 transition-all hover:bg-white/80"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--accent)]/30 bg-[var(--bg-soft)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[var(--accent)]/25 sm:grid-cols-4">
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">{LENGTH_INFO}</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Full drape + blouse piece
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">Prepaid only</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Razorpay, UPI &amp; QR checkout
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">
              Live order tracking
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Order ID &amp; Shiprocket stages
            </p>
          </div>
          <div className="flex flex-col items-center px-4 py-6 text-center">
            <p className="text-xs font-semibold tracking-wide">
              100% Authentic loom
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              Direct from Khairabad Bazar, Mau
            </p>
          </div>
        </div>
      </section>

      <section id="lookbook" className="mx-auto max-w-7xl px-4 pt-14 pb-4 sm:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {lookbookCards.map((card, cardIdx) => {
            const currentIdx = lookbookSlideIndices[cardIdx] ?? 0;
            const currentImg = card.images[currentIdx] ?? card.images[0];
            const skuMatch = card.tag.match(/\d{4}/)?.[0] ?? "";
            const shopHref = skuMatch
              ? `/shop?category=${encodeURIComponent(card.category)}&q=${encodeURIComponent(skuMatch)}`
              : `/shop?category=${encodeURIComponent(card.category)}`;

            return (
              <div
                key={card.title}
                className="group relative h-80 overflow-hidden rounded-sm border border-[var(--accent)]/65 bg-[var(--dark-panel)] shadow-md sm:h-96"
              >
                <a href={shopHref} className="block h-full w-full text-left">
                  <img
                    src={withImgVer(currentImg)}
                    alt={card.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = withImgVer("/saree/Silk-saree.jpeg");
                    }}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute right-5 bottom-11 left-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                      {card.tag} • {currentIdx + 1}/{card.images.length}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-xl font-semibold">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#ede3d8]">{card.caption}</p>
                  </div>
                </a>

                <div className="absolute right-4 bottom-4 left-4 flex items-center gap-1">
                  {card.images.slice(0, 8).map((img, i) => (
                    <button
                      key={`${card.title}-${img}-${i}`}
                      type="button"
                      aria-label={`${card.title} photo ${i + 1}`}
                      onClick={() =>
                        setlookbookSlideIndices((prev) =>
                          prev.map((val, idx) => (idx === cardIdx ? i : val))
                        )
                      }
                      className={
                        i === currentIdx % 8
                          ? "h-1.5 flex-1 rounded-full bg-[var(--accent-soft)] transition-all"
                          : "h-1.5 flex-1 rounded-full bg-white/35 transition-all hover:bg-white/70"
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-6 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--text-muted)]">
          — The Edit —
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-5xl">
          Dressed for every moment
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          Flat ₹{PRICE_PER_SAREE} ({LENGTH_INFO}) with prepaid dispatch, live
          order tracking, and bulk B2B sets.
        </p>
      </section>

      <section
        id="collections"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--accent)]/30 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--text-muted)]">
              Curated Selection
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl font-semibold sm:text-4xl">
              Shop by weave
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saree or code (1312, 1311, 1298, 1274, 1268)..."
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-main)] focus:border-[var(--dark-panel)] focus:outline-none"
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
                        ? "rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--accent-soft)] transition"
                        : "rounded-sm border border-[var(--accent)]/35 bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-[var(--text-muted)] transition hover:border-[var(--accent)]"
                    }
                  >
                    {filterLabels[option]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const activeCode = cardVariantMap[item.id] ?? item.code;
            const activeVariant =
              item.variants?.find((v) => v.code === activeCode) ??
              item.variants?.[0] ??
              null;
            const displayImage = activeVariant?.image ?? item.image;
            const displayCode = activeVariant?.code ?? item.code;

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div>
                  <Link
                    href={`/product/${item.id}?shade=${encodeURIComponent(displayCode)}`}
                    className="relative block aspect-[3/4] w-full overflow-hidden bg-[var(--bg-soft)] text-left"
                    aria-label={`Open ${item.title}`}
                  >
                    <img
                      src={withImgVer(displayImage)}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = withImgVer("/saree/Silk-saree.jpeg");
                      }}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 rounded-sm border border-[var(--accent)]/70 bg-[var(--bg-page)]/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-main)]">
                      {item.badge}
                    </span>
                    <span className="absolute top-3 right-3 rounded-sm bg-black/80 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                      {item.lengthInfo}
                    </span>
                    <span className="absolute right-3 bottom-3 rounded-sm border border-[var(--accent-soft)]/50 bg-black/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-soft)] opacity-0 transition group-hover:opacity-100">
                      View Details &amp; Shades
                    </span>
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {displayCode} • {item.lengthInfo}
                      </p>
                      <span className="rounded-sm bg-[var(--bg-soft)] px-1.5 py-0.5 text-[9px] font-semibold uppercase text-[var(--text-muted)]">
                        GST 5%
                      </span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-lg font-semibold">
                      <Link
                        href={`/product/${item.id}?shade=${encodeURIComponent(displayCode)}`}
                        className="hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-semibold">
                      ₹{item.price}{" "}
                      <span className="text-xs font-normal text-[var(--text-muted)]">
                        + shipping
                      </span>
                    </p>

                    {item.variants && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {item.variants.map((v) => {
                          const selected = v.code === displayCode;
                          return (
                            <button
                              key={v.code}
                              type="button"
                              title={`${v.code} — ${v.label}`}
                              aria-label={`${v.code} — ${v.label}`}
                              onClick={() =>
                                setCardVariantMap((prev) => ({
                                  ...prev,
                                  [item.id]: v.code,
                                }))
                              }
                              style={{ backgroundColor: v.swatch }}
                              className={
                                selected
                                  ? "h-5 w-5 rounded-full ring-2 ring-[var(--dark-panel)] ring-offset-2 transition"
                                  : "h-5 w-5 rounded-full border border-black/15 opacity-80 transition hover:opacity-100"
                              }
                            />
                          );
                        })}
                        <span className="rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                          {activeVariant?.label}
                        </span>
                      </div>
                    )}

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.note}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 border-t border-[var(--accent)]/25 bg-[var(--bg-soft)] p-3.5">
                  <button
                    type="button"
                    onClick={() => openOrderModal(item, displayCode)}
                    className="rounded-sm bg-[var(--dark-panel)] px-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-soft)] transition"
                  >
                    Order
                  </button>
                  <button
                    type="button"
                    onClick={() => addToBag(item, displayCode)}
                    className="rounded-sm border border-[var(--accent)] bg-[var(--bg-surface)] px-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-main)] transition hover:bg-[var(--bg-soft)]"
                  >
                    + Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal(item)}
                    className="rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-surface)] px-2 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)] transition hover:border-[var(--dark-panel)] hover:text-[var(--text-main)]"
                  >
                    B2B
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[var(--accent)]/45 bg-[var(--dark-panel)] px-4 py-10 text-center text-[var(--accent-soft)] sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em]">
            Khairabad Bazar, Mau • {LENGTH_INFO} • HSN 5407
          </p>
          <p className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-medium italic text-white sm:text-3xl">
            &ldquo;Honest powerloom weaves, faithful shades, and direct dispatch
            from our loom to your doorstep.&rdquo;
          </p>
        </div>
      </section>

      <section
        id="wholesale-b2b"
        className="border-t border-[var(--accent)]/40 bg-[var(--dark-panel)] px-4 py-16 text-[var(--accent-soft)] sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em]">
                Direct Power Loom Supply
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-white sm:text-4xl">
                Wholesale &amp; Boutique B2B
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openWholesaleModal("ALL")}
              className="w-fit rounded-sm bg-[var(--accent-soft)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dark-panel)] transition hover:bg-white"
            >
              Request Wholesale Quote
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {b2bFeatureCards.map((card) => (
              <div
                key={card.title}
                className="rounded-sm border border-[var(--accent)]/35 bg-black/25 p-5"
              >
                <h3 className="font-semibold text-[var(--accent-soft)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="our-craft"
        className="border-t border-white/10 bg-[var(--footer-bg)] text-[#d6d8d2]"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-white">
                Need help choosing a saree or wholesale lot?
              </h3>
              <p className="mt-1 text-xs text-[#a3a89f]">
                Message us on WhatsApp or pay directly via Razorpay for instant
                dispatch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildRetailWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
              >
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => openOrderModal(collections[0])}
                className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#e5e7eb]"
              >
                Razorpay
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-b border-white/10 py-9 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                SHRI SHARDA SAREE
              </p>
              <p className="leading-relaxed text-[#a3a89f]">
                Powerloom sarees ({LENGTH_INFO}), retail ₹{PRICE_PER_SAREE}, and
                B2B wholesale dispatch from Khairabad Bazar, Mau, UP.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                SHOP
              </p>
              <ul className="space-y-1.5 text-[#a3a89f]">
                <li>
                  <a href="#collections" className="hover:text-white">
                    Retail ₹{PRICE_PER_SAREE}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTrackModalOpen(true)}
                    className="hover:text-white"
                  >
                    Track Order
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openWholesaleModal("ALL")}
                    className="hover:text-white"
                  >
                    Wholesale / B2B
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                HELP
              </p>
              <ul className="space-y-1.5 text-[#a3a89f]">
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

            <div className="space-y-1.5 text-[#a3a89f]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                CONTACT
              </p>
              <p>Khairabad Bazar, Mau, UP</p>
              <p>WhatsApp: +91 92367 60668</p>
              <p className="break-all">{SUPPORT_EMAIL}</p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-5 text-[11px] text-[#8f958c] sm:flex-row sm:items-center">
            <p>© 2026 Shri Sharda Saree. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a3a89f]">
                SECURE CHECKOUT
              </span>
              <span className="rounded-sm bg-white px-2.5 py-0.5 text-[11px] font-bold text-black">
                Razorpay
              </span>
              <span className="rounded-sm bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                UPI
              </span>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[var(--accent)]/50 bg-[var(--dark-panel)] text-[var(--accent-soft)] md:hidden">
        <a
          href="#collections"
          className="py-3 text-center text-[10px] font-semibold uppercase"
        >
          Shop
        </a>
        <button
          type="button"
          onClick={() => setTrackModalOpen(true)}
          className="py-3 text-center text-[10px] font-semibold uppercase"
        >
          Track
        </button>
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="py-3 text-center text-[10px] font-semibold uppercase"
        >
          Bag ({bagCount})
        </button>
        <a
          href={buildRetailWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="bg-[#16a34a] py-3 text-center text-[10px] font-semibold uppercase text-white"
        >
          WhatsApp
        </a>
      </div>

      {trackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm bg-white p-6 text-xs text-[#2b1d16]">
            <div className="flex items-start justify-between border-b border-[#efe9df] pb-3">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  Order Tracking
                </h3>
                <p className="text-[#7c5c4b]">
                  Order ID, AWB या फ़ोन नंबर से स्टेटस देखें
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTrackModalOpen(false)}
                className="text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleTrackLookup} className="mt-4 flex gap-2">
              <input
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
                placeholder="Enter SSS-... Order ID, AWB, or 10-digit Phone"
                className="flex-1 rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <button
                type="submit"
                disabled={fetchingTrack}
                className="rounded-sm bg-[var(--dark-panel)] px-4 py-2 font-semibold text-[var(--accent-soft)]"
              >
                {fetchingTrack ? "..." : "Track"}
              </button>
            </form>

            {trackStatusMsg && (
              <p className="mt-3 rounded-sm bg-[#f7f5f0] px-3 py-2 text-[#2b1d16]">
                {trackStatusMsg}
              </p>
            )}

            {trackResult && (
              <div className="mt-4 rounded-sm border border-[#e2d6c3] bg-[#fbf9f5] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[#2b1d16]">
                    Order #{trackResult.orderId}
                  </p>
                  <span className="rounded-sm bg-[var(--dark-panel)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-soft)]">
                    {TRACKING_STEPS[trackResult.stageIndex] ?? "Order Placed"}
                  </span>
                </div>
                <p className="mt-1 text-[#5c463b]">{trackResult.itemsSummary}</p>
                <p className="mt-1 text-[11px] text-[#7c5c4b]">
                  ₹{trackResult.totalAmount} • {trackResult.createdAt}
                  {trackResult.awb ? ` • AWB: ${trackResult.awb}` : ""}
                </p>

                <div className="mt-4 grid grid-cols-5 gap-1.5">
                  {TRACKING_STEPS.map((step, idx) => {
                    const done = idx <= trackResult.stageIndex;
                    return (
                      <div key={step} className="text-center">
                        <div
                          className={`mx-auto h-2 w-full rounded-full ${
                            done ? "bg-[#16a34a]" : "bg-[#dfd5c5]"
                          }`}
                        />
                        <p
                          className={`mt-1.5 text-[10px] leading-tight ${
                            done
                              ? "font-semibold text-[#2b1d16]"
                              : "text-[#8c7362]"
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {trackedOrders.length > 0 && (
              <div className="mt-5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7c5c4b]">
                  Recent Orders on This Device
                </p>
                {trackedOrders.map((o) => (
                  <button
                    key={o.orderId}
                    type="button"
                    onClick={() => setTrackResult(o)}
                    className="flex w-full items-center justify-between rounded-sm border border-[#efe9df] px-3 py-2 text-left hover:bg-[#f7f5f0]"
                  >
                    <div>
                      <p className="font-semibold text-[#2b1d16]">{o.orderId}</p>
                      <p className="text-[11px] text-[#7c5c4b]">
                        {o.itemsSummary}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#16a34a]">
                      {TRACKING_STEPS[o.stageIndex] ?? "Placed"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6 text-[#2b1d16]">
            <div className="flex items-center justify-between border-b border-[#efe9df] pb-4">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  Order Bag ({bagCount})
                </h3>
                <p className="text-xs text-[#7c5c4b]">
                  ₹{PRICE_PER_SAREE}/saree • {LENGTH_INFO}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {bagEntries.length === 0 ? (
                <p className="py-10 text-center text-xs text-[#7c5c4b]">
                  Bag खाली है। किसी साड़ी पर &ldquo;+ Bag&rdquo; दबाएँ।
                </p>
              ) : (
                bagEntries.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex items-center gap-3 rounded-sm border border-[#efe9df] p-3"
                  >
                    <img
                      src={withImgVer(entry.item.image)}
                      alt={entry.item.title}
                      className="h-16 w-12 rounded-sm object-cover object-top"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">
                        {entry.item.title}
                      </p>
                      <p className="text-[11px] text-[#7c5c4b]">
                        ₹{entry.item.price * entry.qty}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateBagQty(entry.key, -1)}
                        className="h-6 w-6 rounded-sm border border-[#dfd5c5] text-xs"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateBagQty(entry.key, 1)}
                        className="h-6 w-6 rounded-sm border border-[#dfd5c5] text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#efe9df] pt-4">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Subtotal</span>
                <span>₹{bagSubtotal}</span>
              </div>
              <button
                type="button"
                disabled={bagEntries.length === 0}
                onClick={openBagCheckoutModal}
                className="mt-3 w-full rounded-sm bg-[var(--dark-panel)] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-soft)] disabled:opacity-40"
              >
                Checkout Bag (Prepaid)
              </button>
            </div>
          </div>
        </div>
      )}

      {activeOrderSaree && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-sm bg-white p-6 text-[#2b1d16]">
            <div className="flex items-start justify-between gap-4 border-b border-[#efe9df] pb-3">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  {isBagCheckout
                    ? `Order Bag (${bagCount} Sarees)`
                    : activeOrderSaree.title}
                </h3>
                <p className="text-xs text-[#7c5c4b]">
                  ₹{checkoutAmount} • {LENGTH_INFO} • UPI: {UPI_ID}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveOrderSaree(null);
                  setIsBagCheckout(false);
                }}
                className="text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRetailSubmit} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full Name"
                  value={orderForm.fullName}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, fullName: e.target.value })
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
                <input
                  required
                  placeholder="Calling No. (10 digits)"
                  value={orderForm.callingNo}
                  onChange={(e) =>
                    setOrderForm({
                      ...orderForm,
                      callingNo: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
              </div>

              <textarea
                required
                rows={2}
                placeholder="Full Address"
                value={orderForm.fullAddress}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, fullAddress: e.target.value })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  placeholder="Landmark"
                  value={orderForm.landmark}
                  onChange={(e) =>
                    setOrderForm({ ...orderForm, landmark: e.target.value })
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
                <div className="flex gap-1.5">
                  <input
                    required
                    placeholder="Pincode"
                    value={orderForm.areaPincode}
                    onChange={(e) =>
                      setOrderForm({
                        ...orderForm,
                        areaPincode: e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6),
                      })
                    }
                    className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
                  />
                  <button
                    type="button"
                    onClick={checkShiprocketServiceability}
                    disabled={checkingShipping}
                    className="rounded-sm border border-[var(--dark-panel)] px-2.5 font-semibold"
                  >
                    {checkingShipping ? "..." : "Check"}
                  </button>
                </div>
                <input
                  placeholder="Alt Mobile"
                  value={orderForm.alternativeNo}
                  onChange={(e) =>
                    setOrderForm({
                      ...orderForm,
                      alternativeNo: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10),
                    })
                  }
                  className="rounded-sm border border-[#dfd5c5] px-3 py-2"
                />
              </div>

              {shippingQuote && (
                <p className="rounded-sm bg-[#f7f5f0] px-3 py-2 text-[11px] font-medium text-[#2b1d16]">
                  {shippingQuote}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 rounded-sm bg-[#f7f5f0] px-3 py-2">
                <label className="flex items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={orderForm.isReselling}
                    onChange={(e) =>
                      setOrderForm({
                        ...orderForm,
                        isReselling: e.target.checked,
                      })
                    }
                  />
                  Reselling Order
                </label>
                {orderForm.isReselling && (
                  <input
                    placeholder="Final price to collect (₹)"
                    value={orderForm.resellFinalPrice}
                    onChange={(e) =>
                      setOrderForm({
                        ...orderForm,
                        resellFinalPrice: e.target.value,
                      })
                    }
                    className="w-40 rounded-sm border border-[#dfd5c5] bg-white px-2.5 py-1"
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleRazorpayPayment(activeOrderSaree)}
                  disabled={razorpayLoading}
                  className="rounded-sm bg-[var(--dark-panel)] px-4 py-2.5 font-semibold text-[var(--accent-soft)]"
                >
                  {razorpayLoading
                    ? "Opening..."
                    : `Pay ₹${checkoutAmount} (Razorpay)`}
                </button>
                <a
                  href={buildUpiIntentUrl(checkoutAmount, activeOrderSaree.code)}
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
                placeholder="UTR / Payment Reference (optional)"
                value={orderForm.utrNumber}
                onChange={(e) =>
                  setOrderForm({ ...orderForm, utrNumber: e.target.value })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-sm bg-[#1f4d36] py-2.5 font-semibold text-white"
                >
                  Confirm on WhatsApp
                </button>
                <button
                  type="button"
                  disabled={bookingOrder}
                  onClick={() => bookShiprocketOrder(activeOrderSaree)}
                  className="rounded-sm border border-[var(--dark-panel)] px-4 py-2.5 font-semibold"
                >
                  {bookingOrder ? "Booking..." : "Book Shiprocket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {wholesaleItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-md rounded-sm bg-white p-6 text-[#2b1d16]">
            <div className="flex items-start justify-between">
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                Wholesale / B2B Quote
              </h3>
              <button type="button" onClick={() => setWholesaleItem(null)}>
                ✕
              </button>
            </div>
            <form
              onSubmit={handleWholesaleSubmit}
              className="mt-4 space-y-3 text-xs"
            >
              <input
                required
                placeholder="Buyer Name"
                value={wholesaleForm.buyerName}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    buyerName: e.target.value,
                  })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <input
                placeholder="Shop / Firm Name"
                value={wholesaleForm.businessName}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    businessName: e.target.value,
                  })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <input
                required
                placeholder="City & Pincode"
                value={wholesaleForm.cityPincode}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    cityPincode: e.target.value,
                  })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <input
                required
                placeholder="Phone Number"
                value={wholesaleForm.phone}
                onChange={(e) =>
                  setWholesaleForm({ ...wholesaleForm, phone: e.target.value })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <input
                placeholder="Quantity / Sets"
                value={wholesaleForm.quantitySets}
                onChange={(e) =>
                  setWholesaleForm({
                    ...wholesaleForm,
                    quantitySets: e.target.value,
                  })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <textarea
                rows={2}
                placeholder="Notes / Shades"
                value={wholesaleForm.notes}
                onChange={(e) =>
                  setWholesaleForm({ ...wholesaleForm, notes: e.target.value })
                }
                className="w-full rounded-sm border border-[#dfd5c5] px-3 py-2"
              />
              <button
                type="submit"
                className="w-full rounded-sm bg-[var(--dark-panel)] py-2.5 font-semibold text-[var(--accent-soft)]"
              >
                Send B2B Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {openPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-lg rounded-sm bg-white p-6 text-xs text-[#2b1d16]">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  {policyContent[openPolicy].title}
                </h3>
                <p className="text-[#7c5c4b]">
                  {policyContent[openPolicy].updated}
                </p>
              </div>
              <button type="button" onClick={() => setOpenPolicy(null)}>
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {policyContent[openPolicy].sections.map((sec) => (
                <div key={sec.heading}>
                  <p className="font-semibold text-[#2b1d16]">{sec.heading}</p>
                  <ul className="mt-1 list-disc pl-5 text-[#5c463b]">
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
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

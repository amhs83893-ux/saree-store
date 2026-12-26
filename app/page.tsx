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
  { code: "1268-BG", label: "Bottle Green", swatch: "#164232", image: copper1268BottleGreenImages[0], images: copper1268BottleGreenImages },
  { code: "1268-TB", label: "Teal Blue", swatch: "#1c6b78", image: copper1268TealBlueImages[0], images: copper1268TealBlueImages },
  { code: "1268-MR", label: "Maroon", swatch: "#5a141c", image: `${COPPER_FOLDER}/Women%27s-Maroon-Banarasi-Soft-Silk-1268.jpg` },
  { code: "1268-NB", label: "Navy Blue", swatch: "#192b52", image: `${COPPER_FOLDER}/Women%27s-Navy-Blue-Banarasi-Soft-Silk-1268.jpg` },
  { code: "1268-OG", label: "Olive Green", swatch: "#5b6336", image: `${COPPER_FOLDER}/Women%27s-Olive-Green-Banarasi-Soft-Silk-1268.jpg` },
  { code: "1268-PR", label: "Purple", swatch: "#4d235c", image: `${COPPER_FOLDER}/Women%27s-Purple-Banarasi-Soft-Silk-1268.jpg` },
  { code: "1268-RB", label: "Royal Blue", swatch: "#24479e", image: `${COPPER_FOLDER}/Women%27s-Royal-Blue-Banarasi-Soft-Silk-1268.jpg` },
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

const SKU1305_FOLDER = "/saree/SKU1305%20Checks%20Cotton%20Saree%20with%20Blouse";

const sku1305BlackGreyImages = [
  `${SKU1305_FOLDER}/SKU1305%20Black%20Grey%20Border%20Cotton%20Saree.webp`,
  `${SKU1305_FOLDER}/SKU1305%20Black%20Grey%20Border%20Cotton%20Saree%20side.webp`,
  `${SKU1305_FOLDER}/SKU1305%20Black%20Grey%20Border%20Cotton%20Saree%20back.webp`,
  `${SKU1305_FOLDER}/SKU1305%20Black%20Grey%20Border%20Cotton%20Saree%20CloseUp.webp`,
];

const SKU1311_FOLDER = "/saree/SKU1311%20Checks%20Butta%20Cotton%20Silk";

type SareeVariant = {
  code: string;
  label: string;
  swatch: string;
  image: string;
  images?: string[];
};

const sku1305Variants: SareeVariant[] = [
  {
    code: "1305-BG",
    label: "Black & Grey Border",
    swatch: "#2c2f33",
    image: sku1305BlackGreyImages[0],
    images: sku1305BlackGreyImages,
  },
];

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
    src: sku1305BlackGreyImages[0],
    alt: "Checks Cotton Saree with Blouse 1305",
    kicker: "NEW ARRIVAL • SKU 1305",
    title: "Checks Cotton Saree — 1305",
    subtitle: `Black & Grey border cotton weave (${LENGTH_INFO}) with Front, Side, Back & CloseUp gallery.`,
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
  { title: "MOQ & Set Options", desc: "Assorted color sets and volume slabs quoted on WhatsApp based on quantity." },
  { title: "Custom Shade Weaving", desc: "Border, pallu, and shade coordination for boutiques and repeat B2B buyers." },
  { title: "Transport & Courier", desc: "Single-piece courier for retail; transport/parcel dispatch for bulk orders (shipping charges apply)." },
  { title: "Prepaid UPI & Razorpay", desc: "Direct UPI checkout, Razorpay popup, optional QR code, and reseller billing." },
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
    id: "checks-cotton-1305",
    code: "1305-BG",
    category: "Cotton Silk",
    badge: "SKU 1305 • New",
    title: "Checks Cotton Saree with Blouse — 1305",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft breathable checks cotton weave with blouse piece",
    borderInfo: "Contrast black & grey woven border",
    note: "Black & Grey Border — Front, Side, Back & CloseUp",
    image: sku1305Variants[0].image,
    variants: sku1305Variants,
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
  { tag: "Checks Cotton • 1305", title: "Checks Cotton Saree", caption: "Black & grey border • Front, Side & Back.", category: "Cotton Silk" as const, images: sku1305BlackGreyImages },
  { tag: "Checks Cotton • 1311", title: "Checks Butta Cotton Silk", caption: "4 shades • Copper zari & tassel pallu.", category: "Cotton Silk" as const, images: sku1311Variants.map((v) => v.image) },
  { tag: "Paisley Silk • 1298", title: "Copper Zari Paisley Buta", caption: "6 shades • Front, Back & CloseUp.", category: "Banarasi Silk" as const, images: sku1298Variants.map((v) => v.image) },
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
    updated: "Last updated: December 26, 2026",
    sections: [
      { heading: "Overview", points: ["Shri Sharda Saree (shrishardasaree.com) operates retail and wholesale inquiries from Khairabad Bazar, Mau, UP.", "Details shared for UPI/Razorpay verification, courier dispatch, or B2B quotes are used only to fulfill your request."] },
      { heading: "Contact & Support", points: ["WhatsApp: +91 92367 60668", "Email: " + SUPPORT_EMAIL] },
    ],
  },
  shipping: {
    title: "Shipping Policy",
    updated: "Last updated: December 26, 2026",
    sections: [
      { heading: "Prepaid Dispatch & Shipping Charges", points: ["Only prepaid orders are accepted (Cash On Delivery is not available).", "Shipping charges apply based on delivery location and parcel weight.", "Single-piece retail orders dispatch via courier in 3 to 5 days after payment confirmation."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "Last updated: December 26, 2026",
    sections: [
      { heading: "Specs, Pricing & Shades", points: [`Each saree includes ${LENGTH_INFO} at flat ₹699 (shipping charges extra).`, "Wholesale rates are quoted on WhatsApp based on quantity, design code, and shade availability."] },
    ],
  },
};

function buildBagWhatsAppUrl(entries: BagEntry[], form: CustomerOrderForm, shippingInfo: string, orderId: string) {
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
    ...(form.isReselling ? ["Reselling Order: YES", `Final Price to Collect: ₹${form.resellFinalPrice.trim() || subtotal}`] : []),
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

  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
}

export default function HomePage() {
  const [themeName, setThemeName] = useState<ThemeKey>("royal-maroon");
  const [activeBanner, setActiveBanner] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const [lookbookSlideIndices, setLookbookSlideIndices] = useState<number[]>([0, 0, 0]);

  const [selectedCategory, setSelectedCategory] = useState<"All" | SareeItem["category"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cardVariantMap, setCardVariantMap] = useState<Record<string, string>>({
    "checks-cotton-1305": sku1305Variants[0].code,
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

  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(null);
  const [isBagCheckout, setIsBagCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  const [shippingQuote, setShippingQuote] = useState<string>("");
  const [checkingShipping, setCheckingShipping] = useState(false);
  const [bookingOrder, setBookingOrder] = useState(false);

  const [wholesaleItem, setWholesaleItem] = useState<SareeItem | null | "ALL">(null);
  const [wholesaleForm, setWholesaleForm] = useState<WholesaleForm>(emptyWholesaleForm);
  const [openPolicy, setOpenPolicy] = useState<PolicyKey>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeName);
  }, [themeName]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLookbookSlideIndices((prev) =>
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

  useEffect(() => {
    if (pauseBanner || heroBanners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const bagCount = bagEntries.reduce((sum, e) => sum + e.qty, 0);
  const bagSubtotal = bagEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  const q = searchQuery.trim().toLowerCase();
  const visibleItems = collections.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="min-h-screen px-4 py-8 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest opacity-70">Shri Sharda Saree • Mau, UP</p>
          <h1 className="text-2xl font-semibold">Collections ({visibleItems.length})</h1>
        </div>
        <div className="flex gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedCategory(opt)}
              className={`px-3 py-1.5 rounded border text-sm ${
                selectedCategory === opt ? "font-semibold underline" : "opacity-75"
              }`}
            >
              {filterLabels[opt]}
            </button>
          ))}
        </div>
      </div>

      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search SKU 1305, 1311, Banarasi, Cotton..."
        className="w-full mb-6 px-3 py-2 rounded border text-sm"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => {
          const selectedCode = cardVariantMap[item.id] ?? item.code;
          const activeVariant = item.variants?.find((v) => v.code === selectedCode);
          const displayImage = activeVariant?.image ?? item.image;

          return (
            <div key={item.id} className="border rounded-lg p-4 flex flex-col gap-3">
              <img
                src={withImgVer(displayImage)}
                alt={item.title}
                className="w-full h-64 object-cover rounded"
              />
              <div className="text-xs opacity-70">{item.badge}</div>
              <h2 className="font-medium">{item.title}</h2>
              <p className="text-sm opacity-80">₹{item.price} • {item.lengthInfo}</p>
              <Link href={`/saree/${item.id}`} className="text-sm underline">
                View Details
              </Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}

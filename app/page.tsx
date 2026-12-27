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

function buildWholesaleWhatsAppUrl(
  item?: SareeItem | null,
  form?: WholesaleForm
) {
  const f = form ?? emptyWholesaleForm;
  const lines = [
    "*Shri Sharda Saree — Wholesale / B2B Inquiry*",
    "Design: " + (item ? item.title + " (" + item.code + ")" : "All Loom Categories"),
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
  const [lookbookSlideIndices, setLookbookSlideIndices] = useState<number[]>([0, 0, 0]);
  const [selectedCategory, setSelectedCategory] = useState<"All" | SareeItem["category"]>("All");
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
  const [bagToast, setBagToast] = useState("");
  const [trackedOrders, setTrackedOrders] = useState<TrackedOrder[]>([]);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [activeOrderSaree, setActiveOrderSaree] = useState<SareeItem | null>(null);
  const [isBagCheckout, setIsBagCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<CustomerOrderForm>(emptyOrderForm);
  const [shippingQuote, setShippingQuote] = useState("");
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
      // ignore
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
  const q = searchQuery.trim().toLowerCase();
  const visibleItems = collections.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const currentBanner = heroBanners[activeBanner];

  function openWholesaleModal(item: SareeItem | "ALL") {
    setWholesaleItem(item);
    setWholesaleForm(emptyWholesaleForm);
  }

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
            <a href="#lookbook" className="whitespace-nowrap transition hover:text-[var(--text-main)]">
              Lookbook
            </a>
            <Link href="/shop" className="whitespace-nowrap transition hover:text-[var(--text-main)]">
              Shop
            </Link>
            <a href="#wholesale-b2b" className="whitespace-nowrap transition hover:text-[var(--text-main)]">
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
              onClick={() => setTrackModalOpen(true)}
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
            <span className="font-medium text-[var(--text-muted)]">Theme Switcher:</span>
            <div className="flex items-center gap-1.5">
              {(["ivory-zari", "royal-maroon", "emerald-gold"] as const).map((t) => (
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
              ))}
            </div>
          </div>
        </div>
      </header>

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
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
              </div>
            ))}
          </div>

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
                <Link
                  href="/shop"
                  className="rounded-sm bg-[var(--accent-soft)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--dark-panel)] transition hover:bg-white"
                >
                  Shop Retail • ₹{PRICE_PER_SAREE}
                </Link>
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
                <Link href={shopHref} className="block h-full w-full text-left">
                  <img
                    src={withImgVer(currentImg)}
                    alt={card.title}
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
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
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
              placeholder="Search saree or code..."
              className="rounded-sm border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-main)]"
            />
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={
                    selectedCategory === option
                      ? "rounded-sm border border-[var(--accent)] bg-[var(--dark-panel)] px-4 py-2 text-xs font-medium text-[var(--accent-soft)]"
                      : "rounded-sm border border-[var(--accent)]/35 px-4 py-2 text-xs font-medium text-[var(--text-muted)]"
                  }
                >
                  {filterLabels[option]}
                </button>
              ))}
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
                className="group overflow-hidden rounded-sm border border-[var(--accent)]/35 bg-[var(--bg-surface)]"
              >
                <Link
                  href={`/product/${item.id}?shade=${encodeURIComponent(displayCode)}`}
                  className="relative block aspect-[3/4] w-full overflow-hidden bg-[var(--bg-soft)]"
                >
                  <img
                    src={withImgVer(displayImage)}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold">₹{item.price} + shipping</p>
                  {item.variants && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.variants.map((v) => (
                        <button
                          key={v.code}
                          type="button"
                          onClick={() =>
                            setCardVariantMap((prev) => ({
                              ...prev,
                              [item.id]: v.code,
                            }))
                          }
                          className="h-5 w-5 rounded-full border border-black/25"
                          style={{ backgroundColor: v.swatch }}
                          title={v.label}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer id="wholesale-b2b" className="border-t border-[var(--accent)]/30 bg-[var(--dark-panel)] px-6 py-8 text-center text-xs text-[var(--accent-soft)]">
        <p>
          Shri Sharda Saree • {LENGTH_INFO} • Flat ₹{PRICE_PER_SAREE} • Mau ({PICKUP_PINCODE})
        </p>
        <p className="mt-2">
          <a
            href={buildWholesaleWhatsAppUrl(null, wholesaleForm)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Wholesale Inquiry on WhatsApp
          </a>
        </p>
      </footer>
    </main>
  );
}

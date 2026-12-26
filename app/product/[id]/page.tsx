"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";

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
const BAG_STORAGE_KEY = "sss_bag_v1";
const IMG_VER = "v=20261226-1212";

function withImgVer(src: string) {
  if (!src) return src;
  return `${src}${src.includes("?") ? "&" : "?"}${IMG_VER}`;
}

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

type SareeVariant = {
  code: string;
  label: string;
  swatch: string;
  image: string;
  images?: string[];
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

type BagEntry = {
  key: string;
  item: SareeItem;
  qty: number;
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

const copper1268Variants: SareeVariant[] = [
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

const SKU1311_FOLDER = "/saree/SKU1311%20Checks%20Butta%20Cotton%20Silk";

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
  { id: "checks-butta-1311", code: "1311-BK", category: "Cotton Silk", badge: "SKU 1311 • 4 Shades", title: "Checks Butta Cotton Silk — 1311", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Checks butta cotton silk weave with tassel pallu", borderInfo: "Copper zari border & pallu", note: "Black, Grey Blue, Maroon & Royal Blue", image: sku1311Variants[0].image, variants: sku1311Variants },
  { id: "paisley-copper-1298", code: "1298-BK", category: "Banarasi Silk", badge: "SKU 1298 • 6 Shades", title: "Paisley Buta Copper Zari Silk — 1298", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft silk weave with woven paisley buta motifs", borderInfo: "Copper zari border & pallu", note: "Black, Blue, Dark Purple, Mauve, Purple & Red", image: sku1298Variants[0].image, variants: sku1298Variants },
  { id: "cream-cotton-1274", code: "1274-CG", category: "Cotton Silk", badge: "SKU 1274 • 4 Shades", title: "Cream Border Cotton — 1274", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft cream cotton weave with contrast border", borderInfo: "Green, Lavender, Pink & Sage Green borders", note: "4 shades available", image: sku1274Variants[0].image, variants: sku1274Variants },
  { id: "copper-zari-1268", code: "1268-BG", category: "Banarasi Silk", badge: "Copper Zari • 7 Shades", title: "Copper Zari Floral Buta Banarasi — 1268", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft silk Banarasi weave with copper zari floral buta", borderInfo: "Traditional woven border & pallu", note: "7 shades available", image: sku1268Variants[0].image, variants: sku1268Variants },
  { id: "cotton-buti-1297", code: "1297-LG", category: "Cotton Silk", badge: "SKU 1297 • 2 Shades", title: "Pink Border Cotton Buti — 1297", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft cotton silk weave with woven buti motifs", borderInfo: "Contrast pink woven border & matching pallu", note: "Lime Green & Mint Green", image: sku1297Variants[0].image, variants: sku1297Variants },
  { id: "powerloom-saree", code: "SSS-PL-699", category: "Powerloom", badge: "Powerloom", title: "Powerloom Saree", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Durable powerloom weave", borderInfo: "Defined border and balanced pallu pattern", note: "Daily wear & boutique stock", image: "/saree/power-loom-1.jpeg" },
  { id: "kashmiri-linen-saree", code: "SSS-KL-699", category: "Kashmiri Linen", badge: "Kashmiri Linen", title: "Kashmiri Linen Saree", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Lightweight and comfortable linen texture", borderInfo: "Clean border and classic pallu stripes", note: "Year-round comfort", image: "/saree/kashmiri-linen.jpeg" },
  { id: "banarasi-silk-saree", code: "SSS-BS-699", category: "Banarasi Silk", badge: "Banarasi Silk", title: "Banarasi Silk Saree", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Rich Banarasi silk weave", borderInfo: "Traditional border and ornate pallu motif", note: "Festive pick", image: "/saree/Maroon_Silk_Saree.jpg" },
  { id: "cotton-silk-saree", code: "SSS-CS-699", category: "Cotton Silk", badge: "Cotton Silk", title: "Cotton Silk Saree", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft cotton-silk blended weave", borderInfo: "Neat border and refined pallu finish", note: "Everyday elegance", image: "/saree/Silk-saree.jpeg" },
  { id: "cs-1133-set", code: "1133-A", category: "Cotton Silk", badge: "SKU 1133 • 6 Shades", title: "Cotton Silk — SKU 1133", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Soft cotton-silk weave with subtle motifs", borderInfo: "Zari border with pallu & tassels", note: "6 shades available", image: sku1133Variants[0].image, variants: sku1133Variants },
  { id: "cs-1261-set", code: "1261-A", category: "Powerloom", badge: "SKU 1261 • 6 Shades", title: "Zari Border Loom — SKU 1261", price: PRICE_PER_SAREE, lengthInfo: LENGTH_INFO, fabric: "Powerloom weave with contrast zari border", borderInfo: "Woven pallu with tassels", note: "6 shades available", image: sku1261Variants[0].image, variants: sku1261Variants },
];

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const product = useMemo(
    () => collections.find((item) => item.id === params.id),
    [params.id]
  );

  const initialShade = searchParams.get("shade");
  const [selectedCode, setSelectedCode] = useState<string>(
    initialShade || product?.variants?.[0]?.code || product?.code || ""
  );
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [toast, setToast] = useState("");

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

            <div className="space-y-2 rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-4 text-xs">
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

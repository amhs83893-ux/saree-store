export const WHATSAPP_NUMBER = "919236760668";
export const SITE_URL = "https://shrishardasaree.com";
export const PRICE_PER_SAREE = 699;
export const LENGTH_INFO = "6.1m Saree + 0.8m Blouse";
export const UPI_ID = "9236069089.ibz@icici";
export const PAYEE_NAME = "Shri Sharda Saree";
export const SUPPORT_EMAIL = "shrishardasareefizr@gmail.com";
export const QR_IMAGE_PATH = "/saree/qr.png";
export const PICKUP_PINCODE = "276403";
export const ORDERS_STORAGE_KEY = "sss_orders_v1";
export const BAG_STORAGE_KEY = "sss_bag_v1";
export const IMG_VER = "v=20270101-1750";

export function withImgVer(src: string) {
  if (!src) return src;
  return `${src}${src.includes("?") ? "&" : "?"}${IMG_VER}`;
}

export function buildUpiIntentUrl(amount: number, noteText: string) {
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

export type SareeVariant = {
  code: string;
  label: string;
  swatch: string;
  image: string;
  images?: string[];
};

export type SareeItem = {
  id: string;
  code: string;
  category: "Powerloom" | "Banarasi Silk" | "Cotton Silk";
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

export type BagEntry = {
  key: string;
  item: SareeItem;
  qty: number;
};

const SKU1750_FOLDER = "/saree/SKU1750-Linen-Silver-Butta-Saree";

export const sku1750Variants: SareeVariant[] = [
  {
    code: "1750-BSB",
    label: "Beige SkyBlue",
    swatch: "#8cb3c9",
    image: `${SKU1750_FOLDER}/SKU1750-Beige-SkyBlue-Saree-Front.webp`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-Beige-SkyBlue-Saree-Front.webp`,
      `${SKU1750_FOLDER}/SKU1750-Beige-SkyBlue-Saree-Side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Beige-SkyBlue-Saree-Back.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Beige-SkyBlue-Saree-CloseUp.jpg`,
    ],
  },
  {
    code: "1750-GP",
    label: "Grey Pink",
    swatch: "#b88b9d",
    image: `${SKU1750_FOLDER}/SKU1750-Grey-Pink-Saree-Front.jpg`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-Grey-Pink-Saree-Front.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Grey-Pink-Saree-Side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Grey-Pink-Saree-Back.webp`,
      `${SKU1750_FOLDER}/SKU1750-Grey-Pink-Saree-CloseUp.jpg`,
    ],
  },
  {
    code: "1750-PG",
    label: "Peach Grey",
    swatch: "#d99b84",
    image: `${SKU1750_FOLDER}/SKU1750-Peach-Grey-Saree-front.webp`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-Peach-Grey-Saree-front.webp`,
      `${SKU1750_FOLDER}/SKU1750-Peach-Grey-Saree-Side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Peach-Grey-Saree-Back.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Peach-Grey-Saree-CloseUp.jpg`,
    ],
  },
  {
    code: "1750-PT",
    label: "Pink Teal",
    swatch: "#2f858d",
    image: `${SKU1750_FOLDER}/SKU1750-Pink-Teal-Saree-Front.jpg`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-Pink-Teal-Saree-Front.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Pink-Teal-Saree-Side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Pink-Teal-Saree-Back.webp`,
      `${SKU1750_FOLDER}/SKU1750-Pink-Teal-Saree-CloseUp.jpg`,
    ],
  },
  {
    code: "1750-SBB",
    label: "SkyBlue Beige",
    swatch: "#6fa3c7",
    image: `${SKU1750_FOLDER}/SKU1750-SkyBlue-Beige-Saree-Front.jpg`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-SkyBlue-Beige-Saree-Front.jpg`,
      `${SKU1750_FOLDER}/SKU1750-SkyBlue-Beige-Saree-side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-SkyBlue-Beige-Saree-Back.webp`,
      `${SKU1750_FOLDER}/SKU1750-SkyBlue-Beige-Saree-CloseUp.jpg`,
    ],
  },
  {
    code: "1750-TP",
    label: "Teal Pink",
    swatch: "#1f7a7d",
    image: `${SKU1750_FOLDER}/SKU1750-Teal-Pink-Saree-Front.jpg`,
    images: [
      `${SKU1750_FOLDER}/SKU1750-Teal-Pink-Saree-Front.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Teal-Pink-Saree-Side.jpg`,
      `${SKU1750_FOLDER}/SKU1750-Teal-Pink-Saree-Back.webp`,
      `${SKU1750_FOLDER}/SKU1750-Teal-Pink-Saree-CloseUp.jpg`,
    ],
  },
];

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

export const copper1268Variants: SareeVariant[] = [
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

export const sku1305Variants: SareeVariant[] = [
  {
    code: "1305-BG",
    label: "Black & Grey Border",
    swatch: "#2c2f33",
    image: sku1305BlackGreyImages[0],
    images: sku1305BlackGreyImages,
  },
];

const SKU1310_FOLDER =
  "/saree/SKU1310%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border";

export const sku1310Variants: SareeVariant[] = [
  {
    code: "1310-MR",
    label: "Maroon",
    swatch: "#6b1d2f",
    image: `${SKU1310_FOLDER}/SKU1310-%20Maroon-Cotton-Silk-Banarasi.jpg`,
    images: [
      `${SKU1310_FOLDER}/SKU1310-%20Maroon-Cotton-Silk-Banarasi.jpg`,
      `${SKU1310_FOLDER}/SKU1310-%20Maroon-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1310_FOLDER}/SKU1310-%20Maroon-Cotton-Silk-Banarasi%20CloseUp.webp`,
      `${SKU1310_FOLDER}/SKU1310-%20Maroon-Cotton-Silk-Banarasi-Collage.webp`,
    ],
  },
  {
    code: "1310-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${SKU1310_FOLDER}/SKU1310-Navy-Blue-Cotton-Silk-Banarasi.jpg`,
    images: [
      `${SKU1310_FOLDER}/SKU1310-Navy-Blue-Cotton-Silk-Banarasi.jpg`,
      `${SKU1310_FOLDER}/SKU1310-Navy-Blue-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1310_FOLDER}/SKU1310-Navy-Blue-Cotton-Silk-Banarasi%20CloseUp.webp`,
      `${SKU1310_FOLDER}/SKU1310-Navy-Blue-Cotton-Silk-Banarasi-Collage.webp`,
    ],
  },
  {
    code: "1310-RP",
    label: "Rani Pink",
    swatch: "#b8286a",
    image: `${SKU1310_FOLDER}/SKU1310-Rani-Pink-Cotton-Silk-Banarasi.jpg`,
    images: [
      `${SKU1310_FOLDER}/SKU1310-Rani-Pink-Cotton-Silk-Banarasi.jpg`,
      `${SKU1310_FOLDER}/SKU1310-Rani-Pink-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1310_FOLDER}/SKU1310-Rani-Pink-Cotton-Silk-Banarasi%20CloseUp.webp`,
      `${SKU1310_FOLDER}/SKU1310-Rani-Pink-Cotton-Silk-Banarasi-Collage.webp`,
    ],
  },
  {
    code: "1310-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${SKU1310_FOLDER}/SKU1310-Royal-Blue-Cotton-Silk-Banarasi.jpg`,
    images: [
      `${SKU1310_FOLDER}/SKU1310-Royal-Blue-Cotton-Silk-Banarasi.jpg`,
      `${SKU1310_FOLDER}/SKU1310-Royal-Blue-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1310_FOLDER}/SKU1310-Royal-Blue-Cotton-Silk-Banarasi%20CloseUp.webp`,
      `${SKU1310_FOLDER}/SKU1310-Royal-Blue-Cotton-Silk-Banarasi-Collage.webp`,
    ],
  },
  {
    code: "1310-TG",
    label: "Teal Green",
    swatch: "#1f7a6d",
    image: `${SKU1310_FOLDER}/SKU1310-Teal-Green-Cotton-Silk-Banarasi.jpg`,
    images: [
      `${SKU1310_FOLDER}/SKU1310-Teal-Green-Cotton-Silk-Banarasi.jpg`,
      `${SKU1310_FOLDER}/SKU1310-Teal-Green-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1310_FOLDER}/SKU1310-Teal-Green-Cotton-Silk-Banarasi%20CloseUp.webp`,
      `${SKU1310_FOLDER}/SKU1310-Teal-Green-Cotton-Silk-Banarasi-Collage.webp`,
    ],
  },
];

const SKU1336_FOLDER = "/saree/SKU1336%20South%20Indian%20Silk";

export const sku1336Variants: SareeVariant[] = [
  {
    code: "1336-MR",
    label: "Maroon Red",
    swatch: "#6b1d2f",
    image: `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Closeup.webp`,
      `${SKU1336_FOLDER}/SKU1336-Maroon-Red-South-Indian-Saree-Collage.webp`,
    ],
  },
  {
    code: "1336-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Closeup.webp`,
      `${SKU1336_FOLDER}/SKU1336-Navy-Blue-South-Indian-Saree-Collage.webp`,
    ],
  },
  {
    code: "1336-PR",
    label: "Purple",
    swatch: "#5a2d6b",
    image: `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Closeup.webp`,
      `${SKU1336_FOLDER}/SKU1336-Purple-South-Indian-Saree-Collage.webp`,
    ],
  },
  {
    code: "1336-RP",
    label: "Rani Pink",
    swatch: "#b8286a",
    image: `${SKU1336_FOLDER}/SKU1336-Rani-Pink-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Rani-Pink-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Rani-Pink-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Rani-Pink-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Rani-Pink-South-Indian-Saree-Closeup.webp`,
    ],
  },
  {
    code: "1336-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${SKU1336_FOLDER}/SKU1336-Royal-Blue-South-Indian-Saree-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Royal-Blue-South-Indian-Saree-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Royal-Blue-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Royal-Blue-South-Indian-Saree-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Royal-Blue-South-Indian-Saree-Closeup.webp`,
    ],
  },
  {
    code: "1336-TG",
    label: "Teal Green",
    swatch: "#1f7a6d",
    image: `${SKU1336_FOLDER}/SKU1336-Teal-Green-South-Indian-Saree-Front.jpg`,
    images: [
      `${SKU1336_FOLDER}/SKU1336-Teal-Green-South-Indian-Saree-Front.jpg`,
      `${SKU1336_FOLDER}/SKU1336-Teal-Green-South-Indian-Saree-Side.webp`,
      `${SKU1336_FOLDER}/SKU1336-Teal-Green-South-Indian-Saree-Back.webp`,
      `${SKU1336_FOLDER}/SKU1336-Teal-Green-South-Indian-Saree-Closeup.webp`,
    ],
  },
];

const SKU1311_FOLDER = "/saree/SKU1311%20Checks%20Butta%20Cotton%20Silk";

export const sku1311Variants: SareeVariant[] = [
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

const SKU1312_FOLDER =
  "/saree/SKU1312%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border";

export const sku1312Variants: SareeVariant[] = [
  {
    code: "1312-BG",
    label: "Bottle Green",
    swatch: "#164232",
    image: `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/1312-Bottle-Green-Banarasi-Soft-Silk.webp`,
      `${SKU1312_FOLDER}/1312-Bottle-Green-Soft-Silk%20Side.webp`,
      `${SKU1312_FOLDER}/1312-Bottle-Green-Soft-Silk%20Back.webp`,
      `${SKU1312_FOLDER}/1312-Bottle-Green-Soft-Silk%20CloseUp.webp`,
    ],
  },
  {
    code: "1312-TB",
    label: "Teal Blue",
    swatch: "#1c6b78",
    image: `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk.webp`,
    images: [
      `${SKU1312_FOLDER}/1312-Teal-Blue-Banarasi-Soft-Silk.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Soft-Silk%20Side.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Soft-Silk%20Back.webp`,
      `${SKU1312_FOLDER}/1312-Teal-Blue-Soft-Silk%20CloseUp.webp`,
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
      `${SKU1312_FOLDER}/SKU1312%20Wine%20Purple%20Cotton%20Silk%20CloseUp.webp`,
    ],
  },
];

const SKU1313_FOLDER =
  "/saree/SKU1313%20Cotton%20Silk%20Saree%20with%20Copper%20Zari%20Border";

export const sku1313Variants: SareeVariant[] = [
  {
    code: "1313-MR",
    label: "Maroon",
    swatch: "#6b1d2f",
    image: `${SKU1313_FOLDER}/SKU1313-Maroon-Cotton-Silk-Banarasi.webp`,
    images: [
      `${SKU1313_FOLDER}/SKU1313-Maroon-Cotton-Silk-Banarasi.webp`,
      `${SKU1313_FOLDER}/SKU1313-Maroon-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1313_FOLDER}/SKU1313-Maroon-Cotton-Silk-Banarasi%20CloseUp.webp`,
    ],
  },
  {
    code: "1313-RD",
    label: "Red",
    swatch: "#a81c2b",
    image: `${SKU1313_FOLDER}/SKU1313-Red-Cotton-Silk-Banarasi.webp`,
    images: [
      `${SKU1313_FOLDER}/SKU1313-Red-Cotton-Silk-Banarasi.webp`,
      `${SKU1313_FOLDER}/SKU1313-Red-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1313_FOLDER}/SKU1313-Red-Cotton-Silk-Banarasi%20CloseUp.webp`,
    ],
  },
  {
    code: "1313-TB",
    label: "Teal Blue",
    swatch: "#1c6b78",
    image: `${SKU1313_FOLDER}/SKU1313-Teal-Blue-Cotton-Silk-Banarasi.webp`,
    images: [
      `${SKU1313_FOLDER}/SKU1313-Teal-Blue-Cotton-Silk-Banarasi.webp`,
      `${SKU1313_FOLDER}/SKU1313-Teal-Blue-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1313_FOLDER}/SKU1313-Teal-Blue-Cotton-Silk-Banarasi%20CloseUp.webp`,
    ],
  },
  {
    code: "1313-PG",
    label: "Pista Light Green",
    swatch: "#9ab88a",
    image: `${SKU1313_FOLDER}/SKU1313-Pista-Light-Green-Cotton-Silk-Banarasi.webp`,
    images: [
      `${SKU1313_FOLDER}/SKU1313-Pista-Light-Green-Cotton-Silk-Banarasi.webp`,
      `${SKU1313_FOLDER}/SKU1313-Pista-Light-Green-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1313_FOLDER}/SKU1313-Pista-Light-Green-Cotton-Silk-Banarasi%20CloseUp.webp`,
    ],
  },
  {
    code: "1313-PR",
    label: "Purple",
    swatch: "#5a2d6b",
    image: `${SKU1313_FOLDER}/SKU1313-Purple-Cotton-Silk-Banarasi.webp`,
    images: [
      `${SKU1313_FOLDER}/SKU1313-Purple-Cotton-Silk-Banarasi.webp`,
      `${SKU1313_FOLDER}/SKU1313-Purple-Cotton-Silk-Banarasi%20Back.webp`,
      `${SKU1313_FOLDER}/SKU1313-Purple-Cotton-Silk-Banarasi%20CloseUp.webp`,
    ],
  },
];

const SKU1320_FOLDER = "/saree/1320_Boota-Contrast-Border-Saree";

export const sku1320Variants: SareeVariant[] = [
  {
    code: "1320-BG",
    label: "Bottle Green",
    swatch: "#164232",
    image: `${SKU1320_FOLDER}/1320_Bottle-Green_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Bottle-Green_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Bottle-Green_Side.webp`,
      `${SKU1320_FOLDER}/1320_Bottle-Green_Back.webp`,
      `${SKU1320_FOLDER}/1320_Bottle-Green_Closeup.webp`,
      `${SKU1320_FOLDER}/1320_Bottle-Green_Collage.webp`,
    ],
  },
  {
    code: "1320-DG",
    label: "Dark Green",
    swatch: "#1e4d3b",
    image: `${SKU1320_FOLDER}/1320_Dark-Green_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Dark-Green_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Dark-Green_Side.webp`,
      `${SKU1320_FOLDER}/1320_Dark-Green_Back.webp`,
      `${SKU1320_FOLDER}/1320_Dark-Green_CloseUp.webp`,
      `${SKU1320_FOLDER}/1320_Dark-Green_Collage.webp`,
    ],
  },
  {
    code: "1320-NB",
    label: "Navy Blue",
    swatch: "#192b52",
    image: `${SKU1320_FOLDER}/1320_Navy-Blue_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Navy-Blue_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Navy-Blue_Side.jpg.webp`,
      `${SKU1320_FOLDER}/1320_Navy-Blue_Back.jpg.webp`,
      `${SKU1320_FOLDER}/1320_Navy-Blue_Closeup.jpg.webp`,
      `${SKU1320_FOLDER}/1320_Navy-Blue_Collage.jpg.webp`,
    ],
  },
  {
    code: "1320-PR",
    label: "Purple",
    swatch: "#5a2d6b",
    image: `${SKU1320_FOLDER}/1320_Purple_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Purple_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Purple_Side.webp`,
      `${SKU1320_FOLDER}/1320_Purple_Back.webp`,
      `${SKU1320_FOLDER}/1320_Purple_Closeup.webp`,
      `${SKU1320_FOLDER}/1320_Purple_Collage.webp`,
    ],
  },
  {
    code: "1320-RB",
    label: "Royal Blue",
    swatch: "#24479e",
    image: `${SKU1320_FOLDER}/1320_Royal-Blue_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Royal-Blue_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Royal-Blue_Side.webp`,
      `${SKU1320_FOLDER}/1320_Royal-Blue_Back.webp`,
      `${SKU1320_FOLDER}/1320_Royal-Blue_CloseUp.webp`,
      `${SKU1320_FOLDER}/1320_Royal-Blue_Collage.webp`,
    ],
  },
  {
    code: "1320-TG",
    label: "Teal Green",
    swatch: "#1f7a6d",
    image: `${SKU1320_FOLDER}/1320_Teal-Green_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Teal-Green_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Teal-Green_Side.webp`,
      `${SKU1320_FOLDER}/1320_Teal-Green_Back.webp`,
      `${SKU1320_FOLDER}/1320_Teal-Green_CloseUp.webp`,
      `${SKU1320_FOLDER}/1320_Teal-Green_Collage.webp`,
    ],
  },
  {
    code: "1320-WM",
    label: "Wine Maroon",
    swatch: "#5a141c",
    image: `${SKU1320_FOLDER}/1320_Wine-Maroon_Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/1320_Wine-Maroon_Front.jpg`,
      `${SKU1320_FOLDER}/1320_Wine-Maroon_Side.webp`,
      `${SKU1320_FOLDER}/1320_Wine-Maroon_Back.webp`,
      `${SKU1320_FOLDER}/1320_Wine-Maroon_Closeup.webp`,
      `${SKU1320_FOLDER}/1320_Wine-Maroon_Collage.webp`,
    ],
  },
  {
    code: "1320-OG",
    label: "Olive Green",
    swatch: "#5b6336",
    image: `${SKU1320_FOLDER}/SKU1320-Olive-Green-Front%20(1).jpg`,
    images: [
      `${SKU1320_FOLDER}/SKU1320-Olive-Green-Front%20(1).jpg`,
      `${SKU1320_FOLDER}/SKU1320-Olive-Green-Side.webp`,
      `${SKU1320_FOLDER}/SKU1320-Olive-Green-Back.webp`,
      `${SKU1320_FOLDER}/SKU1320-Olive-Green-CloseUp.webp`,
      `${SKU1320_FOLDER}/SKU1320-Olive-Green-Collage.webp`,
    ],
  },
  {
    code: "1320-PSI",
    label: "Purple South Indian",
    swatch: "#633282",
    image: `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-Front.jpg`,
      `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-Side.webp`,
      `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-Back.webp`,
      `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-CloseUp.webp`,
      `${SKU1320_FOLDER}/SKU1320-Purple-South-Indian-Collage.webp`,
    ],
  },
  {
    code: "1320-RSI",
    label: "Royal Blue South Indian",
    swatch: "#2c52b3",
    image: `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-Front.jpg`,
      `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-Side.webp`,
      `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-Back.webp`,
      `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-CloseUp.webp`,
      `${SKU1320_FOLDER}/SKU1320-Royal-Blue-South-Indian-Collage.webp`,
    ],
  },
  {
    code: "1320-TSI",
    label: "Teal Green South Indian",
    swatch: "#156d6b",
    image: `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-Front.jpg`,
    images: [
      `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-Front.jpg`,
      `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-Side.webp`,
      `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-Back.webp`,
      `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-CloseUp.webp`,
      `${SKU1320_FOLDER}/SKU1320-Teal-Green-South-Indian-Collage.webp`,
    ],
  },
];

export const sku1298Variants: SareeVariant[] = [
  { code: "1298-BK", label: "Black", swatch: "#1e1e22", image: sku1298BlackImages[0], images: sku1298BlackImages },
  { code: "1298-BL", label: "Blue", swatch: "#265599", image: sku1298BlueImages[0], images: sku1298BlueImages },
  { code: "1298-DP", label: "Dark Purple", swatch: "#3b1d54", image: sku1298DarkPurpleImages[0], images: sku1298DarkPurpleImages },
  { code: "1298-MV", label: "Mauve", swatch: "#9e6b7c", image: sku1298MauveImages[0], images: sku1298MauveImages },
  { code: "1298-PR", label: "Purple", swatch: "#633282", image: sku1298PurpleImages[0], images: sku1298PurpleImages },
  { code: "1298-RD", label: "Red", swatch: "#9e1b24", image: sku1298RedImages[0], images: sku1298RedImages },
];

export const sku1274Variants: SareeVariant[] = [
  { code: "1274-CG", label: "Cream Green Border", swatch: "#4f8a5b", image: sku1274GreenImages[0], images: sku1274GreenImages },
  { code: "1274-CL", label: "Cream Lavender Border", swatch: "#9c88c4", image: sku1274LavenderImages[0], images: sku1274LavenderImages },
  { code: "1274-CP", label: "Cream Pink Border", swatch: "#d47a9a", image: sku1274PinkImages[0], images: sku1274PinkImages },
  { code: "1274-CS", label: "Cream Sage Green Border", swatch: "#7b9b82", image: sku1274SageImages[0], images: sku1274SageImages },
];

export const sku1297Variants: SareeVariant[] = [
  { code: "1297-LG", label: "Lime Green", swatch: "#8ab82e", image: sku1297LimeImages[0], images: sku1297LimeImages },
  { code: "1297-MG", label: "Mint Green", swatch: "#6bc2a3", image: sku1297MintImages[0], images: sku1297MintImages },
];

export const sku1133Variants: SareeVariant[] = [
  { code: "1133-A", label: "Rose & Peach", swatch: "#e09f9f", image: "/saree/cs-1133-rose-peach.jpg" },
  { code: "1133-B", label: "Sky & Rust", swatch: "#8fb3c9", image: "/saree/cs-1133-sky-rust.jpg" },
  { code: "1133-C", label: "Mustard & Rose", swatch: "#d4a843", image: "/saree/cs-1133-mustard-rose.jpg" },
  { code: "1133-D", label: "Rust & Sky", swatch: "#b55d3d", image: "/saree/cs-1133-rust-sky.jpg" },
  { code: "1133-E", label: "Pista & Rose", swatch: "#9cb89c", image: "/saree/cs-1133-pista-rose.jpg" },
];

export const sku1261Variants: SareeVariant[] = [
  { code: "1261-A", label: "Lavender & Teal", swatch: "#9a86b8", image: "/saree/saree-lavender-teal.jpg" },
  { code: "1261-B", label: "Rose Pink & Teal", swatch: "#d97a96", image: "/saree/saree-rose-teal.jpg" },
  { code: "1261-C", label: "Dusty Rose & Purple", swatch: "#b87a8a", image: "/saree/saree-dusty-rose-purple.jpg" },
  { code: "1261-D", label: "Pistachio Green & Purple", swatch: "#97b387", image: "/saree/saree-pista-purple.jpg" },
  { code: "1261-E", label: "Royal Blue & Purple", swatch: "#36569c", image: "/saree/saree-royal-blue-purple.jpg" },
  { code: "1261-F", label: "Mustard & Purple", swatch: "#cca035", image: "/saree/saree-mustard-purple.jpg" },
];

const all1268Images = copper1268Variants.map((x) => x.image);
export const sku1268Variants: SareeVariant[] = copper1268Variants.map((v) => ({
  ...v,
  images: v.images?.length ? v.images : all1268Images,
}));

export const collections: SareeItem[] = [
  {
    id: "linen-silver-butta-1750",
    code: "1750-BSB",
    category: "Cotton Silk",
    badge: "SKU 1750 • 6 Shades",
    title: "Linen Silver Butta Saree — 1750",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft linen weave with silver butta motifs",
    borderInfo: "Contrast woven border & pallu",
    note: "Beige SkyBlue, Grey Pink, Peach Grey, Pink Teal, SkyBlue Beige & Teal Pink",
    image: sku1750Variants[0].image,
    variants: sku1750Variants,
  },
  {
    id: "boota-contrast-1320",
    code: "1320-BG",
    category: "Banarasi Silk",
    badge: "SKU 1320 • 11 Shades",
    title: "Boota Contrast Border Saree — 1320",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft silk weave with woven boota motifs",
    borderInfo: "Contrast woven border & pallu",
    note: "11 shades available (incl. South Indian styles)",
    image: sku1320Variants[0].image,
    variants: sku1320Variants,
  },
  {
    id: "south-indian-silk-1336",
    code: "1336-MR",
    category: "Banarasi Silk",
    badge: "SKU 1336 • 6 Shades",
    title: "South Indian Silk Saree — 1336",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft South Indian silk weave",
    borderInfo: "Traditional woven border & pallu",
    note: "Maroon Red, Navy Blue, Purple, Rani Pink, Royal Blue & Teal Green",
    image: sku1336Variants[0].image,
    variants: sku1336Variants,
  },
  {
    id: "copper-zari-1310",
    code: "1310-MR",
    category: "Cotton Silk",
    badge: "SKU 1310 • 5 Shades",
    title: "Copper Zari Cotton Silk — 1310",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Cotton silk weave with copper zari border",
    borderInfo: "Copper zari border & pallu",
    note: "Maroon, Navy Blue, Rani Pink, Royal Blue & Teal Green",
    image: sku1310Variants[0].image,
    variants: sku1310Variants,
  },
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
    note: "11 shades available",
    image: sku1312Variants[0].image,
    variants: sku1312Variants,
  },
  {
    id: "copper-zari-1313",
    code: "1313-MR",
    category: "Cotton Silk",
    badge: "SKU 1313 • 5 Shades",
    title: "Copper Zari Cotton Silk — 1313",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Cotton silk weave with copper zari border",
    borderInfo: "Copper zari border & pallu",
    note: "Maroon, Red, Teal Blue, Pista Light Green & Purple",
    image: sku1313Variants[0].image,
    variants: sku1313Variants,
  },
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
    note: "Black & Grey Border",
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
    note: "Black, Grey Blue, Maroon & Royal Blue",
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
    note: "Black, Blue, Dark Purple, Mauve, Purple & Red",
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
    note: "4 shades available",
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
    note: "7 shades available",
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
    note: "Lime Green & Mint Green",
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
    note: "Daily wear & boutique stock",
    image: "/saree/power-loom-1.jpeg",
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
    note: "Festive pick",
    image: copper1268Variants[0].image,
  },
  {
    id: "cs-1133-set",
    code: "1133-A",
    category: "Cotton Silk",
    badge: "SKU 1133 • 5 Shades",
    title: "Cotton Silk — SKU 1133",
    price: PRICE_PER_SAREE,
    lengthInfo: LENGTH_INFO,
    fabric: "Soft cotton-silk weave with subtle motifs",
    borderInfo: "Zari border with pallu & tassels",
    note: "5 shades available",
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

export function getSareeById(id: string) {
  return collections.find((item) => item.id === id);
}

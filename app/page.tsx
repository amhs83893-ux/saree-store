// lib/sarees.ts
export interface SareeVariant {
  sku: string;
  color: string;
  swatchHex: string;
  price: number;
  weightKg: number;
  imageUrl: string;
  stock: number;
}

export interface SareeParent {
  parentId: string;
  title: string;
  fabric: string;
  hsn: string; // 5% GST slab saree HSN
  variants: SareeVariant[];
}

const IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_SAREES_IMAGE_BASE_URL ||
  "https://res.cloudinary.com/your-cloud/image/upload/sarees";

export function getSareeImageUrl(sku: string, explicitUrl?: string): string {
  if (explicitUrl) return explicitUrl;
  return `${IMAGE_BASE_URL}/${encodeURIComponent(sku)}.jpg`;
}

export const INITIAL_SAREES: SareeParent[] = [
  {
    parentId: "SSS-1261",
    title: "Khairabad Powerloom Zari Border Saree",
    fabric: "Cotton Blend Powerloom",
    hsn: "5407",
    variants: [
      {
        sku: "SSS-1261-LAV",
        color: "Lavender & Teal",
        swatchHex: "#9b8bc4",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-lavender-teal.jpg",
        stock: 25,
      },
      {
        sku: "SSS-1261-ROS",
        color: "Rose Pink & Teal",
        swatchHex: "#c98ca7",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-rose-teal.jpg",
        stock: 18,
      },
      {
        sku: "SSS-1261-DRP",
        color: "Dusty Rose & Purple",
        swatchHex: "#b87a8d",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-dusty-rose-purple.jpg",
        stock: 14,
      },
      {
        sku: "SSS-1261-PIS",
        color: "Pistachio Green & Purple",
        swatchHex: "#8fb86e",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-pista-purple.jpg",
        stock: 22,
      },
      {
        sku: "SSS-1261-BLU",
        color: "Royal Blue & Purple",
        swatchHex: "#1d6ec2",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-royal-blue-purple.jpg",
        stock: 16,
      },
      {
        sku: "SSS-1261-MUS",
        color: "Mustard & Purple",
        swatchHex: "#cf8d3a",
        price: 1299,
        weightKg: 0.72,
        imageUrl: "/images/sarees/saree-mustard-purple.jpg",
        stock: 20,
      },
    ],
  },
];

// 1261 SKU के लिए CSV/JSON से लोड करने का हेल्पर
export interface CatalogRow {
  parentId: string;
  title: string;
  fabric?: string;
  hsn?: string;
  sku: string;
  color: string;
  swatchHex?: string;
  price: number;
  weightKg?: number;
  imageUrl?: string;
  stock?: number;
}

export function groupRowsIntoParents(rows: CatalogRow[]): SareeParent[] {
  const map = new Map<string, SareeParent>();

  for (const row of rows) {
    const existing = map.get(row.parentId);
    const variant: SareeVariant = {
      sku: row.sku,
      color: row.color,
      swatchHex: row.swatchHex || "#6b5b4b",
      price: Number(row.price) || 0,
      weightKg: Number(row.weightKg) || 0.75,
      imageUrl: getSareeImageUrl(row.sku, row.imageUrl),
      stock: Number(row.stock) || 0,
    };

    if (!existing) {
      map.set(row.parentId, {
        parentId: row.parentId,
        title: row.title,
        fabric: row.fabric || "Powerloom Saree",
        hsn: row.hsn || "5407",
        variants: [variant],
      });
    } else {
      existing.variants.push(variant);
    }
  }

  return Array.from(map.values());
}

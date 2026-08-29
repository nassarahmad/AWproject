const tee = "/images/garment_rack_tees.jpg";
const hoodie = "/images/hoodie_halo_model.jpg";
const sweat = "/images/burgundy_hoodie_texture.jpg";
const pant = "/images/pant_utility.jpg";
const cap = "/images/cap_icon.jpg";
const catTees = "/images/garment_rack_tees.jpg";
const catHoodies = "/images/hoodie_halo_model.jpg";
const catOuter = "/images/hero_model_coat.jpg";
const heroModel = "/images/hero_model_aimowear.jpg";
export const mockupTeeBlack = "/images/garment_rack_tees.jpg";
export const mockupTeeWhite = "/images/garment_rack_tees.jpg";
import { getProductsFromSupabase } from "./supabase";

export type Category = "tees" | "hoodies" | "polo" | "sweaters" | "outer" | "pants" | "acc";

export interface Product {
  id: string;
  code: string;
  name: { en: string; ar: string };
  category: Category;
  price: number;
  image: string;
  secondaryImage?: string;
  fabric: { en: string; ar: string };
  description: { en: string; ar: string };
  sizes: string[];
  stock: Record<string, number>;
  rating: number;
  reviewCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "core-tee-carbon",
    code: "T.01",
    name: {
      en: "AimoWear Essential Tee / Carbon Black",
      ar: "تيشيرت أيمووير الأساسي / أسود كربوني",
    },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "100% Combed Heavy Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    description: {
      en: "Signature AimoWear boxy heavyweight cotton t-shirt with premium ribbed collar and reinforced seams.",
      ar: "تيشيرت أيمووير بقطن ثقيل فاخر وقصة عصرية مريحة مع ياقة معززة وخياطة مزدوجة عالية المتانة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 25, M: 40, L: 35, XL: 20, "2XL": 15, "3XL": 10 },
    rating: 4.9,
    reviewCount: 184,
  },
  {
    id: "core-tee-white",
    code: "T.02",
    name: { en: "AimoWear Studio Tee / Pure White", ar: "تيشيرت أيمووير استوديو / أبيض ناصع" },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "100% Premium Cotton 240GSM", ar: "١٠٠٪ قطن فاخر ٢٤٠ جرام" },
    description: {
      en: "Clean optic white essential tee engineered for sharp print clarity and all-day breathable comfort.",
      ar: "تيشيرت أبيض ناصع مصمم خصيصاً لدقة ونقاء الطباعة وراحة تدوم طوال اليوم.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 30, M: 45, L: 40, XL: 25, "2XL": 18, "3XL": 12 },
    rating: 4.8,
    reviewCount: 142,
  },
  {
    id: "core-tee-sand",
    code: "T.03",
    name: { en: "AimoWear Minimal Tee / Sand Beige", ar: "تيشيرت أيمووير مينيمال / بيج رملي" },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "Heavyweight Combed Cotton 240GSM", ar: "قطن ثقيل مصفف ٢٤٠ جرام" },
    description: {
      en: "Earthy sand beige tone with relaxed drop shoulders, pre-shrunk fabric and flawless finishing.",
      ar: "لون بيج رملي أنيق بأكتاف منسدلة وقماش معالج ضد الانكماش مع تفصيل متقن.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 20, M: 35, L: 30, XL: 15, "2XL": 10, "3XL": 8 },
    rating: 4.8,
    reviewCount: 96,
  },
  {
    id: "core-tee-grey",
    code: "T.04",
    name: { en: "AimoWear Melange Tee / Heather Grey", ar: "تيشيرت أيمووير ميلانج / رمادي" },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "Heather Cotton Jersey 240GSM", ar: "جيرسي قطن ميلانج ٢٤٠ جرام" },
    description: {
      en: "Subtle textured heather grey with modern regular fit, ultra soft handfeel and durable construction.",
      ar: "رمادي ميلانج كلاسيكي بملمس ناعم وخياطة متينة ملائمة للاستخدام اليومي والطباعة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 18, M: 30, L: 28, XL: 14, "2XL": 12, "3XL": 6 },
    rating: 4.7,
    reviewCount: 78,
  },
  {
    id: "core-tee-olive",
    code: "T.05",
    name: { en: "AimoWear Tactical Tee / Forest Olive", ar: "تيشيرت أيمووير تاكتيكال / زيتي غابي" },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    description: {
      en: "Rich deep forest olive shade with reinforced collar and high-density cotton weave.",
      ar: "لون زيتي غابي عميق بقطن عالي الكثافة وياقة مضلعة متينة تدوم طويلاً.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 15, M: 28, L: 22, XL: 12, "2XL": 8, "3XL": 5 },
    rating: 4.8,
    reviewCount: 64,
  },
  {
    id: "core-tee-burgundy",
    code: "T.06",
    name: {
      en: "AimoWear Atelier Tee / Burgundy Wine",
      ar: "تيشيرت أيمووير آتيليه / بورغندي عنابي",
    },
    category: "tees",
    price: 5,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    description: {
      en: "Deep wine burgundy shade crafted from premium breathable combed cotton.",
      ar: "لون عنابي بورغندي فاخر منسوج من أجود خيوط القطن المريح عالي الجودة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 16, M: 25, L: 20, XL: 10, "2XL": 8, "3XL": 4 },
    rating: 4.9,
    reviewCount: 52,
  },
];

let activeProducts: Product[] = [...PRODUCTS];
const CATALOG_STORAGE = "aimowear.catalog";

function readCatalogProducts(): Product[] {
  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(CATALOG_STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item: Product) => ({
            ...item,
            image: item.image || pickImage(item.category),
          })) as Product[];
        }
      }
    }
  } catch (e) {
    console.debug(e);
  }
  return [];
}

function writeCatalogProducts(products: Product[]) {
  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      localStorage.setItem(CATALOG_STORAGE, JSON.stringify(products));
    }
  } catch (e) {
    console.debug(e);
  }
}

function pickImage(category: Category): string {
  switch (category) {
    case "hoodies":
      return hoodie;
    case "outer":
      return sweat;
    case "pants":
      return pant;
    case "acc":
      return cap;
    default:
      return tee;
  }
}

function normalizeSupabaseProduct(row: Record<string, unknown>): Product {
  const category = String(row.category || "tees") as Category;
  const sizes = Array.isArray(row.sizes)
    ? row.sizes.map((item) => String(item))
    : typeof row.sizes === "string"
      ? row.sizes
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : ["S", "M", "L", "XL"];

  const stockRaw = row.stock;
  const stock: Record<string, number> = {};
  if (stockRaw && typeof stockRaw === "object" && !Array.isArray(stockRaw)) {
    Object.entries(stockRaw as Record<string, unknown>).forEach(([key, value]) => {
      stock[key] = Number(value) || 0;
    });
  }
  if (Object.keys(stock).length === 0) {
    sizes.forEach((size) => {
      stock[size] = 10;
    });
  }

  const rawName = row.name as Record<string, unknown> | undefined;
  const rawFabric = row.fabric as Record<string, unknown> | undefined;
  const rawDescription = row.description as Record<string, unknown> | undefined;

  return {
    id: String(row.id || ""),
    code: String(row.code || ""),
    name: {
      en: String(row.name_en || rawName?.en || "Untitled"),
      ar: String(row.name_ar || rawName?.ar || "بدون عنوان"),
    },
    category,
    price: Number(row.price) || 0,
    image: String(row.image || pickImage(category)),
    fabric: {
      en: String(row.fabric_en || rawFabric?.en || "Standard fabric"),
      ar: String(row.fabric_ar || rawFabric?.ar || "قماش قياسي"),
    },
    description: {
      en: String(row.description_en || rawDescription?.en || "No description available"),
      ar: String(row.description_ar || rawDescription?.ar || "لا يوجد وصف"),
    },
    sizes,
    stock,
    rating: Number(row.rating) || 0,
    reviewCount: Number(row.review_count || row.reviewCount) || 0,
  };
}

export function getCatalogProducts(): Product[] {
  const stored = readCatalogProducts();
  if (stored.length > 0) return stored;
  return activeProducts;
}

export function createCatalogProduct(product: Product): Product {
  const stored = readCatalogProducts();
  const next = [product, ...stored];
  writeCatalogProducts(next);
  activeProducts = next;
  return product;
}

export function deleteCatalogProduct(id: string): Product[] {
  const stored = readCatalogProducts();
  const next = stored.filter((item) => item.id !== id);
  writeCatalogProducts(next);
  activeProducts = next;
  return next;
}

export async function loadProducts(): Promise<Product[]> {
  const remoteRows = await getProductsFromSupabase();
  if (remoteRows && remoteRows.length > 0) {
    const mapped = remoteRows.map((row) =>
      normalizeSupabaseProduct(row as Record<string, unknown>),
    );
    activeProducts = mapped;
    return mapped;
  }

  activeProducts = [...PRODUCTS];
  return activeProducts;
}

export function getProduct(id: string): Product | undefined {
  return getCatalogProducts().find((p) => p.id === id);
}

export function totalStock(p: Product): number {
  return Object.values(p.stock).reduce((a, b) => a + b, 0);
}

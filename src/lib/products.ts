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
    id: "aimo-made-in-jordan-black",
    code: "AW.JO.01",
    name: {
      en: 'AimoWear "Made in Jordan" Heritage Tee / Black',
      ar: 'تيشيرت "صنع في الأردن" التراثي / أسود',
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    secondaryImage: "/images/garment_rack_tees.jpg",
    fabric: { en: "100% Combed Heavy Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    description: {
      en: "Signature Made in Jordan edition featuring national symbols: Golden Crown, Desert Camel, Arabic Coffee Finjan, and Red Stamp Seal.",
      ar: "إصدار صنع في الأردن المميز بطباعة الرموز الوطنية التراثية: التاج الملكي، الجمل العربي، فنجان القهوة الأصيل، وختم خارطة المملكة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 35, M: 50, L: 45, XL: 30, "2XL": 20, "3XL": 15 },
    rating: 5.0,
    reviewCount: 128,
  },
  {
    id: "aimo-jordan-license-plate",
    code: "AW.JO.02",
    name: {
      en: "AimoWear +962 License Plate Tee / Black",
      ar: "تيشيرت نمرة الأردن +962 كلاسيك / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_jordan_license_plate_1788034835291.jpg",
    secondaryImage: "/images/aimowear/tee_gold_crown_folded_1788035022509.jpg",
    fabric: { en: "100% Heavyweight Cotton 240GSM", ar: "١٠٠٪ قطن نقي عالي الكثافة ٢٤٠ جرام" },
    description: {
      en: "Vintage Jordanian vehicle license plate graphic with national flag, JO insignia, coat of arms, and +962 | 1946.",
      ar: "تصميم نمرة السيارات الأردنية الكلاسيكية مع العلم الأردني وشعار المملكة ورمز الاتصال +962 وعام الاستقلال 1946.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 25, M: 40, L: 35, XL: 20, "2XL": 15, "3XL": 10 },
    rating: 4.9,
    reviewCount: 94,
  },
  {
    id: "aimo-jordan-crown-shemagh",
    code: "AW.JO.03",
    name: {
      en: "AimoWear Royal Crown & Shemagh Back Tee / Black",
      ar: "تيشيرت التاج والشماغ الأردني الملكي / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_jordan_shemagh_back_1788034955206.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف فاخر ٢٤٠ جرام" },
    description: {
      en: "Front chest golden crown with a full back traditional red-and-white Jordanian keffiyeh stripe and HASHEMITE KINGDOM typography.",
      ar: "تاج ملكي ذهبي على الصدر مع طباعة ظهر عمودية للشماغ الأردني الأحمر المهدب وعبارة JORDAN HASHEMITE KINGDOM.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 40, M: 60, L: 50, XL: 30, "2XL": 25, "3XL": 15 },
    rating: 5.0,
    reviewCount: 146,
  },
  {
    id: "aimo-made-in-jordan-white",
    code: "AW.JO.04",
    name: {
      en: 'AimoWear "Made in Jordan" Heritage Tee / White',
      ar: 'تيشيرت "صنع في الأردن" التراثي / أبيض',
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_made_in_jordan_white_1788034943016.jpg",
    secondaryImage: "/images/aimowear/tee_ronaldo_cr7_white_1788034923531.jpg",
    fabric: { en: "100% Optic White Combed Cotton 240GSM", ar: "١٠٠٪ قطن أبيض ناصع ٢٤٠ جرام" },
    description: {
      en: "Pure white edition of the iconic Made in Jordan heritage tee with crown, camel, finjan, and stamp.",
      ar: "النسخة البيضاء الناصعة من تيشيرت صنع في الأردن الأيقوني برموزه الوطنية الأربعة الفاخرة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 30, M: 45, L: 40, XL: 25, "2XL": 18, "3XL": 12 },
    rating: 4.9,
    reviewCount: 88,
  },
  {
    id: "aimo-jordan-royal-coat-of-arms",
    code: "AW.JO.05",
    name: {
      en: "AimoWear Hashemite Royal Emblem Tee / White",
      ar: "تيشيرت شعار المملكة الأردنية الهاشمية / أبيض",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_jordan_royal_emblem_1788034885761.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_white_1788034943016.jpg",
    fabric: { en: "100% Heavy Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    description: {
      en: "High-fidelity full color Jordanian Royal Coat of Arms with calligraphy 'المملكة الأردنية الهاشمية'.",
      ar: "طباعة فائقة الدقة لشعار المملكة الأردنية الهاشمية بألوانه الكاملة مع خط عربي أصيل وعبارة THE HASHEMITE KINGDOM.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 25, M: 35, L: 30, XL: 20, "2XL": 15, "3XL": 8 },
    rating: 5.0,
    reviewCount: 112,
  },
  {
    id: "aimo-hoodie-butterfly-cream",
    code: "AW.HD.01",
    name: {
      en: "AimoWear Butterfly Minimalist Hoodie / Sand Cream",
      ar: "هودي الفراشة بيج رملي / أوفرسايز",
    },
    category: "hoodies",
    price: 12,
    image: "/images/aimowear/hoodie_butterfly_cream_1788034848641.jpg",
    secondaryImage: "/images/hoodie_halo_model.jpg",
    fabric: { en: "420 GSM Brushed Cotton Fleece", ar: "قطن صوف داخلي فليس فاخر ٤٢٠ جرام" },
    description: {
      en: "Aesthetic warm sand cream hoodie with realistic monarch butterfly embroidery on chest pocket.",
      ar: "هودي أوفرسايز بيج رملي دافئ ومريح بتطريز وطباعة فراشة ملكية راقية على الصدر بخيوط متباينة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 15, M: 25, L: 20, XL: 12, "2XL": 8, "3XL": 5 },
    rating: 4.9,
    reviewCount: 79,
  },
  {
    id: "aimo-jordan-gold-shield",
    code: "AW.JO.06",
    name: {
      en: "AimoWear Antique Gold Royal Shield Tee / Black",
      ar: "تيشيرت الدرع الملكي الأردني الذهبي / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_gold_crown_folded_1788035022509.jpg",
    secondaryImage: "/images/aimowear/tee_jordan_royal_emblem_1788034885761.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن نقي ٢٤٠ جرام" },
    description: {
      en: "Luxurious antique gold Hashemite shield crest with elegant calligraphy on midnight black canvas.",
      ar: "شعار الدرع الملكي والتاج الهاشمي باللون الذهبي الفاخر على خلفية سوداء داكنة بتصميم ملكي مهيب.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 20, M: 30, L: 28, XL: 16, "2XL": 10, "3XL": 6 },
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: "aimo-jordan-jubilee-80",
    code: "AW.JO.07",
    name: {
      en: "AimoWear National Jubilee 80 Floral Tee / Black",
      ar: "تيشيرت اليوبيل الوطني 80 مع الزهور / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_jubilee_floral_80_1788035010497.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    description: {
      en: "Celebratory '80' Jubilee emblem infused with Jordanian flag hues and artistic botanical flowers.",
      ar: "تصميم يوبيل الاستقلال رقم 80 مزين بألوان العلم الأردني وأكاليل الزهور الطبيعية الأنيقة.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 18, M: 28, L: 25, XL: 14, "2XL": 9, "3XL": 5 },
    rating: 4.9,
    reviewCount: 54,
  },
  {
    id: "aimo-hoodie-stitch-pink",
    code: "AW.HD.02",
    name: {
      en: "AimoWear Stitch & Butterfly Hoodie / Soft Pink",
      ar: "هودي ستيتش والفراشة / وردي ناعم",
    },
    category: "hoodies",
    price: 12,
    image: "/images/aimowear/hoodie_pink_stitch_1788034910329.jpg",
    secondaryImage: "/images/burgundy_hoodie_texture.jpg",
    fabric: { en: "400 GSM Cozy Cotton Fleece", ar: "قطن ميلتون شتوي مبطن ٤٠٠ جرام" },
    description: {
      en: "Playful and cozy soft pink fleece hoodie with Stitch and pink butterfly illustration.",
      ar: "هودي شتوي وردي ناعم وفائق الدفء برسمة شخصية ستيتش الكرتونية المحبوبة مع الفراشة على الصدر.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 22, M: 35, L: 30, XL: 18, "2XL": 10, "3XL": 5 },
    rating: 4.9,
    reviewCount: 103,
  },
  {
    id: "aimo-hoodie-gojo-white",
    code: "AW.HD.03",
    name: {
      en: "AimoWear Gojo Satoru Manga Hoodie / White",
      ar: "هودي غوجو ساتورو إنمي مانجا / أبيض",
    },
    category: "hoodies",
    price: 12,
    image: "/images/aimowear/hoodie_anime_gojo_white_1788034897542.jpg",
    secondaryImage: "/images/aimowear/hoodie_butterfly_cream_1788034848641.jpg",
    fabric: { en: "450 GSM Heavy French Terry", ar: "قطن فرينش تيري سميك ٤٥٠ جرام" },
    description: {
      en: "Anime Jujutsu Kaisen Gojo Satoru iconic manga panel with Japanese kanji typography.",
      ar: "هودي استريتوير أبيض بطباعة مانجا لشخصية غوجو ساتورو الشهيرة مع كانجي ياباني أصيل 五条 悟.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 30, M: 50, L: 45, XL: 28, "2XL": 18, "3XL": 10 },
    rating: 5.0,
    reviewCount: 215,
  },
  {
    id: "aimo-palestine-calligraphy-map",
    code: "AW.PL.01",
    name: {
      en: "AimoWear Palestine Calligraphy Map Tee / Black",
      ar: "تيشيرت خارطة فلسطين بالخط العربي / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_palestine_map_black_1788034861799.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    description: {
      en: "Chest pocket silhouette of the historical map of Palestine formed by graceful Arabic calligraphy.",
      ar: "خارطة فلسطين التاريخية مصممة بأبيات وكلمات بالخط العربي الأصيل على موضع الصدر بأناقة عالية.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 50, M: 80, L: 75, XL: 45, "2XL": 30, "3XL": 20 },
    rating: 5.0,
    reviewCount: 340,
  },
  {
    id: "aimo-ronaldo-cr7-white",
    code: "AW.SP.01",
    name: {
      en: "AimoWear Ronaldo CR7 Shooting Tee / White",
      ar: "تيشيرت رونالدو CR7 الرياضي / أبيض",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_ronaldo_cr7_white_1788034923531.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_white_1788034943016.jpg",
    fabric: { en: "Sport Cotton Blend 240GSM", ar: "مزيج قطن رياضي مريح ٢٤٠ جرام" },
    description: {
      en: "Dynamic back print of Cristiano Ronaldo 7 with ball and minimal front chest CR7 badge.",
      ar: "طباعة ظهر ديناميكية لحركة تسديد الدون كريستيانو رونالدو رقم 7 مع شعار CR7 الأنيق على الصدر.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 35, M: 55, L: 48, XL: 26, "2XL": 18, "3XL": 12 },
    rating: 4.9,
    reviewCount: 165,
  },
  {
    id: "aimo-jordan-mosaic-map",
    code: "AW.JO.08",
    name: {
      en: "AimoWear Jordan Mosaic Cultural Map Tee / Black",
      ar: "تيشيرت خارطة الأردن التراثية موزاييك / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_jordan_mosaic_map_1788034996704.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    description: {
      en: "Jordan geographic outline filled with Petra, Roman amphitheater, shemagh and cultural artwork.",
      ar: "خارطة الأردن الجغرافية المزدانة بمعالم البتراء، المدرج الروماني، الشماغ، والتراث الأردني الأصيل الملون.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 25, M: 40, L: 35, XL: 20, "2XL": 14, "3XL": 8 },
    rating: 4.9,
    reviewCount: 82,
  },
  {
    id: "aimo-meme-plz-use-it",
    code: "AW.MM.01",
    name: {
      en: 'AimoWear "PLZ USE IT" Meme Tee / White',
      ar: 'تيشيرت "PLZ USE IT" الفكاهي / أبيض',
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_meme_plz_use_it_1788034979675.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_white_1788034943016.jpg",
    fabric: { en: "100% Soft Jersey Cotton 240GSM", ar: "١٠٠٪ قطن جيرسي ناعم ٢٤٠ جرام" },
    description: {
      en: "Viral humorous stickman offering a brain with bold black text 'PLZ USE IT'.",
      ar: 'تيشيرت ميم فكاهي شهير لرجل الخط يقدم عقلاً مع عبارة "PLZ USE IT" خفيفة الظل وعصرية.',
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 20, M: 35, L: 30, XL: 18, "2XL": 12, "3XL": 6 },
    rating: 4.8,
    reviewCount: 91,
  },
  {
    id: "aimo-hashemite-gold-crown",
    code: "AW.JO.09",
    name: {
      en: "AimoWear Luxury Hashemite Crown Tee / Black",
      ar: "تيشيرت التاج الهاشمي الذهبي الفاخر / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_gold_crown_folded_1788035022509.jpg",
    secondaryImage: "/images/aimowear/tee_jordan_license_plate_1788034835291.jpg",
    fabric: { en: "100% Heavy Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف فاخر ٢٤٠ جرام" },
    description: {
      en: "Refined royal gold crown with 'THE HASHEMITE KINGDOM OF JORDAN' golden typography.",
      ar: "التاج الملكي الهاشمي الذهبي مع عبارة المملكة الأردنية الهاشمية بتدرجات ذهبية فخمة على قميص أسود مريح.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 35, M: 55, L: 45, XL: 28, "2XL": 20, "3XL": 12 },
    rating: 5.0,
    reviewCount: 153,
  },
  {
    id: "aimo-superman-shield",
    code: "AW.DC.01",
    name: {
      en: "AimoWear Superman Classic Shield Tee / Black",
      ar: "تيشيرت شعار سوبرمان الكلاسيكي / أسود",
    },
    category: "tees",
    price: 5,
    image: "/images/aimowear/tee_superman_black_1788034967685.jpg",
    secondaryImage: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن عالي الجودة ٢٤٠ جرام" },
    description: {
      en: "Bold scarlet red and yellow classic Superman diamond shield icon printed on deep black.",
      ar: "شعار سوبرمان الأسطوري باللونين الأحمر والأصفر المشرقين بجودة طباعة فائقة الثبات على نسيج أسود فاخر.",
    },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    stock: { S: 30, M: 45, L: 40, XL: 22, "2XL": 15, "3XL": 10 },
    rating: 4.9,
    reviewCount: 118,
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

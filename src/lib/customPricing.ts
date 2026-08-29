export type CustomType = "none" | "text" | "print" | "both";
export type PrintSizeTier = "small" | "medium" | "large";
export type PlacementSide = "front" | "back";

export interface JordanCity {
  id: string;
  name: { en: string; ar: string };
  fee: number;
}

export const JORDAN_CITIES: JordanCity[] = [
  { id: "zarqa", name: { en: "Zarqa (الزرقاء)", ar: "الزرقاء" }, fee: 1 },
  { id: "amman", name: { en: "Amman (عمّان)", ar: "عمّان" }, fee: 2 },
  { id: "irbid", name: { en: "Irbid (إربد)", ar: "إربد" }, fee: 3 },
  { id: "aqaba", name: { en: "Aqaba (العقبة)", ar: "العقبة" }, fee: 3 },
  { id: "balqa", name: { en: "Balqa / As-Salt (البلقاء / السلط)", ar: "البلقاء / السلط" }, fee: 3 },
  { id: "madaba", name: { en: "Madaba (مادبا)", ar: "مادبا" }, fee: 3 },
  { id: "jerash", name: { en: "Jerash (جرش)", ar: "جرش" }, fee: 3 },
  { id: "ajloun", name: { en: "Ajloun (عجلون)", ar: "عجلون" }, fee: 3 },
  { id: "karak", name: { en: "Al-Karak (الكرك)", ar: "الكرك" }, fee: 3 },
  { id: "tafilah", name: { en: "At-Tafilah (الطفيلة)", ar: "الطفيلة" }, fee: 3 },
  { id: "maan", name: { en: "Ma'an (معان)", ar: "معان" }, fee: 3 },
  { id: "mafraq", name: { en: "Al-Mafraq (المفرق)", ar: "المفرق" }, fee: 3 },
  {
    id: "other",
    name: { en: "Other Regions (باقي المحافظات والمناطق)", ar: "باقي المحافظات والمناطق" },
    fee: 3,
  },
];

export function getDeliveryFeeByCity(cityIdOrName: string): number {
  if (!cityIdOrName) return 2; // Default Amman
  const query = cityIdOrName.trim().toLowerCase();

  if (query.includes("zarqa") || query.includes("زرقاء")) return 1;
  if (query.includes("amman") || query.includes("عمان") || query.includes("عمّان")) return 2;
  return 3;
}

export const BASE_TSHIRT_PRICE = 5; // 5 JOD fixed for all sizes

export interface PrintTierInfo {
  tier: PrintSizeTier;
  extraPrice: number;
  areaPercent: string;
  percentageCoverage: { en: string; ar: string };
  dimensions: { en: string; ar: string };
  name: { en: string; ar: string };
  description: { en: string; ar: string };
  exampleUsage: { en: string; ar: string };
  examples: { en: string; ar: string };
}

export const PRINT_SIZE_TIERS: Record<PrintSizeTier, PrintTierInfo> = {
  small: {
    tier: "small",
    extraPrice: 1, // +1 JOD
    areaPercent: "حتى 15%",
    percentageCoverage: { en: "Up to 15% Area", ar: "حتى 15% من مساحة التيشرت" },
    dimensions: { en: "10 × 10 cm max", ar: "١٠ × ١٠ سم كحد أقصى" },
    name: { en: "Small Print (+1 JOD)", ar: "طباعة صغيرة (+١ دينار)" },
    description: {
      en: "Compact area (up to 15% of garment area) — perfect for chest pocket logos, flags, or single short words.",
      ar: "مساحة مصغرة (حتى 15% من مساحة التيشرت) — مناسبة لكلمة قصيرة، شعار صدر مصغر، أو رمز/علم صغير.",
    },
    exampleUsage: { en: "Chest logo, badge, single word", ar: "شعار صدر، رمز علم، كلمة واحدة" },
    examples: { en: "Chest logo, badge, single word", ar: "شعار صدر، رمز علم، كلمة واحدة" },
  },
  medium: {
    tier: "medium",
    extraPrice: 3, // +3 JOD
    areaPercent: "15% - 40%",
    percentageCoverage: { en: "15% to 40% Area", ar: "15% إلى 40% من مساحة التيشرت" },
    dimensions: { en: "25 × 25 cm standard", ar: "٢٥ × ٢٥ سم مساحة قياسية" },
    name: { en: "Medium Print (+3 JOD)", ar: "طباعة متوسطة (+٣ دنانير)" },
    description: {
      en: "Mid-size graphic area (15% to 40% area) — ideal for artwork, multi-line quotes, or standard chest prints.",
      ar: "مساحة متوسطة (15% إلى 40% من مساحة الصدر أو الظهر) — ملائمة للتصاميم الجرافيكية أو العبارات متعددة الأسطر.",
    },
    exampleUsage: {
      en: "Standard graphic artwork, 2-4 lines text",
      ar: "تصميم جرافيكي، عبارة من ٢-٤ أسطر",
    },
    examples: {
      en: "Standard graphic artwork, 2-4 lines text",
      ar: "تصميم جرافيكي، عبارة من ٢-٤ أسطر",
    },
  },
  large: {
    tier: "large",
    extraPrice: 5, // +5 JOD
    areaPercent: "50% فأكثر",
    percentageCoverage: { en: "50%+ Area (Half or more)", ar: "نصف مساحة التيشرت فأكثر (50%+)" },
    dimensions: { en: "35 × 45 cm full coverage", ar: "٣٥ × ٤٥ سم تغطية واسعة" },
    name: { en: "Large Print (+5 JOD)", ar: "طباعة كبيرة (+٥ دنانير)" },
    description: {
      en: "Large prominent coverage (50%+ of garment area) — full front or back artistic canvas coverage.",
      ar: "مساحة كبرى بارزة (نصف مساحة التيشرت فأكثر) — طباعة كاملة وشاملة تغطي واجهة التيشرت أو ظهره بالكامل.",
    },
    exampleUsage: {
      en: "Full chest/back coverage, oversized posters",
      ar: "طباعة كاملة للواجهة أو الظهر",
    },
    examples: {
      en: "Full chest/back coverage, oversized posters",
      ar: "طباعة كاملة للواجهة أو الظهر",
    },
  },
};

export const TSHIRT_COLORS = [
  {
    id: "black",
    name: { en: "Carbon Black", ar: "أسود كربوني" },
    hex: "#111111",
    borderHex: "#333333",
  },
  {
    id: "white",
    name: { en: "Pure White", ar: "أبيض ناصع" },
    hex: "#f8f9fa",
    borderHex: "#d1d5db",
  },
  {
    id: "heather-grey",
    name: { en: "Heather Grey", ar: "رمادي ميلانج" },
    hex: "#6b7280",
    borderHex: "#4b5563",
  },
  { id: "sand", name: { en: "Sand Beige", ar: "بيج رملي" }, hex: "#d1c2a5", borderHex: "#b5a383" },
  {
    id: "burgundy",
    name: { en: "Burgundy Wine", ar: "بورغندي عنابي" },
    hex: "#5b1e28",
    borderHex: "#7a2b38",
  },
  {
    id: "navy",
    name: { en: "Navy Midnight", ar: "كحلي داكن" },
    hex: "#1b263b",
    borderHex: "#2c3e5e",
  },
  {
    id: "olive",
    name: { en: "Forest Olive", ar: "زيتي غابي" },
    hex: "#283618",
    borderHex: "#3d5224",
  },
] as const;

export type TShirtColorId = (typeof TSHIRT_COLORS)[number]["id"];

export const ARTWORK_COLORS = [
  { id: "white", name: { en: "White", ar: "أبيض" }, hex: "#ffffff" },
  { id: "black", name: { en: "Black", ar: "أسود" }, hex: "#000000" },
  { id: "gold", name: { en: "Metallic Gold", ar: "ذهبي" }, hex: "#eab308" },
  { id: "silver", name: { en: "Silver Chrome", ar: "فضي" }, hex: "#94a3b8" },
  { id: "ember", name: { en: "Ember Orange", ar: "جمر برتقالي" }, hex: "#e85d3a" },
  { id: "blue", name: { en: "Royal Blue", ar: "أزرق ملكي" }, hex: "#2563eb" },
  { id: "emerald", name: { en: "Emerald Green", ar: "أخضر زمردي" }, hex: "#16a34a" },
  { id: "crimson", name: { en: "Crimson Red", ar: "أحمر قاني" }, hex: "#dc2626" },
] as const;

export const PRINT_COLORS = ARTWORK_COLORS;
export type ArtworkColorId = (typeof ARTWORK_COLORS)[number]["id"];

export function calculateItemPrice(
  customType: CustomType = "none",
  tier: PrintSizeTier = "small",
  basePrice: number = BASE_TSHIRT_PRICE,
): {
  basePrice: number;
  printExtraPrice: number;
  totalPrice: number;
  base: number;
  printExtra: number;
  total: number;
} {
  const base = basePrice;
  const printExtra = customType === "none" ? 0 : PRINT_SIZE_TIERS[tier].extraPrice;
  const total = base + printExtra;
  return {
    basePrice: base,
    printExtraPrice: printExtra,
    totalPrice: total,
    base,
    printExtra,
    total,
  };
}

import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Layers, Tag, ExternalLink, ShoppingBag, Check } from "lucide-react";
import { useCurrency } from "@/lib/currency";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/lookbook")({
  component: LookbookPage,
});

interface LookbookItem {
  id: string;
  productId: string;
  title: { en: string; ar: string };
  season: { en: string; ar: string };
  code: string;
  category: "jordan" | "anime" | "hoodies" | "memes" | "sports";
  image: string;
  fabric: { en: string; ar: string };
  tag: { en: string; ar: string };
  price: number;
  description: { en: string; ar: string };
}

const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-jo-01",
    productId: "aimo-made-in-jordan-black",
    title: {
      en: "Made in Jordan Heritage Tee / Black",
      ar: 'تيشيرت "صنع في الأردن" التراثي / أسود',
    },
    season: { en: "Jordan Heritage Edition", ar: "إصدار التراث الأردني الأصيل" },
    code: "AW.JO.01",
    category: "jordan",
    image: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    fabric: { en: "100% Combed Heavy Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    tag: { en: "National Icon", ar: "الأكثر مبيعاً" },
    price: 5,
    description: {
      en: "Signature Made in Jordan edition featuring national symbols: Golden Crown, Desert Camel, Arabic Coffee Finjan, and Red Stamp Seal.",
      ar: "إصدار صنع في الأردن المميز بطباعة الرموز الوطنية التراثية: التاج الملكي، الجمل العربي، فنجان القهوة الأصيل، وختم خارطة المملكة.",
    },
  },
  {
    id: "look-jo-02",
    productId: "aimo-jordan-license-plate",
    title: {
      en: "Jordan +962 License Plate Tee / Black",
      ar: "تيشيرت نمرة الأردن +962 كلاسيك / أسود",
    },
    season: { en: "Street Heritage Collection", ar: "تشكيلة ستريتوير أردنية" },
    code: "AW.JO.02",
    category: "jordan",
    image: "/images/aimowear/tee_jordan_license_plate_1788034835291.jpg",
    fabric: { en: "100% Heavyweight Cotton 240GSM", ar: "١٠٠٪ قطن نقي عالي الكثافة ٢٤٠ جرام" },
    tag: { en: "Vintage Plate", ar: "لوحة كلاسيكية" },
    price: 5,
    description: {
      en: "Vintage Jordanian vehicle license plate graphic with national flag, JO insignia, coat of arms, and +962 | 1946.",
      ar: "تصميم نمرة السيارات الأردنية الكلاسيكية مع العلم الأردني وشعار المملكة ورمز الاتصال +962 وعام الاستقلال 1946.",
    },
  },
  {
    id: "look-jo-03",
    productId: "aimo-jordan-crown-shemagh",
    title: {
      en: "Royal Crown & Shemagh Back Tee / Black",
      ar: "تيشيرت التاج والشماغ الأردني الملكي / أسود",
    },
    season: { en: "Hashemite Royal Series", ar: "سلسلة الفخامة الهاشمية" },
    code: "AW.JO.03",
    category: "jordan",
    image: "/images/aimowear/tee_jordan_shemagh_back_1788034955206.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف فاخر ٢٤٠ جرام" },
    tag: { en: "Dual Sided Print", ar: "طباعة وجه وظهر" },
    price: 5,
    description: {
      en: "Front chest golden crown with a full back traditional red-and-white Jordanian keffiyeh stripe and HASHEMITE KINGDOM typography.",
      ar: "تاج ملكي ذهبي على الصدر مع طباعة ظهر عمودية للشماغ الأردني الأحمر المهدب وعبارة JORDAN HASHEMITE KINGDOM.",
    },
  },
  {
    id: "look-jo-04",
    productId: "aimo-made-in-jordan-white",
    title: {
      en: "Made in Jordan Heritage Tee / Optic White",
      ar: 'تيشيرت "صنع في الأردن" التراثي / أبيض ناصع',
    },
    season: { en: "Optic Studio Edition", ar: "إصدار الأبيض الناصع" },
    code: "AW.JO.04",
    category: "jordan",
    image: "/images/aimowear/tee_made_in_jordan_white_1788034943016.jpg",
    fabric: { en: "100% Optic White Combed Cotton 240GSM", ar: "١٠٠٪ قطن أبيض ناصع ٢٤٠ جرام" },
    tag: { en: "Clean Studio Drop", ar: "إصدار أبيض" },
    price: 5,
    description: {
      en: "Pure white edition of the iconic Made in Jordan heritage tee with crown, camel, finjan, and stamp.",
      ar: "النسخة البيضاء الناصعة من تيشيرت صنع في الأردن الأيقوني برموزه الوطنية الأربعة الفاخرة.",
    },
  },
  {
    id: "look-jo-05",
    productId: "aimo-jordan-royal-coat-of-arms",
    title: {
      en: "Hashemite Royal Coat of Arms Tee / White",
      ar: "تيشيرت شعار المملكة الأردنية الهاشمية / أبيض",
    },
    season: { en: "Official Crest Series", ar: "سلسلة الشعار الرسمي" },
    code: "AW.JO.05",
    category: "jordan",
    image: "/images/aimowear/tee_jordan_royal_emblem_1788034885761.jpg",
    fabric: { en: "100% Heavy Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    tag: { en: "Full Color Crest", ar: "ألوان كاملة" },
    price: 5,
    description: {
      en: "High-fidelity full color Jordanian Royal Coat of Arms with calligraphy 'المملكة الأردنية الهاشمية'.",
      ar: "طباعة فائقة الدقة لشعار المملكة الأردنية الهاشمية بألوانه الكاملة مع خط عربي أصيل وعبارة THE HASHEMITE KINGDOM.",
    },
  },
  {
    id: "look-hd-01",
    productId: "aimo-hoodie-butterfly-cream",
    title: {
      en: "Butterfly Minimalist Oversized Hoodie / Sand Cream",
      ar: "هودي الفراشة بيج رملي / أوفرسايز",
    },
    season: { en: "Autumn / Winter 2026", ar: "موسم الخريف والشتاء" },
    code: "AW.HD.01",
    category: "hoodies",
    image: "/images/aimowear/hoodie_butterfly_cream_1788034848641.jpg",
    fabric: { en: "420 GSM Brushed Cotton Fleece", ar: "قطن صوف داخلي فليس فاخر ٤٢٠ جرام" },
    tag: { en: "Aesthetic Essential", ar: "فراشة طبيعية" },
    price: 12,
    description: {
      en: "Aesthetic warm sand cream hoodie with realistic monarch butterfly embroidery on chest pocket.",
      ar: "هودي أوفرسايز بيج رملي دافئ ومريح بتطريز وطباعة فراشة ملكية راقية على الصدر بخيوط متباينة.",
    },
  },
  {
    id: "look-hd-03",
    productId: "aimo-hoodie-gojo-white",
    title: {
      en: "Gojo Satoru Anime Manga Edition Hoodie / White",
      ar: "هودي غوجو ساتورو إنمي مانجا / أبيض",
    },
    season: { en: "Anime & Manga Studio", ar: "استوديو الإنمي والمانجا" },
    code: "AW.HD.03",
    category: "anime",
    image: "/images/aimowear/hoodie_anime_gojo_white_1788034897542.jpg",
    fabric: { en: "450 GSM Heavy French Terry", ar: "قطن فرينش تيري سميك ٤٥٠ جرام" },
    tag: { en: "Jujutsu Kaisen", ar: "إنمي ياباني" },
    price: 12,
    description: {
      en: "Anime Jujutsu Kaisen Gojo Satoru iconic manga panel with Japanese kanji typography.",
      ar: "هودي استريتوير أبيض بطباعة مانجا لشخصية غوجو ساتورو الشهيرة مع كانجي ياباني أصيل 五条 悟.",
    },
  },
  {
    id: "look-pl-01",
    productId: "aimo-palestine-calligraphy-map",
    title: {
      en: "Palestine Calligraphy Map Pocket Tee / Black",
      ar: "تيشيرت خارطة فلسطين بالخط العربي / أسود",
    },
    season: { en: "Heritage & Identity Series", ar: "سلسلة الهوية والتراث" },
    code: "AW.PL.01",
    category: "jordan",
    image: "/images/aimowear/tee_palestine_map_black_1788034861799.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    tag: { en: "Arabic Calligraphy", ar: "خط عربي أصيل" },
    price: 5,
    description: {
      en: "Chest pocket silhouette of the historical map of Palestine formed by graceful Arabic calligraphy.",
      ar: "خارطة فلسطين التاريخية مصممة بأبيات وكلمات بالخط العربي الأصيل على موضع الصدر بأناقة عالية.",
    },
  },
  {
    id: "look-sp-01",
    productId: "aimo-ronaldo-cr7-white",
    title: {
      en: "Cristiano Ronaldo CR7 Iconic Shoot Tee / White",
      ar: "تيشيرت رونالدو CR7 الرياضي / أبيض",
    },
    season: { en: "Legends Sports Drop", ar: "تشكيلة أساطير الرياضة" },
    code: "AW.SP.01",
    category: "sports",
    image: "/images/aimowear/tee_ronaldo_cr7_white_1788034923531.jpg",
    fabric: { en: "Sport Cotton Blend 240GSM", ar: "مزيج قطن رياضي مريح ٢٤٠ جرام" },
    tag: { en: "CR7 Edition", ar: "إصدار الدون" },
    price: 5,
    description: {
      en: "Dynamic back print of Cristiano Ronaldo 7 with ball and minimal front chest CR7 badge.",
      ar: "طباعة ظهر ديناميكية لحركة تسديد الدون كريستيانو رونالدو رقم 7 مع شعار CR7 الأنيق على الصدر.",
    },
  },
  {
    id: "look-hd-02",
    productId: "aimo-hoodie-stitch-pink",
    title: {
      en: "Stitch & Butterfly Cozy Fleece Hoodie / Soft Pink",
      ar: "هودي ستيتش والفراشة / وردي ناعم",
    },
    season: { en: "Cute Cartoon Studio", ar: "استوديو الكرتون اللطيف" },
    code: "AW.HD.02",
    category: "hoodies",
    image: "/images/aimowear/hoodie_pink_stitch_1788034910329.jpg",
    fabric: { en: "400 GSM Cozy Cotton Fleece", ar: "قطن ميلتون شتوي مبطن ٤٠٠ جرام" },
    tag: { en: "Pastel Pink", ar: "وردي ناعم" },
    price: 12,
    description: {
      en: "Playful and cozy soft pink fleece hoodie with Stitch and pink butterfly illustration.",
      ar: "هودي شتوي وردي ناعم وفائق الدفء برسمة شخصية ستيتش الكرتونية المحبوبة مع الفراشة على الصدر.",
    },
  },
  {
    id: "look-jo-08",
    productId: "aimo-jordan-mosaic-map",
    title: {
      en: "Jordan Mosaic Cultural Map Tee / Black",
      ar: "تيشيرت خارطة الأردن التراثية موزاييك / أسود",
    },
    season: { en: "Cultural Mosaic Series", ar: "سلسلة الفسيفساء الأردنية" },
    code: "AW.JO.08",
    category: "jordan",
    image: "/images/aimowear/tee_jordan_mosaic_map_1788034996704.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ثقيل ٢٤٠ جرام" },
    tag: { en: "Petra & Heritage", ar: "البتراء والتراث" },
    price: 5,
    description: {
      en: "Jordan geographic outline filled with Petra, Roman amphitheater, shemagh and cultural artwork.",
      ar: "خارطة الأردن الجغرافية المزدانة بمعالم البتراء، المدرج الروماني، الشماغ، والتراث الأردني الأصيل الملون.",
    },
  },
  {
    id: "look-mm-01",
    productId: "aimo-meme-plz-use-it",
    title: {
      en: '"PLZ USE IT" Viral Meme Tee / White',
      ar: 'تيشيرت "PLZ USE IT" الفكاهي / أبيض',
    },
    season: { en: "Meme & Humor Drop", ar: "تشكيلة الميمز والفكاهة" },
    code: "AW.MM.01",
    category: "memes",
    image: "/images/aimowear/tee_meme_plz_use_it_1788034979675.jpg",
    fabric: { en: "100% Soft Jersey Cotton 240GSM", ar: "١٠٠٪ قطن جيرسي ناعم ٢٤٠ جرام" },
    tag: { en: "Viral Meme", ar: "ميم شهير" },
    price: 5,
    description: {
      en: "Viral humorous stickman offering a brain with bold black text 'PLZ USE IT'.",
      ar: 'تيشيرت ميم فكاهي شهير لرجل الخط يقدم عقلاً مع عبارة "PLZ USE IT" خفيفة الظل وعصرية.',
    },
  },
  {
    id: "look-jo-09",
    productId: "aimo-hashemite-gold-crown",
    title: {
      en: "Luxury Hashemite Gold Crown Folded Tee / Black",
      ar: "تيشيرت التاج الهاشمي الذهبي الفاخر / أسود",
    },
    season: { en: "Luxury Gold Series", ar: "سلسلة الذهب الملكية" },
    code: "AW.JO.09",
    category: "jordan",
    image: "/images/aimowear/tee_gold_crown_folded_1788035022509.jpg",
    fabric: { en: "100% Heavy Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف فاخر ٢٤٠ جرام" },
    tag: { en: "Gold Typography", ar: "تطريز ذهبي" },
    price: 5,
    description: {
      en: "Refined royal gold crown with 'THE HASHEMITE KINGDOM OF JORDAN' golden typography.",
      ar: "التاج الملكي الهاشمي الذهبي مع عبارة المملكة الأردنية الهاشمية بتدرجات ذهبية فخمة على قميص أسود مريح.",
    },
  },
  {
    id: "look-dc-01",
    productId: "aimo-superman-shield",
    title: {
      en: "Superman Classic Red & Yellow Shield Tee / Black",
      ar: "تيشيرت شعار سوبرمان الكلاسيكي / أسود",
    },
    season: { en: "Superhero Pop Culture", ar: "سلسلة أبطال الكوميكس" },
    code: "AW.DC.01",
    category: "sports",
    image: "/images/aimowear/tee_superman_black_1788034967685.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن عالي الجودة ٢٤٠ جرام" },
    tag: { en: "DC Comics", ar: "سوبرمان الأصلي" },
    price: 5,
    description: {
      en: "Bold scarlet red and yellow classic Superman diamond shield icon printed on deep black.",
      ar: "شعار سوبرمان الأسطوري باللونين الأحمر والأصفر المشرقين بجودة طباعة فائقة الثبات على نسيج أسود فاخر.",
    },
  },
  {
    id: "look-jo-07",
    productId: "aimo-jordan-jubilee-80",
    title: {
      en: "Jordan National Jubilee 80 Floral Tee / Black",
      ar: "تيشيرت اليوبيل الوطني 80 مع الزهور / أسود",
    },
    season: { en: "National Jubilee Edition", ar: "إصدار اليوبيل الوطني" },
    code: "AW.JO.07",
    category: "jordan",
    image: "/images/aimowear/tee_jubilee_floral_80_1788035010497.jpg",
    fabric: { en: "100% Combed Cotton 240GSM", ar: "١٠٠٪ قطن مصفف ٢٤٠ جرام" },
    tag: { en: "Jubilee 80", ar: "يوبيل الاستقلال 80" },
    price: 5,
    description: {
      en: "Celebratory '80' Jubilee emblem infused with Jordanian flag hues and artistic botanical flowers.",
      ar: "تصميم يوبيل الاستقلال رقم 80 مزين بألوان العلم الأردني وأكاليل الزهور الطبيعية الأنيقة.",
    },
  },
];

export function LookbookPage() {
  const { lang } = useI18n();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filters = [
    { id: "all", en: "All Collections (16)", ar: "جميع التشكيلات (١٦)" },
    { id: "jordan", en: "Jordan Heritage", ar: "التراث الأردني الملكي" },
    { id: "hoodies", en: "Fleece Hoodies", ar: "هوديات شتوية" },
    { id: "anime", en: "Anime & Manga", ar: "إنمي ومانجا" },
    { id: "sports", en: "Sports & Pop Culture", ar: "رياضة وأيقونات" },
    { id: "memes", en: "Memes & Humor", ar: "ميمز وفكاهة" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeFilter);

  const handleQuickAdd = (item: LookbookItem) => {
    addItem({
      id: `${item.productId}-L`,
      productId: item.productId,
      name: item.title[lang],
      price: item.price,
      size: "L",
      color: item.category === "hoodies" ? "Cream" : "Black",
      quantity: 1,
      image: item.image,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center space-y-4 border-b border-border pb-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-[11px] font-mono uppercase tracking-[0.2em] rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {lang === "ar" ? "كتالوج أيمووير الرسمي ٢٠٢٦" : "Official AimoWear Catalog 2026"}
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl italic font-normal tracking-tight">
          {lang === "ar" ? "لوحة تصاميم أيمووير" : "AimoWear Official Lookbook"}
        </h1>
        <p className="text-xs sm:text-sm font-mono tracking-wide text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {lang === "ar"
            ? "استعرض تشكيلاتنا الأيقونية من التيشيرتات والهوديات الفاخرة المطبوعة بأعلى معايير الدقة والأناقة."
            : "Explore our authentic studio apparel collection featuring Jordan Heritage, Anime Manga, Minimalist Hoodies, and Viral Icons."}
        </p>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 text-xs font-mono tracking-wider transition-all rounded-xs border ${
                activeFilter === f.id
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-surface text-muted-foreground border-border hover:border-foreground/30"
              }`}
            >
              {lang === "ar" ? f.ar : f.en}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Lookbook Grid */}
      <div className="space-y-16">
        {filteredItems.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-surface/30 p-4 sm:p-6 rounded-xs border border-border/70 ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Canvas */}
              <div
                className={`md:col-span-6 lg:col-span-7 relative group rounded-xs overflow-hidden border border-border/80 shadow-lg bg-black/5 ${
                  isEven ? "md:order-1" : "md:order-2"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                  }}
                  className="w-full aspect-[4/5] object-contain sm:object-cover bg-neutral-900/5 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 border border-border text-[10px] font-mono uppercase tracking-widest text-primary font-bold">
                  {item.code}
                </div>

                <div className="absolute bottom-4 right-4 bg-primary text-white px-3 py-1 text-[10px] font-mono uppercase tracking-widest font-bold shadow-md">
                  {item.tag[lang]}
                </div>
              </div>

              {/* Editorial Details */}
              <div
                className={`md:col-span-6 lg:col-span-5 space-y-5 font-mono ${
                  isEven ? "md:order-2" : "md:order-1"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-primary uppercase tracking-widest font-bold">
                      {item.season[lang]}
                    </span>
                    <span className="text-sm font-bold text-foreground bg-primary/10 border border-primary/30 px-2.5 py-0.5 rounded-xs">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-foreground font-normal">
                    {item.title[lang]}
                  </h2>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description[lang]}
                </p>

                <div className="p-3.5 bg-surface border border-border/60 space-y-1.5 rounded-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <Layers className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === "ar" ? "مواصفات النسيج" : "Fabric Architecture"}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{item.fabric[lang]}</p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleQuickAdd(item)}
                    className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2.5 text-[11px] uppercase tracking-[0.15em] font-bold hover:brightness-110 transition-all shadow-md group rounded-xs"
                  >
                    {addedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{lang === "ar" ? "تمت الإضافة!" : "Added to Bag"}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>
                          {lang === "ar"
                            ? `طلب فوري (${formatPrice(item.price)})`
                            : `Quick Order (${formatPrice(item.price)})`}
                        </span>
                      </>
                    )}
                  </button>

                  <Link
                    to="/custom"
                    className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-4 py-2.5 text-[11px] uppercase tracking-[0.15em] font-bold hover:border-primary transition-colors rounded-xs"
                  >
                    <span>{lang === "ar" ? "تعديل في الاستوديو" : "Customize"}</span>
                  </Link>

                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors py-2 px-1"
                  >
                    <span>{lang === "ar" ? "عرض بالمتجر" : "View in Shop"}</span>
                    <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Banner */}
      <div className="bg-surface/90 border border-border/80 p-8 text-center space-y-4 rounded-xs">
        <h3 className="font-display text-2xl italic text-foreground">
          {lang === "ar"
            ? "هل ترغب بتصميم قطعة مخصصة بالكامل؟"
            : "Ready to Craft Your Unique Piece?"}
        </h3>
        <p className="text-xs font-mono text-muted-foreground max-w-md mx-auto">
          {lang === "ar"
            ? "استخدم استوديو أيمووير للطباعة والتصميم المباشر مع معاينة ثلاثية الأبعاد وفحص الجودة الذكي."
            : "Visit our 3D Custom Studio to print bespoke graphics, custom placement, and real-time Pro Max AI quality audits."}
        </p>
        <Link
          to="/custom"
          className="inline-block bg-primary text-white px-6 py-3 text-[11px] font-mono uppercase tracking-[0.25em] font-bold shadow-lg hover:brightness-110 transition-all rounded-xs"
        >
          {lang === "ar" ? "فتح استوديو التصميم المباشر" : "Launch Custom Studio"}
        </Link>
      </div>
    </div>
  );
}

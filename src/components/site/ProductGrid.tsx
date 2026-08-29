import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, RotateCcw, Eye, Bell, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useWishlist } from "@/lib/wishlist";
import { useReviews } from "@/lib/reviews";
import { isProductCompletelyOutOfStock } from "@/lib/cart";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { PriceRangeSlider } from "@/components/site/PriceRangeSlider";
import { QuickViewModal } from "@/components/site/QuickViewModal";
import { RestockModal } from "@/components/site/RestockModal";
import type { Product } from "@/lib/products";

// Default luxury streetwear placeholders if no items are passed
const tee = "/images/garment_rack_tees.jpg";
const hoodie = "/images/hoodie_halo_model.jpg";
const sweat = "/images/burgundy_hoodie_texture.jpg";
const pant = "/images/pant_utility.jpg";
const cap = "/images/cap_icon.jpg";
const catTees = "/images/garment_rack_tees.jpg";
const catHoodies = "/images/hoodie_halo_model.jpg";
const catOuter = "/images/hero_model_coat.jpg";
const heroModel = "/images/hero_model_aimowear.jpg";

const LUXURY_STREETWEAR_PLACEHOLDERS: Product[] = [
  {
    id: "luxury-tee-ember",
    code: "AW-2026-V1",
    name: { en: "Oversized Heavyweight Tee", ar: "تيشيرت ثقيل مقاس كبير" },
    category: "tees",
    price: 85,
    image: tee,
    secondaryImage: catTees,
    fabric: { en: "300GSM Organic Combed Cotton", ar: "قطن مُمشط عضوي ٣٠٠g" },
    description: {
      en: "Architectural boxy fit with dropped shoulder seams and high-density logo embroidery.",
      ar: "قصة هندسية مربعة بأكتاف منسدلة وتطريز شعار عالي الكثافة.",
    },
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 10, M: 15, L: 8, XL: 4 },
    rating: 4.9,
    reviewCount: 38,
  },
  {
    id: "luxury-hoodie-raw",
    code: "AW-2026-V2",
    name: { en: "Raw Edge Tactical Hoodie", ar: "هودي تكتيكي بحواف خام" },
    category: "hoodies",
    price: 145,
    image: hoodie,
    secondaryImage: catHoodies,
    fabric: { en: "480GSM French Terry Fleece", ar: "صوف فرنسي تيري ٤٨٠g" },
    description: {
      en: "Double-lined hood with custom metal hardware and raw edge hem detail.",
      ar: "غطاء رأس مزدوج البطانة مع معدنات مخصصة وتفاصيل حافة خام.",
    },
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 5, M: 12, L: 10, XL: 2 },
    rating: 5.0,
    reviewCount: 52,
  },
  {
    id: "luxury-pant-cargo",
    code: "AW-2026-V3",
    name: { en: "Distressed Utility Cargo", ar: "بنطال كارجو تكتيكي" },
    category: "pants",
    price: 160,
    image: pant,
    secondaryImage: heroModel,
    fabric: { en: "Heavy Cotton Twill / Ripstop", ar: "قطن تويل ثقيل / ريبستوب" },
    description: {
      en: "Articulated knee tailoring with expandable multi-pockets and cinch cords.",
      ar: "تصميم مفصلي عند الركبة مع جيوب متعددة قابلة للتوسيع ورابط شد.",
    },
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 8, M: 10, L: 6, XL: 3 },
    rating: 4.8,
    reviewCount: 29,
  },
  {
    id: "luxury-sweat-boxy",
    code: "AW-2026-V4",
    name: { en: "Ember Monogram Crewneck", ar: "سويت شيرت بقصة مربعة" },
    category: "outer",
    price: 130,
    image: sweat,
    secondaryImage: catOuter,
    fabric: { en: "400GSM Loopback Cotton", ar: "قطن لوب باك ٤٠٠g" },
    description: {
      en: "Garment-washed charcoal hue with ember stitch detailing and relaxed collar.",
      ar: "لون كربوني مغسول مع تطريز إمبير وياقة مريحة.",
    },
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 12, M: 18, L: 14, XL: 5 },
    rating: 4.7,
    reviewCount: 41,
  },
  {
    id: "luxury-acc-cap",
    code: "AW-2026-V5",
    name: { en: "Minimalist Structured Cap", ar: "قبعة هيئة خفيفة" },
    category: "acc",
    price: 55,
    image: cap,
    secondaryImage: heroModel,
    fabric: { en: "Water-resistant Technical Nylon", ar: "نايلون تقني مقاوم للماء" },
    description: {
      en: "Unstructured 6-panel design with matte black buckle fastener.",
      ar: "تصميم ذو ٦ أجزاء مع إبزيم باللون الأسود غير اللامع.",
    },
    sizes: ["One Size"],
    stock: { "One Size": 25 },
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: "luxury-coat-archived",
    code: "AW-2026-V6",
    name: { en: "Architect Overcoat / Onyx", ar: "معطف المعماري / أونيكس" },
    category: "outer",
    price: 380,
    image: sweat,
    secondaryImage: catOuter,
    fabric: { en: "Wool Blend 480GSM", ar: "خلطة صوف ٤٨٠" },
    description: {
      en: "Long single-breasted overcoat in a heavy wool blend with hand-finished notch lapels.",
      ar: "معطف طويل بصدر واحد من خلطة صوف ثقيلة مع ياقة يدوية.",
    },
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 0, M: 0, L: 0, XL: 0 },
    rating: 4.9,
    reviewCount: 22,
  },
];

export interface ProductGridProps {
  products?: Product[];
  isLoading?: boolean;
  className?: string;
  columnsClassName?: string;
  limit?: number;
  showPriceFilter?: boolean;
}

export function ProductGrid({
  products,
  isLoading = false,
  className = "",
  columnsClassName = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6",
  limit,
  showPriceFilter = true,
}: ProductGridProps) {
  const { lang } = useI18n();
  const { formatCurrency } = useCurrency();
  const { isWishlisted, toggle } = useWishlist();
  const { forProduct } = useReviews();

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);

  // Trigger scroll reveal observer for items entering viewport
  useScrollReveal();

  const sourceItems = useMemo(() => {
    return products && products.length > 0 ? products : LUXURY_STREETWEAR_PLACEHOLDERS;
  }, [products]);

  const [minCatalogPrice, maxCatalogPrice] = useMemo(() => {
    if (sourceItems.length === 0) return [0, 200];
    const prices = sourceItems.map((p) => p.price);
    const min = Math.floor(Math.min(...prices));
    const max = Math.ceil(Math.max(...prices));
    return [Math.min(0, min), Math.max(100, max)];
  }, [sourceItems]);

  const [priceRange, setPriceRange] = useState<[number, number]>([
    minCatalogPrice,
    maxCatalogPrice,
  ]);

  useEffect(() => {
    setPriceRange([minCatalogPrice, maxCatalogPrice]);
  }, [minCatalogPrice, maxCatalogPrice]);

  const filteredByPrice = useMemo(() => {
    if (!showPriceFilter) return sourceItems;
    return sourceItems.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
  }, [sourceItems, priceRange, showPriceFilter]);

  const displayItems = limit ? filteredByPrice.slice(0, limit) : filteredByPrice;

  useEffect(() => {
    // Re-trigger scroll reveal when displayItems change
    if (typeof window !== "undefined") {
      const els = document.querySelectorAll<HTMLElement>(".reveal-on-scroll:not(.is-visible)");
      if (els.length > 0) {
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                const el = e.target as HTMLElement;
                const delay = el.dataset.revealDelay;
                if (delay) el.style.transitionDelay = delay;
                el.classList.add("is-visible");
                io.unobserve(el);
              }
            }
          },
          { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
        );
        els.forEach((el) => io.observe(el));
      }
    }
  }, [displayItems]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {showPriceFilter && (
          <div className="h-28 bg-surface/30 animate-pulse border border-border/20 rounded-xs" />
        )}
        <div className={`${columnsClassName} ${className}`}>
          {Array.from({ length: limit || 4 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse flex flex-col space-y-3 bg-surface/40 p-3 border border-border/20 rounded-xs"
            >
              <div className="aspect-[3/4] bg-surface/80 w-full" />
              <div className="h-3 bg-surface/80 rounded w-1/3" />
              <div className="h-4 bg-surface/80 rounded w-2/3" />
              <div className="h-3 bg-surface/80 rounded w-1/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Price Range Slider Filter at top of grid */}
      {showPriceFilter && sourceItems.length > 0 && (
        <PriceRangeSlider
          min={minCatalogPrice}
          max={maxCatalogPrice}
          value={priceRange}
          onChange={setPriceRange}
          onReset={() => setPriceRange([minCatalogPrice, maxCatalogPrice])}
          totalCount={sourceItems.length}
          totalFilteredCount={filteredByPrice.length}
        />
      )}

      {/* Product Items Grid */}
      {displayItems.length > 0 ? (
        <div className={columnsClassName}>
          {displayItems.map((p, idx) => {
            const wishlisted = isWishlisted(p.id);
            const outOfStock = isProductCompletelyOutOfStock(p);
            const userReviews = forProduct(p.id);
            const totalReviewCount = (p.reviewCount || 0) + userReviews.length;
            const baseRatingSum = (p.rating || 5) * (p.reviewCount || 0);
            const userRatingSum = userReviews.reduce((acc, r) => acc + r.rating, 0);
            const avgRatingNum =
              totalReviewCount > 0
                ? (baseRatingSum + userRatingSum) / totalReviewCount
                : p.rating || 5.0;
            const avgRatingFormatted = avgRatingNum.toFixed(1);

            const secondaryImg =
              p.secondaryImage ||
              (p.category === "tees"
                ? catTees
                : p.category === "hoodies"
                  ? catHoodies
                  : p.category === "outer"
                    ? catOuter
                    : heroModel);

            return (
              <Link
                to="/product/$id"
                params={{ id: p.id }}
                key={p.id}
                className="group cursor-pointer reveal-on-scroll reveal-up magnetic block"
                data-reveal-delay={`${(idx % 4) * 100}ms`}
              >
                <div className="relative aspect-[3/4] bg-surface border border-border/20 overflow-hidden">
                  {/* Primary Product Image */}
                  <img
                    src={p.image || tee}
                    alt={p.name[lang] || p.name.en}
                    width={800}
                    height={1000}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = tee;
                    }}
                    className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                      outOfStock ? "grayscale-[40%] opacity-85" : ""
                    } ${
                      secondaryImg
                        ? "group-hover:opacity-0 group-hover:scale-105"
                        : "group-hover:scale-[1.04]"
                    }`}
                  />

                  {/* Secondary Lifestyle Image Swap on Hover */}
                  {secondaryImg && (
                    <img
                      src={secondaryImg || heroModel}
                      alt={`${p.name[lang] || p.name.en} - Lifestyle`}
                      width={800}
                      height={1000}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = heroModel;
                      }}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100 pointer-events-none"
                    />
                  )}

                  {/* Luxury Fabric Micro-Grain Texture Overlay */}
                  <div className="absolute inset-0 fabric-grain pointer-events-none opacity-40 mix-blend-overlay z-10" />

                  {/* Premium Fabric Light Shimmer Sweep Effect on Hover */}
                  <div className="absolute -inset-x-full inset-y-0 w-[200%] fabric-shimmer-sweep pointer-events-none opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-1/2 transition-transform duration-1000 ease-out z-10" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-md px-2 py-0.5 text-[9px] uppercase tracking-widest text-white border border-white/10 font-mono">
                    {p.code}
                  </div>

                  {/* Out of Stock Badge */}
                  {outOfStock && (
                    <div className="absolute top-3 left-16 z-10 bg-red-950/90 border border-red-500/50 text-red-300 px-2 py-0.5 text-[9px] uppercase tracking-widest font-mono font-bold shadow-xs">
                      Out of Stock
                    </div>
                  )}

                  {/* Top Action Buttons (Wishlist & Quick View Icon) */}
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                    {/* Dedicated Quick View Icon Trigger */}
                    <motion.button
                      type="button"
                      aria-label="Quick View Product"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setQuickViewProduct(p);
                      }}
                      className="p-2 rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-white hover:border-primary hover:text-primary transition-colors focus:outline-none shadow-sm opacity-90 hover:opacity-100"
                      title="Quick View"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </motion.button>

                    {/* Wishlist Button */}
                    <motion.button
                      type="button"
                      aria-label="Wishlist"
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggle(p.id);
                      }}
                      className="p-2 rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-white hover:bg-background transition-colors focus:outline-none shadow-sm"
                    >
                      <motion.div
                        key={wishlisted ? "wishlisted" : "unwishlisted"}
                        initial={{ scale: 0.75, opacity: 0.6 }}
                        animate={{ scale: [0.75, 1.4, 1], opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-colors ${
                            wishlisted
                              ? "fill-primary text-primary"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        />
                      </motion.div>
                    </motion.button>
                  </div>

                  {/* Overlay Hover Tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Hover Quick View Overlay Bar */}
                  <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {outOfStock ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setQuickViewProduct(p);
                          }}
                          className="flex-1 py-2 px-2 bg-background/90 backdrop-blur-md border border-border/60 hover:border-primary text-foreground hover:text-primary text-[10px] uppercase font-mono tracking-wider font-bold flex items-center justify-center gap-1 shadow-lg transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setRestockProduct(p);
                          }}
                          className="py-2 px-2.5 bg-primary text-white border border-primary/80 hover:bg-primary/90 text-[10px] uppercase font-mono tracking-wider font-bold flex items-center justify-center gap-1 shadow-lg transition-colors cursor-pointer shrink-0"
                          title="Notify on Restock"
                        >
                          <Bell className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Notify</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setQuickViewProduct(p);
                        }}
                        className="w-full py-2.5 px-3 bg-background/95 backdrop-blur-md border border-border/60 hover:border-primary text-foreground hover:text-primary text-[10px] uppercase font-mono tracking-widest font-bold flex items-center justify-center gap-2 shadow-xl transition-all hover:bg-primary hover:text-white cursor-pointer group/btn"
                      >
                        <Eye className="w-3.5 h-3.5 text-primary group-hover/btn:text-white transition-colors" />
                        <span>Quick View</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
                      {p.name[lang] || p.name.en}
                    </h3>
                    {p.fabric && (
                      <p className="text-[10px] text-muted-foreground uppercase mt-0.5 tracking-wider line-clamp-1">
                        {p.fabric[lang] || p.fabric.en}
                      </p>
                    )}

                    {/* Star Rating & Social Proof */}
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const starValue = i + 1;
                          const isFull = avgRatingNum >= starValue;
                          const isHalf = !isFull && avgRatingNum >= starValue - 0.5;
                          return (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                isFull
                                  ? "fill-amber-400 text-amber-400"
                                  : isHalf
                                    ? "fill-amber-400/50 text-amber-400"
                                    : "text-muted-foreground/30 fill-none"
                              }`}
                            />
                          );
                        })}
                      </div>
                      <span className="font-mono text-[11px] font-bold text-foreground">
                        {avgRatingFormatted}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        ({totalReviewCount})
                      </span>
                    </div>
                  </div>
                  <span className="text-primary text-sm font-semibold shrink-0">
                    {formatCurrency(p.price)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center border border-dashed border-border/40 bg-surface/20 rounded-xs">
          <p className="text-xs uppercase tracking-[0.2em] font-mono text-muted-foreground mb-3">
            No items match this price range ({formatCurrency(priceRange[0])} &mdash;{" "}
            {formatCurrency(priceRange[1])})
          </p>
          <button
            type="button"
            onClick={() => setPriceRange([minCatalogPrice, maxCatalogPrice])}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-xs uppercase tracking-widest font-mono font-semibold hover:bg-primary/90 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Price Filter</span>
          </button>
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Restock Notification Modal */}
      <RestockModal
        product={restockProduct}
        isOpen={Boolean(restockProduct)}
        onClose={() => setRestockProduct(null)}
      />
    </div>
  );
}

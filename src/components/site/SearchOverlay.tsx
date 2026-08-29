import { useState, useEffect, useRef, useMemo } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Clock,
  ArrowRight,
  Tag,
  Trash2,
  Sparkles,
  Filter,
  Eye,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { getCatalogProducts, loadProducts, type Product, type Category } from "@/lib/products";
import { isProductCompletelyOutOfStock } from "@/lib/cart";
import {
  getSearchHistory,
  saveSearchHistory,
  removeSearchHistoryItem,
  clearSearchHistory,
} from "@/lib/searchHistory";

export interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_TAGS = [
  "Sculpt Hoodie",
  "Carbon Tee",
  "Architect Overcoat",
  "Wool Blend",
  "Cargo Pants",
  "Accessories",
];

const CATEGORIES: { id: Category | "all"; labelEn: string; labelAr: string }[] = [
  { id: "all", labelEn: "All Items", labelAr: "الكل" },
  { id: "tees", labelEn: "Tees", labelAr: "تيشيرتات" },
  { id: "hoodies", labelEn: "Hoodies", labelAr: "هوديز" },
  { id: "outer", labelEn: "Outerwear", labelAr: "معاطف" },
  { id: "pants", labelEn: "Pants", labelAr: "بنطال" },
  { id: "acc", labelEn: "Accessories", labelAr: "إكسسوارات" },
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const { lang, t } = useI18n();
  const { formatCurrency } = useCurrency();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [history, setHistory] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>(() => getCatalogProducts());
  const inputRef = useRef<HTMLInputElement>(null);

  // Load products & history when overlay opens
  useEffect(() => {
    if (isOpen) {
      setHistory(getSearchHistory());
      setProducts(getCatalogProducts());
      loadProducts().then((p) => setProducts(p));

      // Lock body scroll
      document.body.style.overflow = "hidden";

      // Focus input after transition
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // Handle ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Filter products based on search query and category
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      // Category match
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      // Match query across product fields
      const nameEn = p.name.en.toLowerCase();
      const nameAr = p.name.ar.toLowerCase();
      const code = p.code.toLowerCase();
      const category = p.category.toLowerCase();
      const fabricEn = p.fabric.en.toLowerCase();
      const fabricAr = p.fabric.ar.toLowerCase();
      const descEn = p.description.en.toLowerCase();
      const descAr = p.description.ar.toLowerCase();
      const priceStr = p.price.toString();

      return (
        nameEn.includes(q) ||
        nameAr.includes(q) ||
        code.includes(q) ||
        category.includes(q) ||
        fabricEn.includes(q) ||
        fabricAr.includes(q) ||
        descEn.includes(q) ||
        descAr.includes(q) ||
        priceStr.includes(q)
      );
    });
  }, [products, query, selectedCategory]);

  // Predictive Text Suggestions
  const predictiveSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    const matches = new Set<string>();

    products.forEach((p) => {
      // Name matches
      if (p.name.en.toLowerCase().includes(q)) {
        matches.add(p.name.en);
      }
      if (p.name.ar.toLowerCase().includes(q)) {
        matches.add(p.name.ar);
      }
      // Fabric matches
      if (p.fabric.en.toLowerCase().includes(q)) {
        matches.add(p.fabric.en);
      }
      // Product code matches
      if (p.code.toLowerCase().includes(q)) {
        matches.add(p.code);
      }
    });

    return Array.from(matches).slice(0, 5);
  }, [products, query]);

  const handleSelectQuery = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const handleProductClick = (productId: string) => {
    if (query.trim()) {
      const updated = saveSearchHistory(query);
      setHistory(updated);
    }
    onClose();
    navigate({ to: "/product/$id", params: { id: productId } });
  };

  const handleClearHistory = () => {
    const cleared = clearSearchHistory();
    setHistory(cleared);
  };

  const handleRemoveHistoryItem = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const next = removeSearchHistoryItem(item);
    setHistory(next);
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const updated = saveSearchHistory(query);
      setHistory(updated);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Full-Screen / Slide-In Container */}
          <motion.div
            initial={{ x: "100%", opacity: 0.8 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-full max-w-2xl h-full bg-background/95 border-l border-border/60 shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Header with Search Field */}
            <div className="p-6 border-b border-border/50 bg-surface/50 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AimoWear Catalog Search</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSubmitSearch} className="relative">
                <div className="relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-muted-foreground/70 pointer-events-none" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      lang === "ar"
                        ? "بحث عن منتج، رمز، قماش، أو فئة..."
                        : "Search by title, code (V.01), fabric, category..."
                    }
                    className="w-full pl-12 pr-12 py-3.5 bg-background border border-border/80 focus:border-primary focus:ring-1 focus:ring-primary/50 text-sm font-sans text-foreground placeholder:text-muted-foreground/50 transition-all outline-none rounded-none shadow-inner"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-4 p-1 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Clear input"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>

              {/* Category Filter Pills inside Search */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
                <Filter className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 text-[10px] uppercase tracking-wider font-mono font-semibold transition-all whitespace-nowrap border ${
                      selectedCategory === cat.id
                        ? "bg-primary text-white border-primary shadow-xs"
                        : "bg-surface/80 text-muted-foreground border-border/40 hover:text-foreground hover:border-border"
                    }`}
                  >
                    {lang === "ar" ? cat.labelAr : cat.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              {/* Predictive Text Auto-complete Suggestions */}
              {query.trim().length >= 2 && predictiveSuggestions.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-primary/90 font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>Predictive Suggestions</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {predictiveSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleSelectQuery(suggestion)}
                        className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-xs font-mono transition-colors flex items-center gap-1.5 group"
                      >
                        <span>{suggestion}</span>
                        <ChevronRight className="w-3 h-3 text-primary/60 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search History & Trending Searches when input is sparse */}
              {(!query.trim() || query.trim().length < 2) && (
                <div className="space-y-6">
                  {/* Recent Searches */}
                  {history.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-muted-foreground font-mono uppercase tracking-widest font-semibold text-[11px]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Recent Searches</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearHistory}
                          className="text-[10px] text-muted-foreground/70 hover:text-red-400 font-mono flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Clear History</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {history.map((term) => (
                          <div
                            key={term}
                            onClick={() => handleSelectQuery(term)}
                            className="group flex items-center gap-2 px-3 py-1.5 bg-surface border border-border/50 hover:border-primary/60 text-xs font-mono text-foreground hover:text-primary transition-all cursor-pointer"
                          >
                            <span>{term}</span>
                            <button
                              type="button"
                              onClick={(e) => handleRemoveHistoryItem(e, term)}
                              className="text-muted-foreground/50 hover:text-red-400 transition-colors p-0.5"
                              title="Remove term"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Searches */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-2 text-muted-foreground font-mono uppercase tracking-widest font-semibold text-[11px]">
                      <Tag className="w-3.5 h-3.5 text-primary" />
                      <span>Trending Searches</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_TAGS.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleSelectQuery(tag)}
                          className="px-3 py-1.5 bg-surface/60 hover:bg-surface border border-border/40 hover:border-primary/50 text-xs text-muted-foreground hover:text-foreground font-mono transition-colors flex items-center gap-1"
                        >
                          <span>{tag}</span>
                          <ArrowRight className="w-3 h-3 opacity-40 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Matching Product Results */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground uppercase tracking-widest border-b border-border/30 pb-2">
                  <span>{query.trim() ? "Search Results" : "Featured Catalog"}</span>
                  <span className="text-primary font-bold">
                    {filteredProducts.length} {filteredProducts.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-surface/80 border border-border/60 flex items-center justify-center mx-auto text-muted-foreground">
                      <Search className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-foreground font-medium">
                      No matching products found
                    </p>
                    <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                      Try searching with broader terms, like &quot;tee&quot;, &quot;wool&quot;, or
                      check our category filters above.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setSelectedCategory("all");
                      }}
                      className="mt-2 text-xs font-mono text-primary underline underline-offset-4 hover:brightness-125"
                    >
                      Clear search filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredProducts.map((p) => {
                      const outOfStock = isProductCompletelyOutOfStock(p);
                      const title = p.name[lang] || p.name.en;
                      const fabricSpec = p.fabric[lang] || p.fabric.en;

                      return (
                        <div
                          key={p.id}
                          onClick={() => handleProductClick(p.id)}
                          className="group relative bg-surface/40 hover:bg-surface/90 border border-border/50 hover:border-primary/60 transition-all p-3 flex gap-3.5 items-center cursor-pointer shadow-xs hover:shadow-md"
                        >
                          {/* Image Thumbnail */}
                          <div className="relative w-20 h-24 bg-background overflow-hidden shrink-0 border border-border/40">
                            <img
                              src={p.image || "/images/garment_rack_tees.jpg"}
                              alt={title}
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  "/images/garment_rack_tees.jpg";
                              }}
                              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                                outOfStock ? "grayscale-[40%] opacity-80" : ""
                              }`}
                            />
                            <div className="absolute top-1 left-1 bg-black/80 backdrop-blur-xs text-[8px] font-mono font-bold text-white px-1 py-0.5 border border-white/20">
                              {p.code}
                            </div>
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="text-xs font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                              {title}
                            </div>
                            <div className="text-[10px] text-muted-foreground font-mono truncate">
                              {fabricSpec}
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-xs font-mono font-bold text-foreground">
                                {formatCurrency(p.price)}
                              </span>
                              {outOfStock ? (
                                <span className="text-[9px] font-mono uppercase bg-red-950/80 border border-red-500/40 text-red-300 px-1.5 py-0.5">
                                  Out of Stock
                                </span>
                              ) : (
                                <span className="text-[9px] font-mono uppercase bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-1.5 py-0.5">
                                  In Stock
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="text-muted-foreground/40 group-hover:text-primary transition-colors pr-1">
                            <Eye className="w-4 h-4" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Footer with View All Link */}
            <div className="p-4 border-t border-border/50 bg-surface/80 flex items-center justify-between text-xs font-mono">
              <span className="text-muted-foreground text-[10px] uppercase tracking-wider">
                Press{" "}
                <kbd className="px-1.5 py-0.5 bg-background border border-border text-foreground rounded-xs">
                  ESC
                </kbd>{" "}
                to exit
              </span>
              <Link
                to="/shop"
                onClick={onClose}
                className="text-primary hover:underline flex items-center gap-1 font-bold uppercase tracking-wider text-[11px]"
              >
                <span>View Full Shop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

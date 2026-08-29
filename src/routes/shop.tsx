import { createFileRoute } from "@tanstack/react-router";
import { getCatalogProducts, loadProducts, type Category, type Product } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart, getEffectiveStock } from "@/lib/cart";
import { useEffect, useMemo, useState } from "react";
import { ProductGrid } from "@/components/site/ProductGrid";
import { CategoryFilterPills, type CategoryOption } from "@/components/site/CategoryFilterPills";

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

interface ShopSearch {
  c?: Category;
}

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): ShopSearch => ({ c: s.c as Category | undefined }),
  component: Shop,
});

function Shop() {
  const { t, lang } = useI18n();
  const { stockVersion } = useCart();
  const { formatCurrency } = useCurrency();
  const search = Route.useSearch();
  const [cat, setCat] = useState<Category | "all">(search.c ?? "all");
  const [sizeFilter, setSizeFilter] = useState<string | "any">("any");
  const [products, setProducts] = useState<Product[]>(() => getCatalogProducts());

  useEffect(() => {
    let active = true;
    loadProducts().then((list) => {
      if (active) setProducts(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const filterOptions: CategoryOption[] = useMemo(() => {
    const raw: { key: Category | "all"; label: string }[] = [
      { key: "all", label: t("shop.filter.all") },
      { key: "tees", label: lang === "ar" ? "تيشرتات (٥ د.أ)" : "T-Shirts (5 JOD)" },
      { key: "polo", label: lang === "ar" ? "بولو (قريباً)" : "Polo (Coming Soon)" },
      { key: "hoodies", label: lang === "ar" ? "هوديز (قريباً)" : "Hoodies (Coming Soon)" },
      { key: "sweaters", label: lang === "ar" ? "سويترات" : "Sweaters" },
      { key: "outer", label: t("shop.filter.outer") },
      { key: "pants", label: t("shop.filter.pants") },
      { key: "acc", label: t("shop.filter.acc") },
    ];

    return raw.map((item) => {
      const count =
        item.key === "all"
          ? products.length
          : products.filter((p) => p.category === item.key).length;
      return {
        key: item.key,
        label: item.label,
        count,
      };
    });
  }, [products, t, lang]);

  // Which sizes exist in current category
  const availableSizes = useMemo(() => {
    const base = cat === "all" ? products : products.filter((p) => p.category === cat);
    const set = new Set<string>();
    base.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return ALL_SIZES.filter((s) => set.has(s));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat]);

  const visibleProducts = useMemo(() => {
    let list = cat === "all" ? products : products.filter((p) => p.category === cat);
    if (sizeFilter !== "any") {
      list = list.filter(
        (p) => p.sizes.includes(sizeFilter) && getEffectiveStock(p.id, sizeFilter) > 0,
      );
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, sizeFilter, stockVersion]);

  return (
    <div className="px-8 py-16 md:py-24">
      <div className="mb-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-4 font-bold">
          AW / 2026
        </p>
        <h1 className="font-display text-5xl md:text-7xl italic">{t("shop.title")}</h1>
      </div>

      <div className="mb-8 border-b border-border/30 pb-6">
        <CategoryFilterPills
          categories={filterOptions}
          selectedCategory={cat}
          onSelectCategory={(newCat) => {
            setCat(newCat);
            setSizeFilter("any");
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-12">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Filter by size · in stock
        </span>
        <button
          onClick={() => setSizeFilter("any")}
          className={`px-3 py-1.5 text-[10px] uppercase tracking-widest border transition-colors ${sizeFilter === "any" ? "bg-white border-white text-background" : "border-border text-muted-foreground hover:border-white hover:text-white"}`}
        >
          Any
        </button>
        {availableSizes.map((s) => (
          <button
            key={s}
            onClick={() => setSizeFilter(s)}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-widest border transition-colors ${sizeFilter === s ? "bg-primary border-primary text-white" : "border-border text-muted-foreground hover:border-white hover:text-white"}`}
          >
            {s}
          </button>
        ))}
      </div>

      <ProductGrid products={visibleProducts} />

      {visibleProducts.length === 0 && (
        <p className="text-center text-muted-foreground py-20 uppercase tracking-widest text-xs">
          No products in this category yet.
        </p>
      )}
    </div>
  );
}

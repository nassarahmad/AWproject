import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Category } from "@/lib/products";

export interface BreadcrumbItem {
  label: string;
  to?: string;
  search?: Record<string, unknown>;
  isCurrent?: boolean;
}

export interface BreadcrumbNavProps {
  category?: Category | string;
  categoryLabel?: string;
  itemName?: string;
  className?: string;
}

export function BreadcrumbNav({
  category,
  categoryLabel,
  itemName,
  className = "",
}: BreadcrumbNavProps) {
  const { t } = useI18n();

  // Resolve category label if not explicitly provided
  const resolvedCategoryLabel =
    categoryLabel || (category ? t(`shop.filter.${category}`) || category : null);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center flex-wrap gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground/70 ${className}`}
    >
      {/* Home link */}
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-primary transition-colors py-1 group"
      >
        <Home className="w-3 h-3 text-muted-foreground/50 group-hover:text-primary transition-colors" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      <ChevronRight className="w-3 h-3 text-muted-foreground/30 shrink-0" />

      {/* Shop / Collection Link */}
      <Link to="/shop" className="hover:text-primary transition-colors py-1">
        {t("nav.shop") || "Shop"}
      </Link>

      {/* Category Link (if available) */}
      {category && resolvedCategoryLabel && (
        <>
          <ChevronRight className="w-3 h-3 text-muted-foreground/30 shrink-0" />
          <Link
            to="/shop"
            search={{ c: category as Category }}
            className="hover:text-primary transition-colors py-1 font-medium"
          >
            {resolvedCategoryLabel}
          </Link>
        </>
      )}

      {/* Current Product Item Name */}
      {itemName && (
        <>
          <ChevronRight className="w-3 h-3 text-muted-foreground/30 shrink-0" />
          <span
            className="text-foreground font-semibold truncate max-w-[160px] sm:max-w-[260px] md:max-w-[360px]"
            title={itemName}
          >
            {itemName}
          </span>
        </>
      )}
    </nav>
  );
}

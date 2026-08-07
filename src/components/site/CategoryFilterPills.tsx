import { useRef } from "react";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import type { Category } from "@/lib/products";

export interface CategoryOption {
  key: Category | "all";
  label: string;
  count?: number;
}

export interface CategoryFilterPillsProps {
  categories: CategoryOption[];
  selectedCategory: Category | "all";
  onSelectCategory: (category: Category | "all") => void;
  className?: string;
}

export function CategoryFilterPills({
  categories,
  selectedCategory,
  onSelectCategory,
  className = "",
}: CategoryFilterPillsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -200 : 200;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className={`relative w-full group ${className}`}>
      {/* Scroll Left Button (desktop) */}
      <button
        type="button"
        onClick={() => scroll("left")}
        aria-label="Scroll left"
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-background/90 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/50 shadow-md transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Horizontally Scrollable Pills Container */}
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto scrollbar-none py-2 px-1 scroll-smooth touch-pan-x"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div className="flex items-center gap-2 shrink-0 pr-2 border-r border-border/30 mr-1 text-muted-foreground">
          <Layers className="w-3.5 h-3.5 text-primary" />
          <span className="text-[10px] uppercase font-mono tracking-widest font-semibold hidden sm:inline">
            Categories
          </span>
        </div>

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-200 select-none cursor-pointer border ${
                isSelected
                  ? "bg-primary text-white border-primary shadow-[0_0_12px_rgba(232,93,58,0.4)] font-bold scale-[1.02]"
                  : "bg-surface/80 border-border/40 text-muted-foreground hover:text-foreground hover:border-border/80 hover:bg-surface"
              }`}
            >
              <span>{cat.label}</span>
              {cat.count !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected ? "bg-white/20 text-white" : "bg-background/60 text-muted-foreground"
                  }`}
                >
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scroll Right Button (desktop) */}
      <button
        type="button"
        onClick={() => scroll("right")}
        aria-label="Scroll right"
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-background/90 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/50 shadow-md transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Fade Gradients at Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent pointer-events-none md:hidden" />
      <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
    </div>
  );
}

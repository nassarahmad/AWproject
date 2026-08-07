import React from "react";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { useCurrency } from "@/lib/currency";

export interface PriceRangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  onReset?: () => void;
  step?: number;
  className?: string;
  totalFilteredCount?: number;
  totalCount?: number;
}

export function PriceRangeSlider({
  min,
  max,
  value,
  onChange,
  onReset,
  step = 5,
  className = "",
  totalFilteredCount,
  totalCount,
}: PriceRangeSliderProps) {
  const { formatCurrency } = useCurrency();
  const [minVal, maxVal] = value;

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(Number(e.target.value), maxVal - step);
    onChange([val, maxVal]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(Number(e.target.value), minVal + step);
    onChange([minVal, val]);
  };

  const isFiltered = minVal > min || maxVal < max;

  // Percentage calculations for slider highlight track
  const minPercent =
    max > min ? Math.max(0, Math.min(100, ((minVal - min) / (max - min)) * 100)) : 0;
  const maxPercent =
    max > min ? Math.max(0, Math.min(100, ((maxVal - min) / (max - min)) * 100)) : 100;

  // Quick preset price brackets
  const presets = [
    { label: "All Prices", range: [min, max] as [number, number] },
    {
      label: `Under ${formatCurrency(100)}`,
      range: [min, Math.min(100, max)] as [number, number],
    },
    {
      label: `${formatCurrency(100)} - ${formatCurrency(150)}`,
      range: [Math.max(min, 100), Math.min(150, max)] as [number, number],
    },
    {
      label: `${formatCurrency(150)}+`,
      range: [Math.max(min, 150), max] as [number, number],
    },
  ];

  return (
    <div
      className={`p-4 md:p-5 bg-surface/60 border border-border/30 rounded-xs backdrop-blur-xs text-foreground ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary/10 border border-primary/20 text-primary rounded-xs">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-mono font-bold text-foreground">
              Filter by Price
            </h4>
            {totalCount !== undefined && totalFilteredCount !== undefined && (
              <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                Showing {totalFilteredCount} of {totalCount} items
              </p>
            )}
          </div>
        </div>

        {/* Current Selected Price Range Badge */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 bg-background/90 border border-border/40 font-mono text-xs font-semibold text-primary shadow-xs">
            {formatCurrency(minVal)} &mdash; {formatCurrency(maxVal)}
          </div>

          {isFiltered && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase font-mono tracking-widest text-muted-foreground hover:text-primary transition-colors border border-border/20 hover:border-primary/40 bg-background/50"
              title="Reset price range"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Dual Range Slider Bar */}
      <div className="relative w-full h-8 flex items-center my-1">
        {/* Track Background (Charcoal) */}
        <div className="absolute top-1/2 -translate-y-1/2 w-full h-1.5 bg-muted/60 rounded-full overflow-hidden" />

        {/* Active Selected Range Highlight (Ember Gradient) */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-1.5 bg-gradient-to-r from-primary to-orange-500 rounded-full shadow-[0_0_8px_rgba(232,93,58,0.5)] transition-all duration-75"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        {/* Range Inputs */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minVal}
          onChange={handleMinChange}
          className="price-range-thumb absolute w-full h-1.5 bg-transparent appearance-none pointer-events-none z-20 cursor-pointer"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxVal}
          onChange={handleMaxChange}
          className="price-range-thumb absolute w-full h-1.5 bg-transparent appearance-none pointer-events-none z-20 cursor-pointer"
        />
      </div>

      {/* Ticks and Presets */}
      <div className="flex justify-between text-[10px] font-mono text-muted-foreground/80 mt-1 mb-3">
        <span>{formatCurrency(min)}</span>
        <span className="text-primary/70 font-semibold">
          {formatCurrency(Math.round((min + max) / 2))}
        </span>
        <span>{formatCurrency(max)}</span>
      </div>

      {/* Quick Filter Presets */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/20">
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono mr-1">
          Quick Tiers:
        </span>
        {presets.map((preset) => {
          const isActive = minVal === preset.range[0] && maxVal === preset.range[1];
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange(preset.range)}
              className={`px-2.5 py-1 text-[10px] font-mono tracking-wider transition-all border ${
                isActive
                  ? "bg-primary text-white border-primary shadow-[0_0_10px_rgba(232,93,58,0.3)] font-semibold"
                  : "bg-background/40 border-border/30 text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

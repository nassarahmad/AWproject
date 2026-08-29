import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { AuthGate } from "@/components/site/AuthGate";
import { Minus, Plus, Trash2, Truck, Sparkles, Shirt } from "lucide-react";
import {
  JORDAN_CITIES,
  getDeliveryFeeByCity,
  PRINT_SIZE_TIERS,
  BASE_TSHIRT_PRICE,
} from "@/lib/customPricing";
import { useState, useMemo } from "react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, remove, updateQty, count } = useCart();
  const { t, lang } = useI18n();
  const { formatCurrency } = useCurrency();
  const [selectedCity, setSelectedCity] = useState("amman");

  const deliveryFee = useMemo(() => getDeliveryFeeByCity(selectedCity), [selectedCity]);

  // Calculate base t-shirts total and print extras total separately for the full price breakdown
  const { baseTeesTotal, printExtrasTotal, subtotal } = useMemo(() => {
    let base = 0;
    let print = 0;
    for (const item of items) {
      const basePrice = item.basePrice ?? BASE_TSHIRT_PRICE;
      const extra =
        item.printExtra ??
        (item.custom?.printTier ? PRINT_SIZE_TIERS[item.custom.printTier].extraPrice : 0);
      base += basePrice * item.quantity;
      print += extra * item.quantity;
    }
    return {
      baseTeesTotal: base,
      printExtrasTotal: print,
      subtotal: base + print,
    };
  }, [items]);

  const grandTotal = subtotal + (items.length > 0 ? deliveryFee : 0);

  return (
    <AuthGate>
      <div className="px-6 sm:px-8 py-16 max-w-6xl mx-auto min-h-[60vh]">
        <h1 className="font-display text-5xl md:text-6xl italic mb-2">{t("cart.title")}</h1>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-12">
          {count} {lang === "ar" ? "قطعة في السلة" : `item${count === 1 ? "" : "s"}`}
        </p>

        {items.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-border p-12">
            <Shirt className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground mb-6 text-base">{t("cart.empty")}</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/shop"
                className="inline-block bg-primary text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110"
              >
                {t("cart.continue")}
              </Link>
              <Link
                to="/custom"
                className="inline-block border border-border px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-surface"
              >
                {lang === "ar" ? "ابدأ تصميم تيشيرتك الآن" : "Start Custom Tee Studio"}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
            {/* Items List */}
            <div className="space-y-6">
              {items.map((item) => {
                const itemBase = item.basePrice ?? BASE_TSHIRT_PRICE;
                const itemPrintExtra =
                  item.printExtra ??
                  (item.custom?.printTier ? PRINT_SIZE_TIERS[item.custom.printTier].extraPrice : 0);
                const hasPrint =
                  item.custom &&
                  (item.custom.customType
                    ? item.custom.customType !== "none"
                    : Boolean(item.custom.text || item.custom.imageDataUrl));
                const tierInfo = item.custom?.printTier
                  ? PRINT_SIZE_TIERS[item.custom.printTier]
                  : null;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-5 border border-border bg-surface/30 p-5 rounded-sm"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-24 h-32 bg-surface shrink-0 relative border border-border/60 overflow-hidden mx-auto sm:mx-0">
                      <img
                        src={item.image || "/images/garment_rack_tees.jpg"}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                        }}
                        className="w-full h-full object-cover"
                      />
                      {Boolean(item.custom?.imageDataUrl) && (
                        <img
                          src={item.custom?.imageDataUrl || undefined}
                          alt="art"
                          referrerPolicy="no-referrer"
                          className="absolute top-1/3 left-1/2 -translate-x-1/2 max-w-[45%] max-h-[35%] object-contain"
                        />
                      )}
                    </div>

                    {/* Item Details & Price Breakdown */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-medium text-base">{item.name}</h3>
                          <span className="text-primary font-bold text-lg">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>

                        {/* Specs & Customization summary */}
                        <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <span className="font-mono uppercase px-2 py-0.5 bg-surface border border-border text-[10px]">
                              {t("product.size")}: {item.size}
                            </span>
                            {item.custom?.baseColor && (
                              <span className="text-[11px]">
                                {lang === "ar" ? "اللون:" : "Color:"} {item.custom.baseColor}
                              </span>
                            )}
                          </div>

                          {/* Print details badge */}
                          {hasPrint ? (
                            <div className="mt-2 p-2.5 bg-background/80 border border-border/80 text-xs rounded-sm space-y-1">
                              <div className="flex items-center justify-between text-primary font-semibold text-[11px]">
                                <span>
                                  ✨{" "}
                                  {tierInfo
                                    ? tierInfo.name[lang]
                                    : lang === "ar"
                                      ? "طباعة مخصصة"
                                      : "Custom Print"}
                                </span>
                                <span>+{formatCurrency(itemPrintExtra)}</span>
                              </div>
                              <div className="text-[11px] text-muted-foreground flex flex-wrap gap-x-3">
                                <span>
                                  {lang === "ar" ? "الجهة:" : "Side:"}{" "}
                                  {item.custom?.position === "back"
                                    ? lang === "ar"
                                      ? "خلف"
                                      : "Back"
                                    : lang === "ar"
                                      ? "أمام"
                                      : "Front"}
                                </span>
                                {item.custom?.text && (
                                  <span>
                                    {lang === "ar" ? "النص:" : "Text:"} "{item.custom.text}"
                                  </span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <p className="text-[11px] text-muted-foreground/80 mt-1">
                              {lang === "ar"
                                ? "تيشيرت سادة بدون طباعة"
                                : "Plain blank t-shirt (no print)"}
                            </p>
                          )}
                        </div>

                        {/* Single item unit breakdown math */}
                        <div className="mt-3 text-[11px] font-mono text-muted-foreground/90 bg-surface/80 px-2.5 py-1.5 border border-border/40 inline-flex flex-wrap gap-1 items-center">
                          <span>{lang === "ar" ? "تفصيل القطعة:" : "Unit price:"}</span>
                          <span className="text-foreground">
                            {formatCurrency(itemBase)} ({lang === "ar" ? "التيشيرت" : "Tee"})
                          </span>
                          {itemPrintExtra > 0 && (
                            <>
                              <span>+</span>
                              <span className="text-primary">
                                {formatCurrency(itemPrintExtra)} (
                                {lang === "ar" ? "الطباعة" : "Print"})
                              </span>
                            </>
                          )}
                          <span>=</span>
                          <span className="font-bold text-foreground">
                            {formatCurrency(item.price)}
                          </span>
                        </div>
                      </div>

                      {/* Quantity & Delete Actions */}
                      <div className="mt-4 flex items-center justify-between pt-3 border-t border-border/60">
                        <div className="inline-flex items-center border border-border bg-background">
                          <button
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            className="px-3 py-1.5 hover:bg-surface text-muted-foreground hover:text-foreground"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3 text-xs font-mono font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            className="px-3 py-1.5 hover:bg-surface text-muted-foreground hover:text-foreground"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1.5 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t("cart.remove")}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sidebar Summary with Transparent Price Math */}
            <aside className="bg-surface p-6 sm:p-8 h-fit border border-border space-y-6">
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-1">
                  {lang === "ar" ? "ملخص وتفصيل السعر" : "Order Summary"}
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  {lang === "ar"
                    ? "حساب شفاف ودقيق قبل الدفع"
                    : "Clear breakdown before confirmation"}
                </p>
              </div>

              {/* Delivery Zone Selector */}
              <div className="space-y-2 border-y border-border py-4">
                <label className="text-[11px] uppercase tracking-wider font-semibold text-foreground flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-primary" />
                  <span>
                    {lang === "ar" ? "منطقة التوصيل في الأردن:" : "Jordan Delivery Area:"}
                  </span>
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-background border border-border px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary cursor-pointer"
                >
                  {JORDAN_CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name[lang]} — {formatCurrency(city.fee)}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-muted-foreground">
                  {lang === "ar"
                    ? "الزرقاء: ١ د.أ | عمّان: ديناران | باقي المحافظات: ٣ دنانير"
                    : "Zarqa: 1 JOD | Amman: 2 JOD | Other Cities: 3 JOD"}
                </p>
              </div>

              {/* Full Price Math Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{lang === "ar" ? "التيشيرتات الأساسية:" : "Base T-Shirts:"}</span>
                  <span className="font-mono text-foreground">{formatCurrency(baseTeesTotal)}</span>
                </div>

                {printExtrasTotal > 0 && (
                  <div className="flex justify-between text-primary">
                    <span>{lang === "ar" ? "تكلفة الطباعة والتخصيص:" : "Custom Print Fee:"}</span>
                    <span className="font-mono font-semibold">
                      +{formatCurrency(printExtrasTotal)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-muted-foreground">
                  <span>{lang === "ar" ? "رسوم التوصيل:" : "Delivery Fee:"}</span>
                  <span className="font-mono text-foreground">+{formatCurrency(deliveryFee)}</span>
                </div>

                {/* Explicit Formula banner */}
                <div className="p-3 bg-primary/10 border border-primary/25 text-[11px] rounded-sm space-y-1">
                  <div className="font-bold text-primary">
                    {lang === "ar" ? "معادلة السعر الإجمالي:" : "Total Breakdown Formula:"}
                  </div>
                  <div className="font-mono text-[12px] flex items-center justify-between">
                    <span>
                      {formatCurrency(baseTeesTotal)} ({lang === "ar" ? "تيشيرت" : "Tee"})
                      {printExtrasTotal > 0 &&
                        ` + ${formatCurrency(printExtrasTotal)} (${lang === "ar" ? "طباعة" : "Print"})`}
                      {` + ${formatCurrency(deliveryFee)} (${lang === "ar" ? "توصيل" : "Delivery"})`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-border text-base">
                  <span className="font-bold">{t("cart.total")}</span>
                  <span className="text-primary text-2xl font-bold font-mono">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 block text-center bg-primary text-white py-4 text-xs uppercase tracking-[0.3em] font-bold hover:brightness-110 shadow-md transition-all"
              >
                {t("cart.checkout")} →
              </Link>
              <Link
                to="/shop"
                className="block text-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("cart.continue")}
              </Link>
            </aside>
          </div>
        )}
      </div>
    </AuthGate>
  );
}

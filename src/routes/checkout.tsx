import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useCart, type PaymentMethod } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { useI18n } from "@/lib/i18n";
import { AuthGate } from "@/components/site/AuthGate";
import { useState, useMemo } from "react";
import { Banknote, Truck, Info, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  JORDAN_CITIES,
  getDeliveryFeeByCity,
  PRINT_SIZE_TIERS,
  BASE_TSHIRT_PRICE,
} from "@/lib/customPricing";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
});

const BANK = {
  name: "AHMAD MAJED NASSAR NASSAR",
  bank: "Arab Islamic Bank (البنك العربي الإسلامي)",
  accountNumber: "IBAN: JO55 ARAB 0000 0000 0078 9894 8810",
  phone: "00962 78 989 4881",
};

function Checkout() {
  const { items, placeOrder } = useCart();
  const { formatCurrency } = useCurrency();
  const { t, lang } = useI18n();
  const navigate = useNavigate();

  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "amman",
    country: "الأردن (Jordan)",
    zip: "",
    notes: "",
  });

  const [pm, setPm] = useState<PaymentMethod>("cod");

  // Dynamic Jordan delivery calculation
  const shippingFee = useMemo(() => getDeliveryFeeByCity(f.city), [f.city]);

  // Breakdown math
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

  const grandTotal = subtotal + (items.length > 0 ? shippingFee : 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder(
      {
        name: f.name,
        email: f.email,
        phone: f.phone,
        street: f.street + (f.notes ? ` (ملاحظات: ${f.notes})` : ""),
        city: f.city,
        country: f.country,
        zip: f.zip || "11110",
      },
      pm,
    );
    navigate({ to: "/order/$id", params: { id: order.id } });
  };

  const input =
    "w-full bg-background border border-border px-4 py-3.5 text-sm text-foreground outline-none focus:border-primary transition-colors";
  const label =
    "text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 block font-semibold";

  return (
    <AuthGate>
      {items.length === 0 ? (
        <div className="p-20 text-center max-w-xl mx-auto">
          <p className="text-muted-foreground mb-6 text-base">{t("cart.empty")}</p>
          <Link
            to="/shop"
            className="inline-block bg-primary text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold"
          >
            {t("cart.continue")}
          </Link>
        </div>
      ) : (
        <div className="px-6 sm:px-8 py-16 max-w-6xl mx-auto">
          <h1 className="font-display text-5xl md:text-6xl italic mb-3">{t("checkout.title")}</h1>
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-12">
            {lang === "ar"
              ? "الدفع عند الاستلام متاح لجميع محافظات المملكة الأردنية الهاشمية"
              : "Cash on Delivery available throughout the Hashemite Kingdom of Jordan"}
          </p>

          <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
            <div className="space-y-10">
              {/* 01: Contact Information */}
              <section className="bg-surface/40 border border-border p-6 sm:p-8 rounded-sm">
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-6 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px]">
                    1
                  </span>
                  <span>{t("checkout.contact")}</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={label}>{t("checkout.name")} *</label>
                    <input
                      required
                      placeholder={lang === "ar" ? "الاسم الكامل" : "e.g. Ahmad Majed"}
                      value={f.name}
                      onChange={(e) => setF({ ...f, name: e.target.value })}
                      className={input}
                    />
                  </div>
                  <div>
                    <label className={label}>{t("checkout.phone")} (موبايل / واتساب) *</label>
                    <input
                      required
                      type="tel"
                      placeholder="07XXXXXXXX"
                      value={f.phone}
                      onChange={(e) => setF({ ...f, phone: e.target.value })}
                      className={input}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={label}>{t("checkout.email")} *</label>
                    <input
                      required
                      type="email"
                      placeholder="name@example.com"
                      value={f.email}
                      onChange={(e) => setF({ ...f, email: e.target.value })}
                      className={input}
                    />
                  </div>
                </div>
              </section>

              {/* 02: Shipping & Delivery Region in Jordan */}
              <section className="bg-surface/40 border border-border p-6 sm:p-8 rounded-sm">
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-6 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px]">
                    2
                  </span>
                  <span>
                    {t("checkout.shipping")} ({lang === "ar" ? "الأردن" : "Jordan"})
                  </span>
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className={label}>
                      {lang === "ar"
                        ? "المحافظة / المدينة (تُحدد رسوم التوصيل تلقائياً) *"
                        : "City / Governorate (Auto-calculates Delivery) *"}
                    </label>
                    <select
                      value={f.city}
                      onChange={(e) => setF({ ...f, city: e.target.value })}
                      className="w-full bg-background border border-border px-4 py-3.5 text-sm text-foreground outline-none focus:border-primary cursor-pointer font-medium"
                    >
                      {JORDAN_CITIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name[lang]} — {formatCurrency(c.fee)}{" "}
                          {lang === "ar" ? "توصيل" : "shipping"}
                        </option>
                      ))}
                    </select>
                    <div className="mt-2 text-[11px] text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 bg-surface p-2.5 border border-border/60">
                      <span className="text-foreground">
                        📍 {lang === "ar" ? "الزرقاء: ١ د.أ" : "Zarqa: 1 JOD"}
                      </span>
                      <span className="text-foreground">
                        📍 {lang === "ar" ? "عمّان: ٢ د.أ" : "Amman: 2 JOD"}
                      </span>
                      <span className="text-foreground">
                        📍 {lang === "ar" ? "باقي المحافظات: ٣ د.أ" : "All Other Regions: 3 JOD"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className={label}>
                      {t("checkout.address")} (المنطقة، الشارع، رقم البناية) *
                    </label>
                    <input
                      required
                      placeholder={
                        lang === "ar"
                          ? "مثال: دابوق - شارع الملك حسين - عمارة رقم ٤"
                          : "Street, building, apartment..."
                      }
                      value={f.street}
                      onChange={(e) => setF({ ...f, street: e.target.value })}
                      className={input}
                    />
                  </div>

                  <div>
                    <label className={label}>
                      {lang === "ar"
                        ? "ملاحظات إضافية لمندوب التوصيل (اختياري)"
                        : "Delivery notes for courier (Optional)"}
                    </label>
                    <input
                      placeholder={
                        lang === "ar"
                          ? "مثال: قرب دوار الواحة، الاتصال قبل الوصول بـ ١٥ دقيقة"
                          : "e.g. Call 15 mins before arrival"
                      }
                      value={f.notes}
                      onChange={(e) => setF({ ...f, notes: e.target.value })}
                      className={input}
                    />
                  </div>
                </div>
              </section>

              {/* 03: Payment Methods */}
              <section className="bg-surface/40 border border-border p-6 sm:p-8 rounded-sm">
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-6 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px]">
                    3
                  </span>
                  <span>{t("checkout.payment")}</span>
                </h2>

                <div className="space-y-4">
                  {/* Option 1: Cash on Delivery (COD) */}
                  <label
                    className={`flex items-start gap-4 border p-5 cursor-pointer transition-all rounded-sm ${
                      pm === "cod"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border hover:border-foreground/40 bg-background"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pm"
                      value="cod"
                      checked={pm === "cod"}
                      onChange={() => setPm("cod")}
                      className="mt-1 accent-primary h-4 w-4"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Truck className="h-4 w-4 text-primary" />
                          <span className="text-sm font-bold text-foreground">
                            {lang === "ar"
                              ? "الدفع عند الاستلام (Cash on Delivery)"
                              : "Cash on Delivery (COD)"}
                          </span>
                        </div>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-primary/20 text-primary rounded">
                          {lang === "ar" ? "موصى به" : "Recommended"}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                        {lang === "ar"
                          ? "ادفع نقدًا بأمان لمندوب التوصيل عند استلام ومعاينة طلبك على باب بيتك."
                          : "Pay in cash safely to our courier upon receiving your package at your doorstep."}
                      </p>
                    </div>
                  </label>

                  {/* Option 2: Bank Transfer */}
                  <label
                    className={`flex items-start gap-4 border p-5 cursor-pointer transition-all rounded-sm ${
                      pm === "bank"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border hover:border-foreground/40 bg-background"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pm"
                      value="bank"
                      checked={pm === "bank"}
                      onChange={() => setPm("bank")}
                      className="mt-1 accent-primary h-4 w-4"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Banknote className="h-4 w-4 text-primary" />
                        <span className="text-sm font-bold text-foreground">
                          {t("checkout.bank")}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {lang === "ar"
                          ? "تحويل فوري عبر كليك (CliQ) أو الحساب البنكي وإرسال الإشعار."
                          : "Direct transfer via CliQ / Arab Islamic Bank account."}
                      </p>

                      {pm === "bank" && (
                        <div className="mt-4 border-t border-border pt-4 space-y-2 text-xs bg-background/90 p-3 rounded">
                          <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground text-[11px]">
                              {lang === "ar" ? "البنك:" : "Bank:"}
                            </span>
                            <span className="font-semibold">{BANK.bank}</span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground text-[11px]">
                              {lang === "ar" ? "اسم الحساب:" : "Holder:"}
                            </span>
                            <span className="font-mono font-semibold">{BANK.name}</span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground text-[11px]">
                              {lang === "ar" ? "كليك / هاتف:" : "CliQ / Phone:"}
                            </span>
                            <span className="font-mono text-primary font-bold">{BANK.phone}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </section>
            </div>

            {/* Sidebar with Full Explicit Transparent Price Breakdown */}
            <aside className="bg-surface p-6 sm:p-8 border border-border h-fit sticky top-24 space-y-6">
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-1">
                  {lang === "ar" ? "تفصيل الفاتورة والإجمالي" : "Invoice Breakdown"}
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  {items.length} {lang === "ar" ? "منتجات في الطلب" : "items in order"}
                </p>
              </div>

              {/* Items List Snapshot */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 border-y border-border py-3">
                {items.map((i) => {
                  const base = i.basePrice ?? BASE_TSHIRT_PRICE;
                  const print =
                    i.printExtra ??
                    (i.custom?.printTier ? PRINT_SIZE_TIERS[i.custom.printTier].extraPrice : 0);

                  return (
                    <div key={i.id} className="text-xs flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{i.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {t("product.size")}: {i.size} × {i.quantity}
                          {print > 0 &&
                            ` (+${formatCurrency(print)} ${lang === "ar" ? "طباعة" : "print"})`}
                        </p>
                      </div>
                      <span className="font-mono font-semibold">
                        {formatCurrency(i.price * i.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Full Breakdown Math */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{lang === "ar" ? "التيشيرتات الأساسية:" : "Base T-Shirts:"}</span>
                  <span className="font-mono text-foreground">{formatCurrency(baseTeesTotal)}</span>
                </div>

                {printExtrasTotal > 0 && (
                  <div className="flex justify-between text-primary">
                    <span>{lang === "ar" ? "تكلفة الطباعة والتصميم:" : "Custom Printing:"}</span>
                    <span className="font-mono font-semibold">
                      +{formatCurrency(printExtrasTotal)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-muted-foreground">
                  <span>{lang === "ar" ? "رسوم التوصيل:" : "Delivery Fee:"}</span>
                  <span className="font-mono text-foreground">+{formatCurrency(shippingFee)}</span>
                </div>

                {/* Explicit Formula Box */}
                <div className="p-3 bg-primary/10 border border-primary/30 text-[11px] rounded-sm space-y-1">
                  <span className="font-bold text-primary block">
                    {lang === "ar" ? "حساب السعر الإجمالي:" : "Total Price Equation:"}
                  </span>
                  <div className="font-mono text-[12px]">
                    {formatCurrency(baseTeesTotal)} ({lang === "ar" ? "تيشيرت" : "Tee"})
                    {printExtrasTotal > 0 &&
                      ` + ${formatCurrency(printExtrasTotal)} (${lang === "ar" ? "طباعة" : "Print"})`}
                    {` + ${formatCurrency(shippingFee)} (${lang === "ar" ? "توصيل" : "Delivery"})`}
                  </div>
                </div>

                <div className="flex justify-between pt-3 border-t border-border">
                  <span className="text-base font-bold">{t("cart.total")}</span>
                  <span className="text-primary text-2xl font-bold font-mono">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-5 text-xs uppercase tracking-[0.3em] font-bold hover:brightness-110 shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{t("checkout.place")}</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground text-center">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>
                  {lang === "ar"
                    ? "ضمان الجودة ومعاينة المنتج عند الاستلام"
                    : "100% Quality guarantee on delivery"}
                </span>
              </div>
            </aside>
          </form>
        </div>
      )}
    </AuthGate>
  );
}

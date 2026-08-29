import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { AuthGate, AuthGateModal } from "@/components/site/AuthGate";
import { isLoggedIn } from "@/lib/auth";
import { useState, useMemo, useRef } from "react";
import {
  Upload,
  Type,
  X,
  Shirt,
  Sparkles,
  Layers,
  RotateCw,
  Check,
  Info,
  Ruler,
  ShoppingBag,
  Eye,
} from "lucide-react";
import {
  BASE_TSHIRT_PRICE,
  PRINT_SIZE_TIERS,
  TSHIRT_COLORS,
  PRINT_COLORS,
  type CustomType,
  type PrintSizeTier,
  type PlacementSide,
  calculateItemPrice,
} from "@/lib/customPricing";
import { TShirtMockupView } from "@/components/site/TShirtMockupView";

interface CustomSearch {
  base?: string;
}

export const Route = createFileRoute("/custom")({
  validateSearch: (s: Record<string, unknown>): CustomSearch => ({
    base: s.base as string | undefined,
  }),
  component: CustomStudio,
});

export function CustomStudio() {
  const { t, lang } = useI18n();
  const { formatCurrency } = useCurrency();
  const { add } = useCart();
  const navigate = useNavigate();

  // Step 1: Size
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

  // Step 2: Customization Type (سادة / كتابة فقط / طباعة فقط / الاثنين معاً)
  const [customType, setCustomType] = useState<CustomType>("both");

  // Step 3: Print Size Tier (صغيرة / متوسطة / كبيرة)
  const [printTier, setPrintTier] = useState<PrintSizeTier>("medium");

  // Step 4: Placement Side (أمام / خلف) with 3D animation
  const [side, setSide] = useState<PlacementSide>("front");

  // Step 5: Colors
  const [tshirtColorId, setTshirtColorId] = useState<string>("black");
  const [printColorHex, setPrintColorHex] = useState<string>("#ffffff");

  // Custom text and Artwork upload
  const [customText, setCustomText] = useState<string>("AIMO 2026");
  const [uploadedArtwork, setUploadedArtwork] = useState<string | null>(null);
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [showAuthGate, setShowAuthGate] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeTshirtColor = useMemo(
    () => TSHIRT_COLORS.find((c) => c.id === tshirtColorId) ?? TSHIRT_COLORS[0],
    [tshirtColorId],
  );

  // Live calculated pricing
  const pricing = useMemo(() => {
    return calculateItemPrice(customType, printTier);
  }, [customType, printTier]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedArtwork(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveArtwork = () => {
    setUploadedArtwork(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const toggleSide = () => {
    setSide((prev) => (prev === "front" ? "back" : "front"));
  };

  const executeAddToCart = () => {
    const itemName =
      customType === "none"
        ? `${lang === "ar" ? "تيشيرت AimoWear سادة فاخر" : "AimoWear Premium Blank Tee"}`
        : `${lang === "ar" ? "تيشيرت AimoWear مخصص" : "AimoWear Custom Atelier Tee"} (${PRINT_SIZE_TIERS[printTier].name[lang]})`;

    add({
      productId: `aimo-tee-${tshirtColorId}`,
      name: itemName,
      image: "/images/garment_rack_tees.jpg",
      price: pricing.totalPrice,
      basePrice: pricing.basePrice,
      printExtra: pricing.printExtraPrice,
      size: selectedSize,
      quantity: 1,
      custom: {
        customType,
        printTier,
        baseColor: activeTshirtColor.name[lang],
        position: side,
        text: customType === "text" || customType === "both" ? customText : undefined,
        textColor: printColorHex,
        imageDataUrl:
          (customType === "print" || customType === "both") && uploadedArtwork
            ? uploadedArtwork
            : undefined,
      },
    });

    navigate({ to: "/cart" });
  };

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      setShowAuthGate(true);
      return;
    }
    executeAddToCart();
  };

  return (
    <AuthGate
      title={lang === "ar" ? "سجّل الدخول لتخصيص تيشيرتك" : "Sign in to enter the custom studio"}
      description={
        lang === "ar"
          ? "استوديو AimoWear لتخصيص التيشرتات بأعلى جودة مع معاينة حية ثلاثية الأبعاد."
          : "Customize AimoWear authentic apparel with live 3D preview."
      }
    >
      <div className="min-h-screen page-enter">
        {/* Studio Header Banner */}
        <div className="border-b border-border bg-surface/40 py-8 px-6 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-primary/10 border border-primary/30 text-primary text-[10px] uppercase font-bold tracking-widest rounded-xs mb-2">
                <Sparkles className="h-3 w-3" />
                <span>{lang === "ar" ? "استوديو AimoWear الحصري" : "AimoWear Custom Studio"}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl italic font-semibold">
                {lang === "ar" ? "صمّم تيشيرتك الخاص" : "Design Your Custom Tee"}
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                {lang === "ar"
                  ? "تيشرتات براند AimoWear الأصلية · سعر أساسي ثابت ٥ دنانير لجميع المقاسات + خيارات طباعة احترافية"
                  : "Authentic AimoWear tees · Fixed 5 JOD base for all sizes + precision print tiers"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/shop"
                className="px-4 py-2 border border-border text-xs uppercase tracking-wider font-semibold hover:border-foreground transition-colors"
              >
                {lang === "ar" ? "تصفح المتجر الكامل →" : "Shop Collection →"}
              </Link>
            </div>
          </div>
        </div>

        {/* Main Studio Grid: Left Mockup Stage (with 3D Flip) | Right Stepper Controls */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_520px] gap-8 lg:gap-12 items-start">
            {/* ================= STAGE / PREVIEW CONTAINER ================= */}
            <div className="lg:sticky lg:top-24 bg-surface/50 border border-border p-6 sm:p-8 rounded-sm flex flex-col items-center justify-center">
              {/* Top Controls Bar */}
              <div className="w-full flex items-center justify-between gap-4 pb-4 mb-4 border-b border-border/80 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
                    {lang === "ar" ? "معاينة حية وتدوير:" : "Live View:"}
                  </span>
                  <span className="font-mono text-primary font-bold">
                    {side === "front"
                      ? lang === "ar"
                        ? "الواجهة الأمامية (Front)"
                        : "Front View"
                      : lang === "ar"
                        ? "الواجهة الخلفية (Back)"
                        : "Back View"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowGuides(!showGuides)}
                    className={`px-2.5 py-1 text-[11px] font-mono border rounded transition-colors flex items-center gap-1.5 ${
                      showGuides
                        ? "bg-primary/10 border-primary text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Ruler className="h-3 w-3" />
                    <span>{lang === "ar" ? "حدود المساحة" : "Area Guide"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleSide}
                    className="px-3 py-1 bg-background border border-border hover:border-primary text-[11px] font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCw className="h-3 w-3 text-primary" />
                    <span>{lang === "ar" ? "تدوير (Flip)" : "Flip"}</span>
                  </button>
                </div>
              </div>

              {/* Realistic T-Shirt 3D Mockup Component */}
              <TShirtMockupView
                colorHex={activeTshirtColor.hex}
                side={side}
                customType={customType}
                printTier={printTier}
                text={customText}
                textColorHex={printColorHex}
                uploadedArtworkUrl={uploadedArtwork}
                showGuides={showGuides}
                onFlip={toggleSide}
                className="my-2"
              />

              {/* Price Real-time Math Callout */}
              <div className="w-full mt-6 p-4 bg-background border border-border/80 rounded-sm">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-surface border border-border font-mono text-[11px]">
                      {t("product.size")}: {selectedSize}
                    </span>
                    <span className="text-muted-foreground">
                      {lang === "ar" ? "اللون:" : "Color:"} {activeTshirtColor.name[lang]}
                    </span>
                  </div>

                  <div className="font-mono text-sm flex items-center gap-2">
                    <span className="text-muted-foreground">
                      {formatCurrency(pricing.basePrice)}
                    </span>
                    {pricing.printExtraPrice > 0 && (
                      <>
                        <span>+</span>
                        <span className="text-primary font-semibold">
                          {formatCurrency(pricing.printExtraPrice)} (
                          {PRINT_SIZE_TIERS[printTier].name[lang]})
                        </span>
                      </>
                    )}
                    <span>=</span>
                    <span className="font-bold text-base text-foreground">
                      {formatCurrency(pricing.totalPrice)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= RIGHT CONTROLS / ORDER STEPPER ================= */}
            <div className="space-y-8">
              {/* STEP 1: SIZE SELECTION */}
              <section className="bg-surface/30 border border-border p-6 rounded-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-mono text-xs flex items-center justify-center font-bold">
                      1
                    </span>
                    <h3 className="font-semibold text-sm uppercase tracking-wider">
                      {lang === "ar" ? "المقاس (Size)" : "Select Size"}
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    {lang === "ar" ? "سعر ثابت ٥ د.أ لكافة المقاسات" : "Fixed 5 JOD for all sizes"}
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`py-3 text-center text-xs font-mono font-bold border transition-all ${
                        selectedSize === s
                          ? "border-primary bg-primary text-white shadow-sm scale-102"
                          : "border-border bg-background hover:border-foreground/40 text-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </section>

              {/* STEP 2: CUSTOMIZATION TYPE */}
              <section className="bg-surface/30 border border-border p-6 rounded-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-mono text-xs flex items-center justify-center font-bold">
                      2
                    </span>
                    <h3 className="font-semibold text-sm uppercase tracking-wider">
                      {lang === "ar" ? "نوع التخصيص" : "Customization Type"}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Option: Plain / None */}
                  <button
                    type="button"
                    onClick={() => setCustomType("none")}
                    className={`p-3.5 text-left border rounded-sm transition-all flex items-start gap-3 ${
                      customType === "none"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border bg-background hover:border-foreground/40"
                    }`}
                  >
                    <Shirt className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-foreground">
                        {lang === "ar" ? "سادة (بدون تخصيص)" : "Blank Plain Tee"}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar" ? "تيشيرت فاخر ٥ دنانير فقط" : "5 JOD flat"}
                      </div>
                    </div>
                  </button>

                  {/* Option: Text Only */}
                  <button
                    type="button"
                    onClick={() => setCustomType("text")}
                    className={`p-3.5 text-left border rounded-sm transition-all flex items-start gap-3 ${
                      customType === "text"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border bg-background hover:border-foreground/40"
                    }`}
                  >
                    <Type className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-foreground">
                        {lang === "ar" ? "كتابة فقط (Text Only)" : "Text Only"}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar" ? "نص أو عبارة مخصصة" : "Custom wording or quote"}
                      </div>
                    </div>
                  </button>

                  {/* Option: Print Only */}
                  <button
                    type="button"
                    onClick={() => setCustomType("print")}
                    className={`p-3.5 text-left border rounded-sm transition-all flex items-start gap-3 ${
                      customType === "print"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border bg-background hover:border-foreground/40"
                    }`}
                  >
                    <Upload className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-foreground">
                        {lang === "ar" ? "طباعة فقط (Print Only)" : "Graphic Print Only"}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar" ? "شعار، رمز، أو تصميم مصور" : "Logo, symbol, or artwork"}
                      </div>
                    </div>
                  </button>

                  {/* Option: Both Text & Print */}
                  <button
                    type="button"
                    onClick={() => setCustomType("both")}
                    className={`p-3.5 text-left border rounded-sm transition-all flex items-start gap-3 ${
                      customType === "both"
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border bg-background hover:border-foreground/40"
                    }`}
                  >
                    <Layers className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-foreground">
                        {lang === "ar" ? "الاثنين معاً (Text & Print)" : "Both Text & Print"}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar" ? "تصميم ورسمة مع كتابة" : "Combined graphic & phrase"}
                      </div>
                    </div>
                  </button>
                </div>
              </section>

              {/* STEP 3: PRINT SIZE TIER (Visible if customType != 'none') */}
              {customType !== "none" && (
                <section className="bg-surface/30 border border-border p-6 rounded-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-mono text-xs flex items-center justify-center font-bold">
                        3
                      </span>
                      <h3 className="font-semibold text-sm uppercase tracking-wider">
                        {lang === "ar" ? "فئة وحجم الطباعة" : "Print Size Tier"}
                      </h3>
                    </div>
                    <span className="text-[11px] text-primary font-semibold">
                      {lang === "ar" ? "محددة بوضوح بالمسافة والنسبة" : "With exact dimensions"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(["small", "medium", "large"] as PrintSizeTier[]).map((tierKey) => {
                      const tier = PRINT_SIZE_TIERS[tierKey];
                      const isSelected = printTier === tierKey;

                      return (
                        <div
                          key={tierKey}
                          onClick={() => setPrintTier(tierKey)}
                          className={`p-4 border rounded-sm cursor-pointer transition-all flex flex-col justify-between ${
                            isSelected
                              ? "border-primary bg-primary/10 shadow-md ring-1 ring-primary"
                              : "border-border bg-background hover:border-foreground/40"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-xs text-foreground">
                                {tier.name[lang]}
                              </span>
                              <span className="font-mono text-xs font-bold text-primary">
                                +{formatCurrency(tier.extraPrice)}
                              </span>
                            </div>
                            <div className="text-[11px] text-foreground/80 font-medium">
                              {tier.percentageCoverage[lang]}
                            </div>
                            <div className="text-[10px] text-muted-foreground mt-1">
                              {tier.dimensions[lang]}
                            </div>
                            <p className="text-[10px] text-muted-foreground/80 mt-2 leading-relaxed">
                              {tier.exampleUsage[lang]}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-border/50 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                            <span>{lang === "ar" ? "سعر القطعة:" : "Tee Total:"}</span>
                            <span className="font-bold text-foreground">
                              {formatCurrency(BASE_TSHIRT_PRICE + tier.extraPrice)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* STEP 4: PLACEMENT SIDE (Front / Back) */}
              <section className="bg-surface/30 border border-border p-6 rounded-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-mono text-xs flex items-center justify-center font-bold">
                      4
                    </span>
                    <h3 className="font-semibold text-sm uppercase tracking-wider">
                      {lang === "ar" ? "الجهة (Side / Placement)" : "Placement Side"}
                    </h3>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {lang === "ar" ? "يدوّر التيشيرت تلقائياً" : "Auto 3D flip"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSide("front")}
                    className={`py-3.5 px-4 text-center border rounded-sm font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                      side === "front"
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-border bg-background hover:border-foreground/40 text-foreground"
                    }`}
                  >
                    <span>{lang === "ar" ? "الجهة الأمامية (Front)" : "Front Side"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSide("back")}
                    className={`py-3.5 px-4 text-center border rounded-sm font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                      side === "back"
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-border bg-background hover:border-foreground/40 text-foreground"
                    }`}
                  >
                    <span>{lang === "ar" ? "الجهة الخلفية (Back)" : "Back Side"}</span>
                  </button>
                </div>
              </section>

              {/* STEP 5: COLOR PALETTE & ARTWORK DETAILS */}
              <section className="bg-surface/30 border border-border p-6 rounded-sm space-y-6">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-mono text-xs flex items-center justify-center font-bold">
                    5
                  </span>
                  <h3 className="font-semibold text-sm uppercase tracking-wider">
                    {lang === "ar" ? "الألوان والتفاصيل" : "Colors & Design Content"}
                  </h3>
                </div>

                {/* T-Shirt Garment Color Palette */}
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground block mb-2.5">
                    {lang === "ar" ? "لون التيشيرت الأساسي:" : "T-Shirt Garment Color:"}
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {TSHIRT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setTshirtColorId(c.id)}
                        className={`w-9 h-9 rounded-full border-2 transition-transform relative flex items-center justify-center ${
                          tshirtColorId === c.id
                            ? "border-primary scale-110 shadow-md ring-2 ring-primary/40"
                            : "border-border/60 hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name[lang]}
                      >
                        {tshirtColorId === c.id && (
                          <Check
                            className={`h-4 w-4 ${
                              c.hex === "#f8f9fa" ? "text-black" : "text-white"
                            }`}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-2 font-mono">
                    {lang === "ar" ? "اللون المختار:" : "Selected Color:"}{" "}
                    {activeTshirtColor.name[lang]}
                  </p>
                </div>

                {/* Print & Text Color (Visible when customized) */}
                {customType !== "none" && (
                  <div>
                    <label className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground block mb-2.5">
                      {lang === "ar" ? "لون الطباعة / الكتابة:" : "Print & Text Color:"}
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {PRINT_COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setPrintColorHex(c.hex)}
                          className={`w-8 h-8 rounded-full border-2 transition-transform relative flex items-center justify-center ${
                            printColorHex === c.hex
                              ? "border-primary scale-110 shadow-md ring-2 ring-primary/40"
                              : "border-border/60 hover:scale-105"
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name[lang]}
                        >
                          {printColorHex === c.hex && (
                            <Check
                              className={`h-3.5 w-3.5 ${
                                c.hex === "#ffffff" || c.hex === "#e0e0e0" || c.hex === "#e5c07b"
                                  ? "text-black"
                                  : "text-white"
                              }`}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Text Content Input */}
                {(customType === "text" || customType === "both") && (
                  <div className="space-y-2 pt-2 border-t border-border/60">
                    <label className="text-[11px] uppercase tracking-wider font-semibold text-foreground flex items-center gap-1.5">
                      <Type className="h-3.5 w-3.5 text-primary" />
                      <span>
                        {lang === "ar" ? "النص المراد كتابته على التيشيرت:" : "Custom Text:"}
                      </span>
                    </label>
                    <input
                      type="text"
                      maxLength={40}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder={
                        lang === "ar" ? "اكتب اسمك، عبارتك، أو رقمك..." : "Enter custom text..."
                      }
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground outline-none focus:border-primary font-mono transition-colors"
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>
                        {lang === "ar" ? "يظهر فوراً في المعاينة الحيّة" : "Instant live rendering"}
                      </span>
                      <span>{customText.length}/40</span>
                    </div>
                  </div>
                )}

                {/* Artwork Graphic File Upload */}
                {(customType === "print" || customType === "both") && (
                  <div className="space-y-2 pt-2 border-t border-border/60">
                    <label className="text-[11px] uppercase tracking-wider font-semibold text-foreground flex items-center gap-1.5">
                      <Upload className="h-3.5 w-3.5 text-primary" />
                      <span>
                        {lang === "ar"
                          ? "رفع الشعار أو الرسمة (PNG/JPG):"
                          : "Upload Artwork (PNG/JPG):"}
                      </span>
                    </label>

                    {uploadedArtwork ? (
                      <div className="flex items-center justify-between p-3 bg-background border border-border rounded-sm">
                        <div className="flex items-center gap-3">
                          <img
                            src={uploadedArtwork}
                            alt="Uploaded Artwork"
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-contain bg-surface border border-border/60 rounded"
                          />
                          <div>
                            <p className="text-xs font-semibold text-foreground">
                              {lang === "ar" ? "تم رفع التصميم بنجاح" : "Artwork uploaded"}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {lang === "ar"
                                ? "جاهز للطباعة عالية الدقة"
                                : "Ready for precision print"}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveArtwork}
                          className="p-1.5 text-muted-foreground hover:text-red-400 hover:bg-surface rounded transition-colors"
                          title="حذف التصميم"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="border-2 border-dashed border-border hover:border-primary bg-background/50 hover:bg-surface/50 p-5 rounded-sm flex flex-col items-center justify-center cursor-pointer transition-colors text-center">
                        <Upload className="h-6 w-6 text-primary mb-2" />
                        <span className="text-xs font-medium text-foreground">
                          {lang === "ar"
                            ? "انقر لاختيار ملف من جهازك"
                            : "Click to select artwork image"}
                        </span>
                        <span className="text-[10px] text-muted-foreground mt-1">
                          PNG (بخلفية شفافة)، JPG أو WEBP حتى 10MB
                        </span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/svg+xml"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                )}
              </section>

              {/* ACTION: ADD TO CART & SUMMARY */}
              <div className="bg-surface p-6 border border-border rounded-sm space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>{lang === "ar" ? "سعر التيشيرت الأساسي:" : "Base T-Shirt Price:"}</span>
                    <span className="font-mono text-foreground">
                      {formatCurrency(pricing.basePrice)}
                    </span>
                  </div>
                  {pricing.printExtraPrice > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>
                        {lang === "ar" ? "تكلفة الطباعة:" : "Print Fee:"} (
                        {PRINT_SIZE_TIERS[printTier].name[lang]})
                      </span>
                      <span className="font-mono font-semibold">
                        +{formatCurrency(pricing.printExtraPrice)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-3 border-t border-border text-base">
                    <span className="font-bold">
                      {lang === "ar" ? "سعر التيشيرت الإجمالي:" : "Total Item Price:"}
                    </span>
                    <span className="font-mono font-bold text-2xl text-primary">
                      {formatCurrency(pricing.totalPrice)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-white py-4 text-xs uppercase tracking-[0.25em] font-bold hover:brightness-110 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {lang === "ar" ? "إضافة التيشيرت إلى السلة" : "Add Custom Tee to Cart"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Gate Modal if guest clicks add to cart */}
        <AuthGateModal
          open={showAuthGate}
          onClose={() => setShowAuthGate(false)}
          onSuccess={() => {
            setShowAuthGate(false);
            executeAddToCart();
          }}
          title={lang === "ar" ? "تسجيل الدخول للمتابعة" : "Sign in to complete order"}
          description={
            lang === "ar"
              ? "سجّل دخولك لحفظ تصميمك المخصص وإتمام عملية الشراء."
              : "Sign in to save your custom tee and proceed to checkout."
          }
        />
      </div>
    </AuthGate>
  );
}

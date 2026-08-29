import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/site/ProductGrid";
import { PRODUCTS } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  Shirt,
  Sparkles,
  Truck,
  ShieldCheck,
  Palette,
  Ruler,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { BASE_TSHIRT_PRICE, PRINT_SIZE_TIERS } from "@/lib/customPricing";
import { INSTAGRAM_URL } from "@/components/site/Footer";

const heroModel = "/images/hero_model_aimowear.jpg";
const catTees = "/images/garment_rack_tees.jpg";
const catHoodies = "/images/hoodie_halo_model.jpg";
const catOuter = "/images/hero_model_coat.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { t, lang } = useI18n();
  const { formatCurrency } = useCurrency();
  const featured = PRODUCTS.slice(0, 4);

  const heroMarquee = [
    "AimoWear Brand Studio",
    "Amman · Zarqa · Jordan",
    `Base Blank Tees ${formatCurrency(BASE_TSHIRT_PRICE)} Fixed`,
    "Tiered Precision Printing (+1, +3, +5 JOD)",
    "Cash on Delivery Across All Jordan",
    "100% Heavyweight Cotton",
  ];

  useScrollReveal();

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full min-h-[80vh] md:min-h-[85vh] lg:h-[90vh] overflow-hidden flex items-end pb-16 md:pb-20 px-6 sm:px-8 md:px-16 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={heroModel}
            alt="AimoWear Hero Model"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/hero_model_aimowear.jpg";
            }}
            className="w-full h-full object-cover object-top md:object-[center_15%] transition-all duration-700 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent rtl:bg-gradient-to-l" />
        </div>
        <div className="relative z-10 max-w-4xl reveal-up" style={{ animationDelay: "0.2s" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/30 border border-primary/40 text-primary-foreground text-xs uppercase tracking-widest font-bold mb-4 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>
              {lang === "ar" ? "براند AimoWear الأردني للأزياء" : "AimoWear Jordan Atelier"}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] italic mb-6 text-white drop-shadow-sm">
            {t("hero.title.1")} <br />
            {t("hero.title.2")}
          </h1>
          <p className="max-w-xl text-base md:text-lg text-white/90 mb-8 font-light leading-relaxed drop-shadow-sm">
            {lang === "ar"
              ? "تيشرتات قطنية فاخرة بسعر أساسي ٥ دنانير لجميع المقاسات، مع استوديو طباعة تفاعلي فوري وتوصيل سريع لكافة المحافظات."
              : "Signature heavyweight tees at 5 JOD flat for all sizes, with real-time custom print tiers and fast delivery throughout Jordan."}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/custom"
              className="bg-primary text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all shadow-lg flex items-center gap-2"
            >
              <Palette className="h-4 w-4" />
              <span>
                {lang === "ar" ? "ابدأ تصميم تيشيرتك (استوديو التخصيص)" : "Design Custom Tee"}
              </span>
            </Link>
            <Link
              to="/shop"
              className="border border-white/50 text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all backdrop-blur-sm"
            >
              {t("hero.cta.shop")}
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Marquee */}
      <div className="border-y border-border overflow-hidden py-5 bg-surface/60">
        <div className="flex whitespace-nowrap marquee gap-16 font-display italic text-2xl md:text-3xl">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-16 shrink-0">
              {heroMarquee.map((w, i) => (
                <span
                  key={i}
                  className="text-muted-foreground/80 flex items-center gap-16 shrink-0 text-sm md:text-base font-mono uppercase tracking-wider"
                >
                  {w}
                  <span className="text-primary text-sm not-italic">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Brand Value Pillars */}
      <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto border-b border-border">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-3 font-bold">
            {lang === "ar" ? "رؤية ونموذج العمل" : "Our Business Model"}
          </p>
          <h2 className="font-display text-4xl md:text-5xl italic">
            {lang === "ar" ? "جودة AimoWear وشفافية التسعير" : "Crafted by AimoWear"}
          </h2>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            {lang === "ar"
              ? "منتجات حصرية تحت علامتنا التجارية AimoWear فقط — قطن فاخر، تسعير موحد للتيشرت ٥ دنانير، وطباعة احترافية واضحة الحدود."
              : "Exclusive AimoWear branded garments only — premium cotton, 5 JOD flat base tee price, and crystal clear print tiers."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Base T-Shirt 5 JOD */}
          <div className="bg-surface border border-border p-8 flex flex-col justify-between group hover:border-primary transition-all">
            <div>
              <div className="size-12 rounded-full bg-primary/10 border border-primary/30 grid place-items-center mb-6 text-primary">
                <Shirt className="h-6 w-6" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-2 font-mono">
                {lang === "ar" ? "سعر ثابت" : "Pillar 01"}
              </p>
              <h3 className="font-display text-2xl italic mb-3">
                {lang === "ar" ? "تيشيرت أساسي بـ ٥ دنانير" : "5 JOD Base T-Shirt"}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === "ar"
                  ? "سعر ثابت ٥ دنانير لكافة المقاسات (من S حتى 3XL) بدون أي زيادة على المقاس، قطن عالي الكثافة ومتين."
                  : "Flat 5 JOD for all sizes (S through 3XL) with zero size surcharges, crafted from heavyweight ring-spun cotton."}
              </p>
            </div>
            <Link
              to="/custom"
              className="mt-8 text-xs uppercase tracking-[0.2em] font-bold text-primary flex items-center gap-2 group-hover:translate-x-1 transition-transform"
            >
              {lang === "ar" ? "صمّم الآن ←" : "Design in Studio →"}
            </Link>
          </div>

          {/* Pillar 2: Transparent Print Tiers */}
          <div className="bg-surface border border-border p-8 flex flex-col justify-between group hover:border-primary transition-all">
            <div>
              <div className="size-12 rounded-full bg-primary/10 border border-primary/30 grid place-items-center mb-6 text-primary">
                <Ruler className="h-6 w-6" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-2 font-mono">
                {lang === "ar" ? "فئات واضحة" : "Pillar 02"}
              </p>
              <h3 className="font-display text-2xl italic mb-3">
                {lang === "ar" ? "فئات طباعة واضحة ومحددة" : "3 Transparent Print Tiers"}
              </h3>
              <div className="text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                <p>
                  •{" "}
                  {lang === "ar"
                    ? "صغيرة (حتى 15% · 10×10 سم): +1 دينار"
                    : "Small (up to 15% area): +1 JOD"}
                </p>
                <p>
                  •{" "}
                  {lang === "ar"
                    ? "متوسطة (15%-40% · 25×25 سم): +3 دنانير"
                    : "Medium (15%-40% area): +3 JOD"}
                </p>
                <p>
                  •{" "}
                  {lang === "ar"
                    ? "كبيرة (50%+ · 35×45 سم): +5 دنانير"
                    : "Large (50%+ area): +5 JOD"}
                </p>
              </div>
            </div>
            <Link
              to="/custom"
              className="mt-8 text-xs uppercase tracking-[0.2em] font-bold text-primary flex items-center gap-2 group-hover:translate-x-1 transition-transform"
            >
              {lang === "ar" ? "معاينة الفئات ←" : "Preview Tiers →"}
            </Link>
          </div>

          {/* Pillar 3: Fast Jordan Delivery & COD */}
          <div className="bg-surface border border-border p-8 flex flex-col justify-between group hover:border-primary transition-all">
            <div>
              <div className="size-12 rounded-full bg-primary/10 border border-primary/30 grid place-items-center mb-6 text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-2 font-mono">
                {lang === "ar" ? "توصيل ودفع عند الاستلام" : "Pillar 03"}
              </p>
              <h3 className="font-display text-2xl italic mb-3">
                {lang === "ar" ? "توصيل لكافة أنحاء الأردن" : "Jordan Delivery & COD"}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === "ar"
                  ? "الزرقاء دينار واحد فقط، عمّان ديناران، وباقي المحافظات ٣ دنانير، مع إمكانية الدفع عند الاستلام نقداً بأمان."
                  : "Zarqa: 1 JOD, Amman: 2 JOD, All Other Governorates: 3 JOD. Safe Cash on Delivery at your doorstep."}
              </p>
            </div>
            <Link
              to="/shop"
              className="mt-8 text-xs uppercase tracking-[0.2em] font-bold text-primary flex items-center gap-2 group-hover:translate-x-1 transition-transform"
            >
              {lang === "ar" ? "تسوق التشكيلة ←" : "Shop Collection →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="w-full py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 reveal-on-scroll">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-2">
              {lang === "ar" ? "التشكيلة الأساسية" : "AimoWear Collection"}
            </p>
            <h2 className="font-display text-4xl md:text-5xl">{t("featured.title")}</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-widest text-primary border-b border-primary pb-1 font-bold"
          >
            {t("featured.viewAll")}
          </Link>
        </div>
        <ProductGrid
          products={featured}
          columnsClassName="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        />
      </section>

      {/* Category Bands */}
      <section className="w-full flex flex-col">
        {[
          {
            name: { en: "Tees", ar: "تيشيرت" },
            sub: {
              en: "5 JOD Base · Fixed All Sizes",
              ar: "٥ دنانير سعر أساسي ثابت لجميع المقاسات",
            },
            count: 4,
            cat: "tees" as const,
            img: catTees,
          },
          {
            name: { en: "Hoodies", ar: "هوديز" },
            sub: { en: "Coming Soon in Next Phase", ar: "قريباً في المرحلة القادمة" },
            count: 0,
            cat: "hoodies" as const,
            img: catHoodies,
          },
          {
            name: { en: "Polo & Outerwear", ar: "بولو ومعاطف" },
            sub: { en: "Expansion Collection", ar: "توسعة الكاتالوج القادمة" },
            count: 0,
            cat: "polo" as const,
            img: catOuter,
          },
        ].map((c, i) => (
          <Link
            to="/shop"
            search={{ c: c.cat } as never}
            key={c.cat}
            className="group relative h-[25vh] md:h-[35vh] border-b border-border overflow-hidden block reveal-on-scroll"
            data-reveal-delay={`${i * 120}ms`}
          >
            <img
              src={c.img}
              alt={c.name.en}
              width={1600}
              height={600}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-25 grayscale group-hover:grayscale-0 group-hover:opacity-50 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/70 to-transparent" />
            <div className="relative h-full flex items-center px-8 md:px-16">
              <span className="font-display text-5xl sm:text-7xl md:text-[8rem] italic opacity-20 group-hover:opacity-100 group-hover:text-primary transition-all duration-700 select-none">
                {c.name[lang]}
              </span>
              <div className="ml-auto text-right rtl:text-left rtl:ml-0 rtl:mr-auto">
                <p className="text-xs uppercase tracking-[0.3em] font-medium">{c.sub[lang]}</p>
                <p className="text-[10px] text-muted-foreground mt-2 uppercase font-mono">
                  {c.count > 0 ? `Shop ${c.count} Available Styles →` : `Coming Soon →`}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Instagram Community Section */}
      <section className="w-full py-16 px-6 sm:px-8 border-y border-border/70 bg-surface/40">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left rtl:md:text-right">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-lg shrink-0">
              <Instagram className="w-8 h-8" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-primary font-bold mb-1">
                {lang === "ar" ? "مجتمع أيمووير الرسمي" : "Official Community"}
              </div>
              <h3 className="font-display text-2xl md:text-3xl italic">
                {lang === "ar" ? "انضم إلينا على إنستغرام" : "Follow @aimowear on Instagram"}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {lang === "ar"
                  ? "شاهد تصاميم العملاء الحية، كواليس الطباعة في الاستوديو، وإصداراتنا الحصرية أولاً بأول."
                  : "Explore behind-the-scenes studio printing, bespoke client creations, and new drops."}
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-foreground text-background hover:bg-primary hover:text-white px-6 py-3.5 text-xs font-mono uppercase tracking-[0.2em] font-bold rounded-xs transition-all shadow-md group shrink-0"
          >
            <span>{lang === "ar" ? "متابعة الحساب" : "Follow @aimowear"}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </section>

      {/* Brand Story */}
      <section className="w-full py-32 px-8 flex justify-center bg-surface/20">
        <div className="max-w-2xl text-center reveal-on-scroll">
          <h4 className="text-[10px] uppercase tracking-[0.4em] text-primary mb-8 font-bold">
            {t("story.eyebrow")}
          </h4>
          <p className="font-display text-3xl md:text-5xl italic leading-tight text-balance mb-8">
            {t("story.body")}
          </p>
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto" />
        </div>
      </section>
    </>
  );
}

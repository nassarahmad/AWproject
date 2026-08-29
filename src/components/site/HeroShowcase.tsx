import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Palette,
  ShoppingBag,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";

export interface HeroSlide {
  id: string;
  code: string;
  badge: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  description: { en: string; ar: string };
  price: number;
  image: string;
  link: string;
  tag: { en: string; ar: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    code: "AW.JO.01",
    badge: { en: "Jordan Heritage Collection", ar: "إصدار التراث الأردني الملكي" },
    title: { en: "MADE IN JORDAN", ar: "صُنـع فـي الأردن" },
    subtitle: {
      en: "Crown · Camel · Finjan · Seal",
      ar: "التاج · الجمل · الفنجان · الختم",
    },
    description: {
      en: "Signature 240GSM heavyweight cotton tee honoring authentic Jordanian heritage with precision embroidery and vivid high-definition print.",
      ar: "تيشيرت فاخر بقطن مصفف ٢٤٠ جرام يحتفي بالتراث الأردني الأصيل مع رموز التاج والجمل وفنجان القهوة وختم الخارطة.",
    },
    price: 5,
    image: "/images/aimowear/tee_made_in_jordan_black_1788034819656.jpg",
    link: "/shop",
    tag: { en: "Best Seller · 5 JOD", ar: "الأكثر طلباً · ٥ دنانير" },
  },
  {
    id: "slide-2",
    code: "AW.JO.02",
    badge: { en: "Streetwear Identity", ar: "هوية الستريتوير الأردني" },
    title: { en: "JORDAN +962 | 1946", ar: "نمرة الأردن +962 | 1946" },
    subtitle: {
      en: "Vintage License Plate Edition",
      ar: "إصدار لوحة السيارات الكلاسيكية",
    },
    description: {
      en: "Iconic Jordanian car plate graphic on midnight black heavyweight fabric with the national flag and royal emblem.",
      ar: "تصميم نمرة السيارات الأردنية الكلاسيكية مع العلم الأردني وشعار المملكة وتاريخ الاستقلال 1946 على نسيج أسود فخم.",
    },
    price: 5,
    image: "/images/aimowear/tee_jordan_license_plate_1788034835291.jpg",
    link: "/shop",
    tag: { en: "National Icon · 5 JOD", ar: "أيقونة وطنية · ٥ دنانير" },
  },
  {
    id: "slide-3",
    code: "AW.HD.01",
    badge: { en: "Autumn / Winter 2026", ar: "موسم الشتاء الدافئ" },
    title: { en: "BUTTERFLY MINIMAL", ar: "هودي الفراشة بيج رملي" },
    subtitle: {
      en: "420 GSM Brushed Cotton Fleece",
      ar: "قطن فليس دافئ ومبطن ٤٢٠ جرام",
    },
    description: {
      en: "Ultra-cozy oversized silhouette with delicate monarch butterfly artwork and custom dual-lined insulated hood.",
      ar: "قصة أوفرسايز مريحة للغاية باللون البيج الرملي مع رسمة فراشة ملكية مطرزة وياقة مزدوجة فائقة النعومة.",
    },
    price: 12,
    image: "/images/aimowear/hoodie_butterfly_cream_1788034848641.jpg",
    link: "/shop",
    tag: { en: "Fleece Hoodie · 12 JOD", ar: "هودي فاخر · ١٢ دينار" },
  },
  {
    id: "slide-4",
    code: "AW.HD.03",
    badge: { en: "Anime Manga Drop", ar: "تشكيلة الإنمي والمانجا" },
    title: { en: "GOJO SATORU MANGA", ar: "هودي غوجو ساتورو 五条 悟" },
    subtitle: {
      en: "Jujutsu Kaisen Collector's Edition",
      ar: "إصدار مانجا جوجوتسو كايسن الحصري",
    },
    description: {
      en: "Crisp black and white manga illustration panel on optical pure white heavy French terry streetwear fleece.",
      ar: "طباعة مانجا يابانية فائقة النقاء لشخصية غوجو ساتورو مع كانجي أصلي على قطن فرينش تيري أبيض ناصع.",
    },
    price: 12,
    image: "/images/aimowear/hoodie_anime_gojo_white_1788034897542.jpg",
    link: "/shop",
    tag: { en: "Anime Studio · 12 JOD", ar: "استوديو الإنمي · ١٢ دينار" },
  },
  {
    id: "slide-5",
    code: "AW.JO.03",
    badge: { en: "Royal Shemagh Series", ar: "سلسلة الشماغ الأردني الملكي" },
    title: { en: "HASHEMITE KINGDOM", ar: "المملكة الأردنية الهاشمية" },
    subtitle: {
      en: "Gold Crown & Back Keffiyeh Stripe",
      ar: "التاج الذهبي وشريط الشماغ الأحمر",
    },
    description: {
      en: "Minimalist gold crest on chest with a full-length traditional red and white Jordanian shemagh pattern flowing down the spine.",
      ar: "تاج ملكي ذهبي على الصدر مع طباعة ظهر عمودية للشماغ الأردني المهدب بأناقة استثنائية.",
    },
    price: 5,
    image: "/images/aimowear/tee_jordan_shemagh_back_1788034955206.jpg",
    link: "/shop",
    tag: { en: "Royal Series · 5 JOD", ar: "سلسلة ملكية · ٥ دنانير" },
  },
  {
    id: "slide-6",
    code: "AW.PL.01",
    badge: { en: "Heritage & Calligraphy", ar: "التراث والخط العربي" },
    title: { en: "PALESTINE MAP CALLIGRAPHY", ar: "خارطة فلسطين بالخط العربي" },
    subtitle: {
      en: "Arabic Typography Chest Pocket Silhouette",
      ar: "أبيات شعرية ترسم خارطة الوطن",
    },
    description: {
      en: "Graceful Arabic poetic calligraphy forming the eternal map of Palestine on premium midnight black combed cotton.",
      ar: "خارطة فلسطين التاريخية منسوجة بكلمات وخط عربي أصيل على موضع الصدر بأعلى معايير الأناقة والجودة.",
    },
    price: 5,
    image: "/images/aimowear/tee_palestine_map_black_1788034861799.jpg",
    link: "/shop",
    tag: { en: "Special Edition · 5 JOD", ar: "إصدار خاص · ٥ دنانير" },
  },
];

const SLIDE_DURATION_MS = 6000; // Exact 6-second dynamic animation loop

export function HeroShowcase() {
  const { lang } = useI18n();
  const { formatPrice } = useCurrency();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<number | null>(null);

  // 6-Second high precision timer with progress loop
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
      return;
    }

    startTimeRef.current = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const currentProgress = (elapsed / SLIDE_DURATION_MS) * 100;

      if (currentProgress >= 100) {
        setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        startTimeRef.current = Date.now();
        setProgress(0);
      } else {
        setProgress(currentProgress);
      }
      timerRef.current = requestAnimationFrame(updateProgress);
    };

    timerRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [currentIndex, isPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  const handleNext = () => {
    goToSlide((currentIndex + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    goToSlide((currentIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="aimowear-hero-showcase"
      aria-label="AimoWear Featured Showcase"
      className="relative w-full min-h-[88vh] md:min-h-[92vh] overflow-hidden flex items-end justify-start bg-neutral-950 text-white select-none border-b border-neutral-800"
      style={{
        backgroundColor: "#0a0a0c",
        color: "#ffffff",
      }}
    >
      {/* Background Animated Slider Images */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Cinematic Background Image with Ken-Burns Motion */}
            <motion.img
              src={currentSlide.image}
              alt={currentSlide.title[lang]}
              referrerPolicy="no-referrer"
              animate={{
                scale: [1, 1.05],
                x: [0, -6],
              }}
              transition={{
                duration: 6,
                ease: "linear",
                repeat: Infinity,
                repeatType: "reverse",
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
              }}
              className="w-full h-full object-contain md:object-cover object-center brightness-[0.88] contrast-[1.08]"
              style={{
                filter: "brightness(0.85) contrast(1.08)",
              }}
            />

            {/* Guaranteed Non-inverting Dark Overlays for Light/Dark Theme Immunity */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,5,7,0.95) 0%, rgba(5,5,7,0.55) 45%, rgba(5,5,7,0.25) 100%)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  lang === "ar"
                    ? "linear-gradient(to left, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.6) 40%, rgba(5,5,7,0.15) 100%)"
                    : "linear-gradient(to right, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.6) 40%, rgba(5,5,7,0.15) 100%)",
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating 6-Second Timer & Slide Controller Header */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        {/* Brand Atelier Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] rounded-full shadow-xl">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold truncate">AimoWear 2026 Collection</span>
        </div>

        {/* 6-Second Timer Controller */}
        <div className="flex items-center gap-2.5 sm:gap-3 bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full text-white text-xs font-mono">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 text-white/80 hover:text-white transition-colors"
            title={isPlaying ? "إيقاف مؤقت (Pause)" : "تشغيل (Play)"}
            aria-label="Toggle autoplay"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="text-white/60 text-[10px] tracking-widest uppercase">
            {currentIndex + 1} / {HERO_SLIDES.length}
          </span>
          <div className="w-10 sm:w-12 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-75 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-primary font-bold text-[10px] hidden sm:inline-block">6s loop</span>
        </div>
      </div>

      {/* Main Slide Content Banner */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-10 pb-24 pt-24 sm:pt-32 sm:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-3.5 sm:space-y-4"
          >
            {/* Top Category Badge */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 bg-primary/30 border border-primary/50 text-white text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] font-bold rounded-xs backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>{currentSlide.badge[lang]}</span>
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 bg-white/10 border border-white/20 text-white/90 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest rounded-xs">
                {currentSlide.code}
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] sm:text-[11px] font-mono font-bold tracking-wider rounded-xs">
                {currentSlide.tag[lang]}
              </span>
            </div>

            {/* Slide Title */}
            <h1
              className="font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl italic font-normal tracking-tight leading-[1.05] sm:leading-[1.02] text-white drop-shadow-md"
              style={{ color: "#ffffff" }}
            >
              {currentSlide.title[lang]}
            </h1>

            {/* Subtitle / Fabric info */}
            <p className="text-xs sm:text-base md:text-lg font-mono text-primary tracking-wider uppercase font-semibold">
              {currentSlide.subtitle[lang]}
            </p>

            {/* Description */}
            <p
              className="text-xs sm:text-sm md:text-base text-neutral-200 font-light leading-relaxed max-w-2xl drop-shadow-sm line-clamp-3 sm:line-clamp-none"
              style={{ color: "#e2e8f0" }}
            >
              {currentSlide.description[lang]}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/custom"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-5 sm:px-7 py-3 sm:py-3.5 text-xs font-mono uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all shadow-2xl rounded-xs hover:scale-[1.02] active:scale-[0.98]"
              >
                <Palette className="w-4 h-4" />
                <span>{lang === "ar" ? "صمم قطعة مخصصة" : "Design Custom"}</span>
              </Link>

              <Link
                to="/lookbook"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white hover:bg-white hover:text-black px-4 sm:px-6 py-3 sm:py-3.5 text-xs font-mono uppercase tracking-[0.2em] font-bold transition-all backdrop-blur-sm rounded-xs"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{lang === "ar" ? "استعرض الكتالوج" : "Explore Lookbook"}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>

              <div className="inline-flex items-center gap-2 text-xs font-mono text-white/80 bg-black/50 px-3 py-2 border border-white/15 rounded-xs">
                <span className="text-white/60">{lang === "ar" ? "السعر:" : "Price:"}</span>
                <span className="text-primary font-bold text-sm">
                  {formatPrice(currentSlide.price)}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Bottom Slide Thumbs & Navigation Controls */}
      <div className="absolute bottom-3 sm:bottom-5 left-4 sm:left-6 right-4 sm:right-6 z-20 flex flex-row items-center justify-between gap-2 pointer-events-auto">
        {/* Thumb Dots / Mini Indicators */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-[70vw] sm:max-w-none py-1 scrollbar-none">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className={`group relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xs border text-[9px] sm:text-[10px] font-mono tracking-wider transition-all duration-300 ${
                currentIndex === idx
                  ? "bg-primary text-white border-primary shadow-lg scale-105"
                  : "bg-black/60 text-white/70 border-white/20 hover:border-white/50 hover:text-white"
              }`}
            >
              <span>0{idx + 1}</span>
              <span className="hidden md:inline-block truncate max-w-[120px]">
                {slide.title[lang]}
              </span>
              {currentIndex === idx && isPlaying && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          ))}
        </div>

        {/* Previous / Next Arrow Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={handlePrev}
            className="size-8 sm:size-9 bg-black/60 hover:bg-white hover:text-black text-white border border-white/20 flex items-center justify-center transition-all rounded-xs shadow-md active:scale-95"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>
          <button
            onClick={handleNext}
            className="size-8 sm:size-9 bg-black/60 hover:bg-white hover:text-black text-white border border-white/20 flex items-center justify-center transition-all rounded-xs shadow-md active:scale-95"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </section>
  );
}

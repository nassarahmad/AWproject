import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  ShoppingBag,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Ruler,
  Truck,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

interface Msg {
  from: "user" | "agent";
  agentType?: "shopping" | "support";
  text: string;
  t: number;
  productCard?: Product;
}

const STORAGE = "aimo.chat.v2";
const SUPPORT_EMAIL = "ahmad.m.nassarr@gmail.com";

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"shopping" | "support">("shopping");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [height, setHeight] = useState("178");
  const [weight, setWeight] = useState("75");
  const [fit, setFit] = useState<"oversized" | "regular" | "slim">("oversized");
  const [showSizeCalculator, setShowSizeCalculator] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();
  const { formatCurrency } = useCurrency();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        setMsgs(JSON.parse(raw));
      } else {
        setMsgs([
          {
            from: "agent",
            agentType: "shopping",
            text: "أهلاً بك في AimoWear AI Studio! أنا مساعد التسوق الذكي (Shopping Agent). كيف يمكنني مساعدتك اليوم في اختيار المقاسات أو المنتجات المناسبة لك؟",
            t: Date.now(),
          },
        ]);
      }
    } catch (e) {
      console.debug(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(msgs));
    } catch (e) {
      console.debug(e);
    }
  }, [msgs]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [msgs, open, activeTab, showSizeCalculator]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: Msg = { from: "user", text, t: Date.now() };
    setMsgs((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    setTimeout(() => {
      let responseText = "";
      let recommendedProduct: Product | undefined;
      const lower = text.toLowerCase();

      if (activeTab === "shopping") {
        if (
          lower.includes("مقاس") ||
          lower.includes("size") ||
          lower.includes("طول") ||
          lower.includes("وزن")
        ) {
          setShowSizeCalculator(true);
          responseText =
            "يمكنك استخدام حاسبة المقاسات الذكية أدناه لإيجاد المقاس المثالي لقصة الأوفر سايز الخاصة بنا!";
        } else if (lower.includes("تيشيرت") || lower.includes("tee") || lower.includes("تريكو")) {
          recommendedProduct = PRODUCTS.find((p) => p.category === "tees") || PRODUCTS[0];
          responseText = `أنصحك بـ **${recommendedProduct.nameAr}** (${recommendedProduct.nameEn}). مصنوع من قطن الفرانش تيري الثقيل بوزن 300 جرام.`;
        } else if (lower.includes("هودي") || lower.includes("hoodie")) {
          recommendedProduct = PRODUCTS.find((p) => p.category === "hoodies") || PRODUCTS[1];
          responseText = `هودي **${recommendedProduct.nameAr}** من أشهر قطع الاستوديو، بتصميم قبعة مزدوجة ووزن 480 جرام.`;
        } else {
          responseText = `بناءً على طلبك، إليك اقتراحاً حصرياً من مجموعة AimoWear Studio. يمكنك الاستفسار عن المقاسات أو خامات الفرانش تيري.`;
          recommendedProduct = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
        }
      } else {
        // Support Agent
        if (
          lower.includes("طلب") ||
          lower.includes("order") ||
          lower.includes("تتبع") ||
          lower.includes("ord-")
        ) {
          responseText = `📦 **تتبع الطلب**:
• الحالة: جاري تجهيز الطباعة بـ 300 DPI في استوديو عمان.
• الشحن المتوقع: خلال 24-48 ساعة.
• مزامنة الخدمة: موصولة عبر n8n Webhook والخدمات الذكية.`;
        } else if (lower.includes("شحن") || lower.includes("توصيل") || lower.includes("shipping")) {
          responseText = `🚚 **سياسة الشحن**:
• الشحن داخل الأردن: خلال 24-48 ساعة.
• الشحن لدول الخليج والعالم: خلال 3-5 أيام عمل مع خدمة التتبع المباشر.`;
        } else if (
          lower.includes("انستغرام") ||
          lower.includes("انستا") ||
          lower.includes("instagram") ||
          lower.includes("تواصل") ||
          lower.includes("حساب")
        ) {
          responseText = `📸 **حسابنا الرسمي على إنستغرام**:
• تابعنا على **@aimowear** لرؤية أحدث التشكيلات والكواليس والتصاميم المخصصة:
https://www.instagram.com/aimowear`;
        } else if (
          lower.includes("إرجاع") ||
          lower.includes("استبدال") ||
          lower.includes("return")
        ) {
          responseText = `🛡️ **سياسة الإرجاع والضمان**:
نوفر ضمان جودة القماش والطباعة بنسبة 100%. يمكنك طلب الإرجاع أو الاستبدال خلال 14 يوماً عبر حسابك الشخصي.`;
        } else {
          responseText = `شكراً لتواصلك مع مساعد الدعم (Support Agent). نحن جاهزون للإجابة عن أي استفسار تخص الطلبات، الشحن، أو خيارات الدفع الإلكتروني والنقدي.`;
        }
      }

      setMsgs((prev) => [
        ...prev,
        {
          from: "agent",
          agentType: activeTab,
          text: responseText,
          t: Date.now(),
          productCard: recommendedProduct,
        },
      ]);
    }, 600);
  };

  const calculateSize = () => {
    const h = parseInt(height) || 175;
    const w = parseInt(weight) || 70;
    let recSize = "M";

    if (h > 185 || w > 88) recSize = "2XL";
    else if (h > 180 || w > 80) recSize = "XL";
    else if (h > 172 || w > 68) recSize = "L";
    else if (h > 165 || w > 58) recSize = "M";
    else recSize = "S";

    if (fit === "oversized" && recSize !== "2XL") {
      // Keep generous fit
    }

    const fitDesc = fit === "oversized" ? "مظهر Over-sized عصري وواسع" : "قصة منتظمة كلاسيكية";
    const msgText = `📏 **توصية المقاس الذكية (Shopping Agent)**:
بناءً على طولك (${h} سم) ووزنك (${w} كجم):
• المقاس الموصى به: **${recSize}**
• أسلوب القصة: ${fitDesc}.`;

    setMsgs((prev) => [
      ...prev,
      {
        from: "agent",
        agentType: "shopping",
        text: msgText,
        t: Date.now(),
      },
    ]);

    setShowSizeCalculator(false);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="AimoWear AI Agents"
        className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-primary text-white grid place-items-center shadow-2xl hover:brightness-110 transition-all border border-white/20"
      >
        {open ? <X className="h-6 w-6" /> : <BotIcon className="h-6 w-6" />}
      </button>

      {open && (
        <div
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[94vw] max-w-md bg-background border border-border shadow-2xl flex flex-col overflow-hidden rounded-xs font-mono"
          style={{ height: "min(78vh, 580px)" }}
        >
          {/* Header & Agent Switcher */}
          <div className="bg-surface border-b border-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/20 text-primary rounded-full">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">
                    AimoWear AI Agent Studio
                  </h3>
                  <p className="text-[10px] text-muted-foreground">
                    مساعدك الذكي المدمج بأتمتة n8n وSupabase
                  </p>
                </div>
              </div>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                Online
              </span>
            </div>

            {/* Agent Mode Tabs */}
            <div className="grid grid-cols-2 gap-1 bg-background p-1 border border-border/80 text-[10px] font-bold">
              <button
                onClick={() => {
                  setActiveTab("shopping");
                  if (msgs.length === 1 && msgs[0].agentType !== "shopping") {
                    setMsgs([
                      {
                        from: "agent",
                        agentType: "shopping",
                        text: "مرحباً! أنا مساعد التسوق (Shopping Agent). يمكنك الاستفسار عن المقاسات، الخامات، أو التوصيات.",
                        t: Date.now(),
                      },
                    ]);
                  }
                }}
                className={`py-1.5 flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === "shopping"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>مساعد التسوق</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("support");
                  if (msgs.length === 1 && msgs[0].agentType !== "support") {
                    setMsgs([
                      {
                        from: "agent",
                        agentType: "support",
                        text: "مرحباً! أنا مساعد الدعم (Support Agent). يمكنني مساعدتك في تتبع الشحنات، الاستفسار عن الضمان، وتفاصيل الطلب.",
                        t: Date.now(),
                      },
                    ]);
                  }
                }}
                className={`py-1.5 flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === "support"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>مساعد الدعم</span>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] p-3 rounded-xs leading-relaxed whitespace-pre-line ${
                    m.from === "user"
                      ? "bg-primary text-white"
                      : "bg-surface border border-border/80 text-foreground"
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Optional Product Card Widget inside chat */}
                  {m.productCard && (
                    <div className="mt-3 pt-3 border-t border-border/60 bg-background/80 p-2.5 rounded-xs space-y-2">
                      <div className="flex gap-2">
                        <img
                          src={m.productCard.image || "/images/garment_rack_tees.jpg"}
                          alt={m.productCard.nameEn}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                          }}
                          className="w-12 h-12 object-cover rounded-xs border border-border"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-[11px] truncate">{m.productCard.nameAr}</p>
                          <p className="text-[10px] text-primary font-bold">
                            {formatCurrency(m.productCard.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (m.productCard) {
                            addToCart(m.productCard, "L", 1);
                            alert(`تمت إضافة ${m.productCard.nameAr} إلى السلة!`);
                          }
                        }}
                        className="w-full bg-primary text-white py-1.5 text-[10px] uppercase tracking-wider font-bold hover:brightness-110 flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>إضافة للسلة فوراً</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Interactive Size Calculator Modal/Drawer */}
            {showSizeCalculator && (
              <div className="bg-surface border border-primary/40 p-4 rounded-xs space-y-3 animate-fade-in">
                <div className="flex justify-between items-center border-b border-border/60 pb-2">
                  <span className="font-bold text-primary text-xs flex items-center gap-1.5">
                    <Ruler className="w-4 h-4" />
                    حاسبة المقاسات الذكية
                  </span>
                  <button onClick={() => setShowSizeCalculator(false)}>
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <label className="block text-muted-foreground mb-1">الطول (سم):</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-background border border-border px-2 py-1 text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1">الوزن (كجم):</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-background border border-border px-2 py-1 text-xs outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-muted-foreground text-[11px] mb-1">
                    أسلوب القصة المفضلة:
                  </label>
                  <select
                    value={fit}
                    onChange={(e) => setFit(e.target.value as "oversized" | "regular" | "slim")}
                    className="w-full bg-background border border-border px-2 py-1 text-xs outline-none focus:border-primary"
                  >
                    <option value="oversized">Over-sized (واسع ومريح)</option>
                    <option value="regular">Regular Fit (قصة كلاسيكية)</option>
                    <option value="slim">Slim Fit (مضموم)</option>
                  </select>
                </div>

                <button
                  onClick={calculateSize}
                  className="w-full bg-primary text-white py-2 text-xs font-bold uppercase tracking-wider hover:brightness-110"
                >
                  حساب المقاس المناسب
                </button>
              </div>
            )}
          </div>

          {/* Quick Preset Buttons */}
          <div className="p-2 bg-surface border-t border-border flex gap-1.5 overflow-x-auto text-[10px] whitespace-nowrap">
            {activeTab === "shopping" ? (
              <>
                <button
                  onClick={() => {
                    setShowSizeCalculator(true);
                  }}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  📏 حاسبة المقاسات
                </button>
                <button
                  onClick={() => handleSend("اقترح علي تيشيرت فرانش تيري")}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  👕 أفضل تيشيرت
                </button>
                <button
                  onClick={() => handleSend("ما هي هوديات الشتاء؟")}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  🧥 هوديات كوتور
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleSend("تتبع الطلب ORD-1724")}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  📦 تتبع الشحنة
                </button>
                <button
                  onClick={() => handleSend("ما هي مدة التوصيل؟")}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  🚚 مدة الشحن
                </button>
                <button
                  onClick={() => handleSend("كيف أستبدل المنتج؟")}
                  className="bg-background border border-border px-2.5 py-1 text-muted-foreground hover:text-primary hover:border-primary"
                >
                  🛡️ سياسة الإرجاع
                </button>
              </>
            )}
          </div>

          {/* Form Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex border-t border-border bg-background"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                activeTab === "shopping"
                  ? "إسأل عن المقاسات، التصاميم، الخامات..."
                  : "إسأل عن تتبع الطلبات والشحن..."
              }
              className="flex-1 bg-transparent px-3 py-3 text-xs outline-none"
            />
            <button type="submit" className="px-4 text-primary hover:text-white" aria-label="Send">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function BotIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

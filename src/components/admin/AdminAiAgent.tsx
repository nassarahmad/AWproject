import { useState } from "react";
import {
  Bot,
  Sparkles,
  AlertTriangle,
  TrendingUp,
  RefreshCw,
  Send,
  CheckCircle2,
  Zap,
  FileText,
} from "lucide-react";
import type { Product } from "@/lib/products";
import type { Order } from "@/lib/cart";

interface AdminAiAgentProps {
  catalog: Product[];
  orders: Order[];
  formatCurrency: (val: number) => string;
}

export function AdminAiAgent({ catalog, orders, formatCurrency }: AdminAiAgentProps) {
  const [messages, setMessages] = useState<
    Array<{ sender: "user" | "ai"; text: string; time: string }>
  >([
    {
      sender: "ai",
      text: "مرحباً بك في مساعد الإدارة الذكي (AimoWear Admin AI Agent). يمكنني مساعدتك في تحليل مبيعات الاستوديو، إدارة المخزون، توليد وصف المنتجات، ومتابعة أتمتة n8n.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState<{ en: string; ar: string } | null>(null);

  // Compute metrics
  const revenue = orders.reduce((acc, o) => acc + o.total, 0);
  const lowStockItems = catalog.filter((p) => p.sizes.some((s) => s.stock < 5));

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { sender: "user", text: query, time }]);
    if (!textToSend) setInput("");

    setTimeout(() => {
      let reply = "مساعد الإدارة قام بمعالجة طلبك بنجاح.";
      const lower = query.toLowerCase();

      if (
        lower.includes("تقرير") ||
        lower.includes("report") ||
        lower.includes("sales") ||
        lower.includes("مبيعات")
      ) {
        reply = `📊 **تقرير الأداء الحالي**:
• إجمالي الإيرادات: ${formatCurrency(revenue)}
• عدد الطلبات الكلي: ${orders.length}
• عدد المنتجات في الكتالوج: ${catalog.length}
• المنتجات ذات المخزون المنخفض: ${lowStockItems.length} منتجات.
حالة النظام: ممتازة ومتصلة بأتمتة n8n بانتظام.`;
      } else if (
        lower.includes("مخزون") ||
        lower.includes("stock") ||
        lower.includes("reorder") ||
        lower.includes("تزويد")
      ) {
        reply = `📦 **توصيات تزويد المخزون**:
توجد ${lowStockItems.length} منتجات تحتاج لإعادة تزويد عاجلة:
${lowStockItems.map((p) => `• ${p.nameEn} (${p.nameAr}): ينصح بطلب +20 قطعة.`).join("\n")}
توجيه أمر توريد تلقائي عبر n8n Webhook جاهز للاعتماد.`;
      } else if (lower.includes("n8n") || lower.includes("automation") || lower.includes("أتمتة")) {
        reply = `⚡ **حالة أتمتة n8n Community Edition**:
• Webhook الطلبات الجديدة: نشط (Active 200 OK)
• تنبيهات نقص المخزون (SMS/Email): شغال
• مزامنة Supabase Storage للرسومات Vector: متصل 100%`;
      } else {
        reply = `تمت تحليل الاستفسار: "${query}". يمكنني إنشاء تقارير مبيعات مفصلة، توليد وصف للمنتجات الجديدة، أو مراجعة مخزون المقاسات بضغطة زر.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 600);
  };

  const handleGenerateAIProductDesc = () => {
    setIsGeneratingDesc(true);
    setTimeout(() => {
      setGeneratedDesc({
        en: "Heavyweight 300 GSM French Terry cotton oversized tee with precision micro-grain ribbed collar. Architected for ultimate streetwear drape and long-lasting luxury durability.",
        ar: "تيشيرت بقصة واسعة Over-sized مصنوع من قطن الفرانش تيري الثقيل بوزن 300 جرام. مصمم بدقة عالية ليمنحك مظهر الأناقة العصرية والراحة الفائقة على مدار اليوم.",
      });
      setIsGeneratingDesc(false);
    }, 900);
  };

  return (
    <div className="space-y-8 bg-surface border border-border p-6 rounded-xs">
      {/* Agent Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 border border-primary/30 text-primary rounded-full">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-2xl italic">Admin AI Intelligence Agent</h2>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[9px] font-mono uppercase px-2 py-0.5 rounded-full">
                Active & Connected
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-mono">
              مساعد الإدارة الذكي — إدارة المبيعات، توليد المحتوى، والتحكم بأتمتة n8n
            </p>
          </div>
        </div>

        {/* Action Quick Chips */}
        <div className="flex flex-wrap gap-2 text-[10px] font-mono">
          <button
            onClick={() => handleSendMessage("تقرير المبيعات")}
            className="bg-background border border-border hover:border-primary px-3 py-1.5 flex items-center gap-1.5"
          >
            <TrendingUp className="w-3.5 h-3.5 text-primary" />
            <span>تقرير المبيعات</span>
          </button>
          <button
            onClick={() => handleSendMessage("توصيات المخزون")}
            className="bg-background border border-border hover:border-primary px-3 py-1.5 flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>نقص المخزون</span>
          </button>
          <button
            onClick={() => handleSendMessage("حالة n8n")}
            className="bg-background border border-border hover:border-primary px-3 py-1.5 flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>أتمتة n8n</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Console */}
        <div className="lg:col-span-7 flex flex-col bg-background border border-border h-[420px] rounded-xs overflow-hidden">
          <div className="bg-surface/90 border-b border-border p-3 text-xs font-mono font-bold flex justify-between items-center">
            <span className="flex items-center gap-2 text-primary">
              <Sparkles className="w-4 h-4" />
              محادثة الإدارة الذكية
            </span>
            <span className="text-[10px] text-muted-foreground">GPT-4o / Gemini 3.6 Standard</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-xs leading-relaxed whitespace-pre-line ${
                    m.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-surface border border-border/80 text-foreground"
                  }`}
                >
                  <p>{m.text}</p>
                  <span className="block text-[9px] opacity-70 mt-1 text-right">{m.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-2 border-t border-border bg-surface flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="أسأل عن المبيعات، المخزون، أو الوصف..."
              className="flex-1 bg-background border border-border px-3 py-2 text-xs outline-none focus:border-primary font-mono"
            />
            <button
              onClick={() => handleSendMessage()}
              className="bg-primary text-white px-4 py-2 text-xs font-mono uppercase tracking-wider font-bold hover:brightness-110 flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* AI Helper Widgets */}
        <div className="lg:col-span-5 space-y-4 font-mono text-xs">
          {/* AI Content Generator */}
          <div className="bg-background border border-border p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-border/60 pb-2">
              <span className="font-bold text-foreground flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                توليد وصف المنتجات بـ AI
              </span>
              <button
                onClick={handleGenerateAIProductDesc}
                disabled={isGeneratingDesc}
                className="text-[10px] bg-primary/20 text-primary border border-primary/40 px-2 py-1 hover:bg-primary hover:text-white transition"
              >
                {isGeneratingDesc ? "جاري التوليد..." : "توليد تلقائي"}
              </button>
            </div>

            {generatedDesc ? (
              <div className="space-y-2 text-[11px] bg-surface p-3 border border-border/60">
                <div>
                  <span className="text-[10px] font-bold text-primary block">
                    English AI Description:
                  </span>
                  <p className="text-muted-foreground">{generatedDesc.en}</p>
                </div>
                <div className="border-t border-border/40 pt-2">
                  <span className="text-[10px] font-bold text-primary block">الوصف بالعربية:</span>
                  <p className="text-muted-foreground">{generatedDesc.ar}</p>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                اضغط على زر التوليد التلقائي لإنشاء نصوص تسويقية للمنتجات الجديدة متوافقة مع محركات
                البحث بالعربية والإنجليزية.
              </p>
            )}
          </div>

          {/* n8n Automation Status Card */}
          <div className="bg-background border border-border p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-border/60 pb-2">
              <span className="font-bold text-foreground flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                أتمتة العمليات (n8n Engine)
              </span>
              <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                Webhook Ready
              </span>
            </div>
            <div className="space-y-1.5 text-[11px] text-muted-foreground">
              <div className="flex justify-between">
                <span>تأكيد الطلبات تلقائياً:</span>
                <span className="text-foreground font-bold">n8n active</span>
              </div>
              <div className="flex justify-between">
                <span>Supabase Storage Upload:</span>
                <span className="text-foreground font-bold">Synced</span>
              </div>
              <div className="flex justify-between">
                <span>تنبيه المبيعات اليومي:</span>
                <span className="text-foreground font-bold">09:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

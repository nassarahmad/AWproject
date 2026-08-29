import { useEffect, useState } from "react";
import { X, Bell, CheckCircle2, Mail, Sparkles, Shirt } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import type { Product } from "@/lib/products";

export interface RestockRequest {
  id: string;
  productId: string;
  productName: string;
  size: string;
  email: string;
  createdAt: number;
}

const RESTOCK_STORAGE_KEY = "aimo.restock_requests";

export function saveRestockRequest(req: Omit<RestockRequest, "id" | "createdAt">): RestockRequest {
  const newReq: RestockRequest = {
    ...req,
    id: "RR-" + Math.random().toString(36).slice(2, 9).toUpperCase(),
    createdAt: Date.now(),
  };

  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      const existingRaw = localStorage.getItem(RESTOCK_STORAGE_KEY);
      const existing: RestockRequest[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift(newReq);
      localStorage.setItem(RESTOCK_STORAGE_KEY, JSON.stringify(existing));
    }
  } catch (e) {
    console.debug("Failed to save restock request", e);
  }

  return newReq;
}

export function getRestockRequests(): RestockRequest[] {
  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      const existingRaw = localStorage.getItem(RESTOCK_STORAGE_KEY);
      return existingRaw ? JSON.parse(existingRaw) : [];
    }
  } catch {
    return [];
  }
  return [];
}

export interface RestockModalProps {
  product: Product | null;
  selectedSize?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function RestockModal({ product, selectedSize, isOpen, onClose }: RestockModalProps) {
  const { lang } = useI18n();
  const { formatCurrency } = useCurrency();

  const [email, setEmail] = useState("");
  const [size, setSize] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setSize(selectedSize || product.sizes[0] || "M");
      setEmail("");
      setSubmitted(false);
      setError(null);
    }
  }, [product, selectedSize]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!product) return null;

  const name = product.name[lang] || product.name.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    saveRestockRequest({
      productId: product.id,
      productName: name,
      size: size || "All Sizes",
      email: email.trim(),
    });

    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-[150]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-[160] w-full max-w-md bg-surface/95 border border-border/60 shadow-2xl rounded-xs overflow-hidden text-foreground"
          >
            {/* Top Accent bar */}
            <div className="h-1 bg-gradient-to-r from-primary via-amber-500 to-primary" />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2 text-muted-foreground hover:text-foreground bg-background/60 border border-border/40 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-7 space-y-5">
              {/* Header Icon */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                  <Bell className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display tracking-tight text-foreground">
                    Restock Notification
                  </h3>
                  <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    Get alerted first when back in stock
                  </p>
                </div>
              </div>

              {/* Product Info Card */}
              <div className="flex gap-3.5 p-3 bg-background/70 border border-border/40 rounded-xs items-center">
                <div className="w-16 aspect-[3/4] bg-surface overflow-hidden shrink-0 border border-border/30 rounded-xs">
                  <img
                    src={product.image || "/images/garment_rack_tees.jpg"}
                    alt={name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <span className="text-[9px] uppercase tracking-widest font-mono text-primary font-bold">
                    {product.code}
                  </span>
                  <h4 className="text-xs font-semibold text-foreground truncate">{name}</h4>
                  <div className="text-xs font-mono font-bold text-primary">
                    {formatCurrency(product.price)}
                  </div>
                </div>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Size Selection */}
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider flex items-center justify-between font-semibold">
                        <span>Select preferred size:</span>
                        <span className="text-primary font-bold text-[10px]">{size}</span>
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSize(s)}
                            className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all ${
                              size === s
                                ? "bg-primary text-white border-primary font-bold shadow-xs"
                                : "bg-surface/80 border-border/40 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider font-semibold flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-primary" />
                      <span>Email Address:</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.name@domain.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      className="w-full px-3.5 py-2.5 bg-background border border-border/60 focus:border-primary focus:ring-1 focus:ring-primary text-xs font-mono text-foreground placeholder:text-muted-foreground/50 rounded-xs outline-none transition-colors"
                    />
                    {error && <p className="text-[11px] text-red-400 font-mono mt-1">{error}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-primary text-white hover:bg-primary/90 border border-primary text-xs uppercase font-mono tracking-widest font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(232,93,58,0.3)] transition-all cursor-pointer"
                  >
                    <Bell className="w-4 h-4" />
                    <span>Notify Me When Available</span>
                  </button>

                  <p className="text-[10px] text-center text-muted-foreground font-mono">
                    We value your privacy. Zero spam, only restock updates.
                  </p>
                </form>
              ) : (
                /* Success View */
                <div className="py-6 text-center space-y-3 bg-surface/50 border border-emerald-500/30 p-4 rounded-xs">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-foreground">You're on the Restock List!</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    We will send an immediate notification to{" "}
                    <span className="text-primary font-mono font-semibold">{email}</span> the moment{" "}
                    <span className="font-semibold text-foreground">{name}</span> ({size}) is back
                    in stock.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-2 bg-background border border-border/60 hover:border-border text-xs font-mono uppercase tracking-widest font-bold text-foreground transition-colors"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

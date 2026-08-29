import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, Heart, ShoppingBag, Check, Star, ShieldCheck, Sparkles, Eye, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart, getEffectiveStock } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { useReviews } from "@/lib/reviews";
import { RestockModal } from "@/components/site/RestockModal";
import type { Product } from "@/lib/products";

export interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { lang, t } = useI18n();
  const { formatCurrency } = useCurrency();
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { forProduct } = useReviews();

  const userReviews = product ? forProduct(product.id) : [];
  const totalReviewCount = (product?.reviewCount || 0) + userReviews.length;
  const baseRatingSum = (product?.rating || 5) * (product?.reviewCount || 0);
  const userRatingSum = userReviews.reduce((acc, r) => acc + r.rating, 0);
  const avgRatingNum =
    totalReviewCount > 0
      ? (baseRatingSum + userRatingSum) / totalReviewCount
      : product?.rating || 5.0;
  const avgRatingFormatted = avgRatingNum.toFixed(1);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);
  const [showRestockModal, setShowRestockModal] = useState<boolean>(false);

  // Hover-to-zoom fabric detail state
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setZoomPos({ x, y });
  };

  // Sync default state when product changes
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || "M");
      setActiveImageIndex(0);
      setQuantity(1);
      setAddedSuccess(false);
    }
  }, [product]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scroll when modal is open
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
  const description = product.description[lang] || product.description.en;
  const fabric = product.fabric ? product.fabric[lang] || product.fabric.en : null;
  const wishlisted = isWishlisted(product.id);

  // Gallery images array
  const images = [product.image];
  if (product.secondaryImage) {
    images.push(product.secondaryImage);
  }

  const currentStock = getEffectiveStock(product.id, selectedSize);

  const handleAddToCart = () => {
    if (!selectedSize || currentStock <= 0) return;

    add({
      productId: product.id,
      name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      quantity,
    });

    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-[120]"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-[130] w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface/95 border border-border/50 shadow-2xl rounded-xs text-foreground"
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2 text-muted-foreground hover:text-foreground bg-background/80 border border-border/40 rounded-full transition-colors hover:border-primary/50"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-8">
              {/* Left Column: Image Gallery & Previews */}
              <div className="space-y-4">
                <div
                  className="relative aspect-[3/4] bg-background border border-border/30 overflow-hidden rounded-xs group cursor-zoom-in"
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                  onTouchStart={() => setIsZoomed(true)}
                  onTouchEnd={() => setIsZoomed(false)}
                  onTouchMove={(e) => {
                    if (e.touches[0]) {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = Math.max(
                        0,
                        Math.min(100, ((e.touches[0].clientX - rect.left) / rect.width) * 100),
                      );
                      const y = Math.max(
                        0,
                        Math.min(100, ((e.touches[0].clientY - rect.top) / rect.height) * 100),
                      );
                      setZoomPos({ x, y });
                    }
                  }}
                >
                  <img
                    src={
                      images[activeImageIndex] || product.image || "/images/garment_rack_tees.jpg"
                    }
                    alt={name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                    }}
                    style={{
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      transform: isZoomed ? "scale(2.6)" : "scale(1)",
                    }}
                    className="w-full h-full object-cover transition-transform duration-200 cubic-bezier(0.2, 0, 0.2, 1)"
                  />

                  {/* Zoom Lens Crosshair / Focus Frame */}
                  {isZoomed && (
                    <div
                      className="absolute pointer-events-none w-24 h-24 border border-primary/60 bg-primary/10 rounded-full shadow-[0_0_15px_rgba(225,29,72,0.4)] backdrop-contrast-125 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                      style={{
                        left: `${zoomPos.x}%`,
                        top: `${zoomPos.y}%`,
                      }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary/80 animate-ping" />
                    </div>
                  )}

                  {/* Hover to Zoom Instruction / Badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="bg-background/90 backdrop-blur-md px-2.5 py-1 text-[9px] uppercase tracking-widest text-foreground/90 border border-border/40 font-mono font-bold flex items-center gap-1.5 shadow-xs">
                      <Sparkles className="w-3 h-3 text-primary" />
                      <span>
                        {isZoomed ? "2.6x Fabric Detail Zoom" : "Hover to Inspect Texture"}
                      </span>
                    </span>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    <span className="bg-background/90 backdrop-blur-md px-2.5 py-1 text-[9px] uppercase tracking-widest text-primary border border-primary/20 font-mono font-bold">
                      {product.code}
                    </span>
                    <span className="bg-primary text-white px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-mono font-bold shadow-xs">
                      {product.category}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    type="button"
                    onClick={() => toggle(product.id)}
                    aria-label="Wishlist"
                    className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-white hover:bg-background transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        wishlisted ? "fill-primary text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>

                {/* Thumbnails if multiple images */}
                {images.length > 1 && (
                  <div className="flex gap-2">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative aspect-[3/4] w-16 border overflow-hidden rounded-xs transition-all ${
                          activeImageIndex === idx
                            ? "border-primary ring-1 ring-primary shadow-xs"
                            : "border-border/40 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img || "/images/garment_rack_tees.jpg"}
                          alt={`Preview ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                          }}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Specifications & Quick Actions */}
              <div className="flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Rating & Fast Tag */}
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-amber-400">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const starValue = i + 1;
                          const isFull = avgRatingNum >= starValue;
                          const isHalf = !isFull && avgRatingNum >= starValue - 0.5;
                          return (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                isFull
                                  ? "fill-amber-400 text-amber-400"
                                  : isHalf
                                    ? "fill-amber-400/50 text-amber-400"
                                    : "text-muted-foreground/30 fill-none"
                              }`}
                            />
                          );
                        })}
                      </div>
                      <span className="font-bold text-foreground">{avgRatingFormatted}</span>
                      <span className="text-muted-foreground text-[10px]">
                        ({totalReviewCount} {t("product.reviews") || "reviews"})
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-primary uppercase tracking-widest font-bold">
                      <Sparkles className="w-3 h-3" />
                      <span>Quick View</span>
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      {name}
                    </h2>
                    <div className="mt-2 text-xl font-mono font-extrabold text-primary">
                      {formatCurrency(product.price)}
                    </div>
                  </div>

                  {/* Material / Fabric Breakdown */}
                  {fabric && (
                    <div className="p-3 bg-surface border border-border/40 rounded-xs space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                        <span>Fabric & Material Specification</span>
                      </div>
                      <p className="text-xs font-medium text-foreground">{fabric}</p>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>

                  {/* Size Selection */}
                  <div className="space-y-2 pt-2 border-t border-border/30">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="uppercase text-muted-foreground tracking-wider font-semibold">
                        Select Size:
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {currentStock > 0 ? (
                          <span className="text-emerald-400 font-bold">
                            In Stock ({currentStock} available)
                          </span>
                        ) : (
                          <span className="text-red-400 font-bold">Out of Stock</span>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((sz) => {
                        const szStock = getEffectiveStock(product.id, sz);
                        const isSelected = selectedSize === sz;
                        const isAvailable = szStock > 0;

                        return (
                          <button
                            key={sz}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => setSelectedSize(sz)}
                            className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all border ${
                              isSelected
                                ? "bg-primary text-white border-primary font-bold shadow-xs"
                                : isAvailable
                                  ? "bg-background/60 border-border/40 text-foreground hover:border-border"
                                  : "bg-muted/30 border-border/20 text-muted-foreground/40 line-through cursor-not-allowed"
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quantity Counter */}
                  <div className="flex items-center gap-3 pt-2">
                    <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider font-semibold">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-border/40 bg-background/60 font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3 py-1 hover:bg-surface text-muted-foreground hover:text-foreground transition-colors"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 font-bold text-foreground border-x border-border/30">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(currentStock || 10, q + 1))}
                        className="px-3 py-1 hover:bg-surface text-muted-foreground hover:text-foreground transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="space-y-3 pt-4 border-t border-border/30">
                  {currentStock <= 0 ? (
                    <button
                      type="button"
                      onClick={() => setShowRestockModal(true)}
                      className="w-full py-3 px-4 flex items-center justify-center gap-2 text-xs uppercase font-mono tracking-widest font-bold transition-all bg-primary text-white border border-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(232,93,58,0.3)] cursor-pointer"
                    >
                      <Bell className="w-4 h-4 animate-pulse" />
                      <span>Notify Me When Restocked</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`w-full py-3 px-4 flex items-center justify-center gap-2 text-xs uppercase font-mono tracking-widest font-bold transition-all border ${
                        addedSuccess
                          ? "bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                          : "bg-primary text-white border-primary hover:bg-primary/90 shadow-[0_0_12px_rgba(232,93,58,0.3)] cursor-pointer"
                      }`}
                    >
                      {addedSuccess ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>{t("product.addToCart") || "Add to Cart"}</span>
                        </>
                      )}
                    </button>
                  )}

                  {/* Full Details link */}
                  <div className="text-center">
                    <Link
                      to="/product/$id"
                      params={{ id: product.id }}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Full Product Page & Reviews</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Restock Notification Modal */}
          <RestockModal
            product={product}
            selectedSize={selectedSize}
            isOpen={showRestockModal}
            onClose={() => setShowRestockModal(false)}
          />
        </div>
      )}
    </AnimatePresence>
  );
}

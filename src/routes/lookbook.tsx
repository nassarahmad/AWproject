import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Layers, Tag, ExternalLink } from "lucide-react";
import { useCurrency } from "@/lib/currency";

export const Route = createFileRoute("/lookbook")({
  component: LookbookPage,
});

const LOOKBOOK_ITEMS = [
  {
    id: "look-1",
    title: "Editorial Noir Heavyweight Tee",
    season: "Autumn / Winter 2026",
    code: "AW-LOOK-01",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&q=80",
    fabric: "300 GSM Organic Combed Cotton",
    tag: "Signature Cut",
    description:
      "Relaxed drop-shoulder silhouette featuring subtle micro-grain texture and high-density chest branding.",
  },
  {
    id: "look-2",
    title: "Couture Overhead French Terry Hoodie",
    season: "Autumn / Winter 2026",
    code: "AW-LOOK-02",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1000&q=80",
    fabric: "480 GSM Heavyweight Terry",
    tag: "Limited Release",
    description:
      "Architectural hood volume with double-lined structure, ribbed cuffs, and matte dark eyelets.",
  },
  {
    id: "look-3",
    title: "Atelier Minimalist Tapered Trouser",
    season: "Permanent Collection",
    code: "AW-LOOK-03",
    image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=1000&q=80",
    fabric: "Cotton-Tencel Luxury Blend",
    tag: "Core Essential",
    description:
      "Clean pleats with custom elasticated waist, hidden side zip pockets, and crisp ankle drape.",
  },
];

export function LookbookPage() {
  const { formatPrice } = useCurrency();

  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-6 sm:px-12 max-w-6xl mx-auto space-y-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center space-y-4 border-b border-border pb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-[10px] font-mono uppercase tracking-[0.2em] rounded-full">
          <Sparkles className="w-3 h-3" />
          <span>Volume 04 / Editorial Curation</span>
        </div>
        <h1 className="font-display text-5xl sm:text-7xl italic font-normal tracking-tight">
          AimoWear Lookbook
        </h1>
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Explore our couture-grade silhouettes, premium fabric drapes, and bespoke studio custom
          concepts photographed on location.
        </p>
      </motion.div>

      {/* Lookbook Grid */}
      <div className="space-y-24">
        {LOOKBOOK_ITEMS.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Canvas */}
              <div
                className={`md:col-span-7 relative group rounded-xs overflow-hidden border border-border/80 shadow-2xl ${
                  isEven ? "md:order-1" : "md:order-2"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 border border-border text-[9px] font-mono uppercase tracking-widest text-primary">
                  {item.code}
                </div>

                <div className="absolute bottom-4 right-4 bg-primary/90 text-white px-3 py-1 text-[9px] font-mono uppercase tracking-widest">
                  {item.tag}
                </div>
              </div>

              {/* Editorial Details */}
              <div
                className={`md:col-span-5 space-y-6 font-mono ${
                  isEven ? "md:order-2" : "md:order-1"
                }`}
              >
                <div className="space-y-2">
                  <span className="text-[10px] text-primary uppercase tracking-widest font-bold">
                    {item.season}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl italic text-foreground font-normal">
                    {item.title}
                  </h2>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>

                <div className="p-4 bg-surface border border-border/60 space-y-2 rounded-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <Layers className="w-4 h-4 text-primary" />
                    <span>Fabric Architecture</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{item.fabric}</p>
                </div>

                <div className="pt-2 flex items-center gap-4">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 text-[10px] uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all shadow-md group"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/custom"
                    className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-3 text-[10px] uppercase tracking-[0.2em] font-bold hover:border-primary transition-colors"
                  >
                    <span>Customize in Studio</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Banner */}
      <div className="bg-surface/90 border border-border/80 p-8 text-center space-y-4 rounded-xs">
        <h3 className="font-display text-2xl italic text-foreground">
          Ready to Craft Your Unique Piece?
        </h3>
        <p className="text-xs font-mono text-muted-foreground max-w-md mx-auto">
          Visit our 3D Custom Studio to print bespoke graphics, custom placement, and real-time Pro
          Max AI quality audits.
        </p>
        <Link
          to="/custom"
          className="inline-block bg-primary text-white px-6 py-3 text-[10px] font-mono uppercase tracking-[0.25em] font-bold shadow-lg hover:brightness-110 transition-all"
        >
          Launch Custom Studio
        </Link>
      </div>
    </div>
  );
}

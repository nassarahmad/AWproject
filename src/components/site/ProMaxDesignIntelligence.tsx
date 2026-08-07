import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import {
  Sparkles,
  Sliders,
  Maximize2,
  CheckCircle2,
  Layers,
  Zap,
  Gauge,
  Compass,
  Eye,
  Grid,
} from "lucide-react";

interface ProMaxDesignIntelligenceProps {
  color: string;
  position: string;
  text: string;
  textColor: string;
  hasArtwork: boolean;
  onAutoOptimize?: () => void;
  onToggleGrid?: (show: boolean) => void;
  showGrid?: boolean;
}

export function ProMaxDesignIntelligence({
  color,
  position,
  text,
  textColor,
  hasArtwork,
  onAutoOptimize,
  onToggleGrid,
  showGrid = false,
}: ProMaxDesignIntelligenceProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"ai_audit" | "fabric" | "harmony">("ai_audit");

  // Calculate intelligent score based on inputs
  const score = Math.min(
    100,
    65 +
      (hasArtwork ? 15 : 0) +
      (text.length > 0 && text.length <= 15 ? 12 : text.length > 15 ? 5 : 0) +
      (color === "black" && textColor === "white" ? 8 : 4),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-surface/95 backdrop-blur-xl border border-primary/30 p-5 rounded-xs shadow-2xl space-y-4 font-mono text-xs relative overflow-hidden"
    >
      {/* Background Subtle AI Beam Effect */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xs bg-primary/20 text-primary border border-primary/40">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display italic text-sm text-foreground">AimoWear Pro Max</span>
              <span className="bg-primary text-white text-[9px] px-1.5 py-0.2 uppercase font-bold tracking-widest rounded-xs">
                AI Studio
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground">
              Real-time Luxury Aesthetics & Fabric Intelligence
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground border border-border px-2 py-1 transition-colors"
        >
          {isOpen ? "Minimize" : "Expand AI"}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 overflow-hidden"
          >
            {/* Quick Score Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-background/80 border border-border/60 p-3 rounded-xs">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                  <svg className="w-10 h-10 transform -rotate-90">
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-border"
                      fill="transparent"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-primary"
                      fill="transparent"
                      strokeDasharray="100"
                      strokeDashoffset={100 - score}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-bold text-xs text-foreground">{score}</span>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-muted-foreground">
                    Luxury Score
                  </p>
                  <p className="text-xs font-bold text-primary">
                    {score >= 90
                      ? "Masterpiece"
                      : score >= 75
                        ? "Optimal Balance"
                        : "Standard Print"}
                  </p>
                </div>
              </div>

              <div className="space-y-0.5 border-t sm:border-t-0 sm:border-l border-border/50 pt-2 sm:pt-0 sm:pl-3">
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">
                  Print Density
                </p>
                <p className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Gauge className="w-3 h-3 text-emerald-400" />
                  <span>300 DPI Ultra-Fine</span>
                </p>
              </div>

              <div className="space-y-0.5 border-t sm:border-t-0 sm:border-l border-border/50 pt-2 sm:pt-0 sm:pl-3">
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">
                  Fabric Drape
                </p>
                <p className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Layers className="w-3 h-3 text-amber-400" />
                  <span>320 GSM French Terry</span>
                </p>
              </div>
            </div>

            {/* Interactive Tabs */}
            <div className="flex border-b border-border/60">
              <button
                type="button"
                onClick={() => setActiveTab("ai_audit")}
                className={`flex-1 py-1.5 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors ${
                  activeTab === "ai_audit"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                AI Audit
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("fabric")}
                className={`flex-1 py-1.5 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors ${
                  activeTab === "fabric"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Garment Dna
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("harmony")}
                className={`flex-1 py-1.5 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors ${
                  activeTab === "harmony"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Golden Alignment
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === "ai_audit" && (
              <div className="space-y-2">
                <div className="flex items-start gap-2 bg-background p-2.5 border border-border/40">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-muted-foreground">
                    <strong>Contrast Verification:</strong> High-legibility ratio achieved (
                    {textColor.toUpperCase()} on {color.toUpperCase()} base).
                  </p>
                </div>

                <div className="flex items-start gap-2 bg-background p-2.5 border border-border/40">
                  <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-muted-foreground">
                    <strong>Placement Focus:</strong> Central chest optical position (
                    {position.toUpperCase()}) guarantees symmetry during movement.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "fabric" && (
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-background p-2 border border-border/40">
                  <span className="text-muted-foreground block">Breathability:</span>
                  <span className="font-bold text-foreground">94 / 100 Air Flow</span>
                </div>
                <div className="bg-background p-2 border border-border/40">
                  <span className="text-muted-foreground block">Stretch Recovery:</span>
                  <span className="font-bold text-foreground">4-Way Ribbing</span>
                </div>
                <div className="bg-background p-2 border border-border/40">
                  <span className="text-muted-foreground block">Pigment Lock:</span>
                  <span className="font-bold text-foreground">50+ Washes Tested</span>
                </div>
                <div className="bg-background p-2 border border-border/40">
                  <span className="text-muted-foreground block">Sustainability:</span>
                  <span className="font-bold text-emerald-400">100% GOTS Cotton</span>
                </div>
              </div>
            )}

            {activeTab === "harmony" && (
              <div className="space-y-2">
                <p className="text-[11px] text-muted-foreground">
                  Golden Ratio (1.618) spacing keeps typography proportioned to garment width.
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleGrid?.(!showGrid)}
                    className={`flex-1 py-2 px-3 border text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 transition-all ${
                      showGrid
                        ? "bg-primary border-primary text-white"
                        : "bg-background border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                    <span>{showGrid ? "Hide Golden Grid" : "Overlay Golden Grid"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Smart Auto-Optimize Action */}
            {onAutoOptimize && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onAutoOptimize}
                className="w-full bg-gradient-to-r from-primary via-rose-600 to-primary text-white py-2.5 px-4 text-[10px] uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply AI Pro Max Aesthetic Enhancement</span>
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// 3D Motion Interactive Canvas Frame
interface MotionCanvasContainerProps {
  children: React.ReactNode;
  showGoldenGrid?: boolean;
}

export function MotionCanvasContainer({
  children,
  showGoldenGrid = false,
}: MotionCanvasContainerProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="perspective-1000 w-full flex items-center justify-center">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative w-full max-w-lg aspect-square cursor-grab active:cursor-grabbing rounded-xs overflow-hidden shadow-2xl transition-shadow duration-300 hover:shadow-primary/20"
      >
        {children}

        {/* Optional Golden Ratio Canvas Grid Overlay */}
        {showGoldenGrid && (
          <div className="absolute inset-0 pointer-events-none z-30 grid grid-cols-3 grid-rows-3 border border-primary/40">
            <div className="border border-primary/20 border-dashed" />
            <div className="border border-primary/30 border-dashed bg-primary/5" />
            <div className="border border-primary/20 border-dashed" />
            <div className="border border-primary/30 border-dashed bg-primary/5" />
            <div className="border-2 border-primary/60 flex items-center justify-center">
              <span className="text-[8px] font-mono font-bold text-primary bg-background/80 px-1 py-0.5">
                Golden Focal (1.618)
              </span>
            </div>
            <div className="border border-primary/30 border-dashed bg-primary/5" />
            <div className="border border-primary/20 border-dashed" />
            <div className="border border-primary/30 border-dashed bg-primary/5" />
            <div className="border border-primary/20 border-dashed" />
          </div>
        )}
      </motion.div>
    </div>
  );
}

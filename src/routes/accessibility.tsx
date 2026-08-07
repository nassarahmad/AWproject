import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Eye, Sun, Monitor, Keyboard } from "lucide-react";

export const Route = createFileRoute("/accessibility")({
  component: AccessibilityPage,
});

export function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-6 sm:px-12 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="space-y-4 border-b border-border pb-8"
      >
        <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest">
          <Eye className="w-4 h-4" />
          <span>Universal Design Standard</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl italic font-normal tracking-tight">
          Accessibility Statement
        </h1>
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          WCAG 2.1 AA Compliant | AimoWear Global Digital Studio
        </p>
      </motion.div>

      {/* Overview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-surface/80 border border-border/80 p-6 rounded-xs space-y-3"
      >
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground flex items-center gap-2">
          <Monitor className="w-4 h-4 text-primary" />
          Inclusive Digital Atelier
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          AimoWear Studio is committed to ensuring digital accessibility for people of all
          abilities. We continuously refine our user experience by enforcing high contrast color
          ratios, keyboard navigation shortcuts, screen-reader semantic landmarks, and bilingual
          RTL/LTR interface adaptation.
        </p>
      </motion.div>

      {/* Key Accessibility Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs"
      >
        <div className="bg-surface p-4 border border-border/60 space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Keyboard className="w-4 h-4" />
            <span>Keyboard Shortcuts</span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Quick search overlay triggered via{" "}
            <kbd className="bg-background px-1.5 py-0.5 border border-border text-[10px]">
              Cmd/Ctrl + K
            </kbd>
            . Full focus ring indicators across all interactive controls.
          </p>
        </div>

        <div className="bg-surface p-4 border border-border/60 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Sun className="w-4 h-4" />
            <span>Contrast & Legibility</span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Strict WCAG AA 4.5:1 text-to-background contrast enforcement, readable display
            typography, and zero flickering animations.
          </p>
        </div>
      </motion.div>

      <div className="pt-8 border-t border-border flex justify-between items-center text-xs font-mono">
        <Link to="/" className="text-primary hover:underline uppercase tracking-widest">
          ← Return to Atelier Home
        </Link>
        <span className="text-muted-foreground">Feedback: accessibility@aimowear.studio</span>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Scale, FileCheck, AlertCircle, Sparkles } from "lucide-react";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

export function TermsPage() {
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
          <Scale className="w-4 h-4" />
          <span>Atelier Terms & Governance</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl italic font-normal tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Effective Date: August 2026 | AimoWear Global Atelier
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
          <FileCheck className="w-4 h-4 text-primary" />
          General Atelier Terms
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          By accessing AimoWear Studio, purchasing editorial apparel, or utilizing our Custom Studio
          interactive 3D canvas, you agree to comply with our client standards, production
          protocols, and intellectual property conditions.
        </p>
      </motion.div>

      {/* Detailed Sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-8 text-xs leading-relaxed text-muted-foreground"
      >
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground font-mono">
            1. Custom Studio Print Protocol
          </h3>
          <p>
            Custom orders rendered on our 300 DPI high-density French Terry cotton garments are
            finished according to client-approved canvas parameters. Clients must hold full rights
            to any uploaded logos or artwork.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground font-mono">
            2. Orders, Currency & Worldwide Dispatch
          </h3>
          <p>
            All custom garments undergo individual quality inspections prior to dispatch from Amman.
            Prices are calculated in USD, JOD, EUR, or GBP according to real-time currency
            converters.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground font-mono">
            3. Intellectual Property
          </h3>
          <p>
            All AimoWear branding, typography, UI assets, and proprietary Pro Max Design
            Intelligence algorithms remain exclusive property of AimoWear Studio.
          </p>
        </section>
      </motion.div>

      <div className="pt-8 border-t border-border flex justify-between items-center text-xs font-mono">
        <Link to="/" className="text-primary hover:underline uppercase tracking-widest">
          ← Return to Atelier Home
        </Link>
        <span className="text-muted-foreground">AimoWear Legal Standards v2.4</span>
      </div>
    </div>
  );
}

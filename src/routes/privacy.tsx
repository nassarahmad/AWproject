import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

export function PrivacyPage() {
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
          <ShieldCheck className="w-4 h-4" />
          <span>Data Governance & Security</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl italic font-normal tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Last Updated: August 2026 | AimoWear Global Atelier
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
          <Lock className="w-4 h-4 text-primary" />
          Commitment to Atelier Privacy
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          At AimoWear Studio, we respect your discretion as deeply as our craft. Every piece of user
          data, order preference, and custom vector graphic transmitted through our platform is
          encrypted end-to-end and stored securely. We never sell or compromise client information.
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
            1. Information Collection
          </h3>
          <p>
            When you configure custom garments or order from our ready-made collections, we collect
            essential operational metrics: shipping destination addresses, size measurements,
            contact handles, and uploaded vector graphic assets.
          </p>
          <ul className="space-y-2 pl-4 list-disc marker:text-primary">
            <li>Account credentials and encrypted auth tokens.</li>
            <li>Custom print canvas metadata and position coordinates.</li>
            <li>Local browser preferences including currency and language choices.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground font-mono">
            2. How We Use Data
          </h3>
          <p>
            Collected details exclusively serve garment production, bespoke atelier customization,
            global dispatch tracking, and client verification.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground font-mono">
            3. Client Rights & Control
          </h3>
          <p>
            You retain absolute sovereignty over your profile. You may request account deletion,
            data extraction, or asset purge at any time through our client concierge at{" "}
            <a href="mailto:privacy@aimowear.studio" className="text-primary underline">
              privacy@aimowear.studio
            </a>
            .
          </p>
        </section>
      </motion.div>

      <div className="pt-8 border-t border-border flex justify-between items-center text-xs font-mono">
        <Link to="/" className="text-primary hover:underline uppercase tracking-widest">
          ← Return to Atelier Home
        </Link>
        <span className="text-muted-foreground">ISO-27001 Compliant Architecture</span>
      </div>
    </div>
  );
}

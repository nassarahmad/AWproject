import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="w-full pt-20 pb-12 px-8 border-t border-border bg-surface/30">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        {/* Column 1 & 2: Brand Manifesto */}
        <div className="col-span-2 space-y-4">
          <div className="font-display text-4xl italic">AimoWear</div>
          <p className="text-xs text-muted-foreground max-w-[320px] leading-relaxed uppercase tracking-tighter">
            A premium fashion house. Ready-made editorial collections and a couture-grade custom
            studio — designed and finished with intent, distributed globally from Amman.
          </p>
        </div>

        {/* Column 3: Navigation */}
        <div className="space-y-4">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-foreground font-mono">
            {t("footer.nav")}
          </h5>
          <ul className="text-[10px] uppercase tracking-widest text-muted-foreground space-y-3 font-mono">
            <li>
              <Link to="/shop" className="hover:text-primary transition-colors">
                Collections
              </Link>
            </li>
            <li>
              <Link to="/lookbook" className="hover:text-primary transition-colors">
                Lookbook
              </Link>
            </li>
            <li>
              <Link to="/custom" className="hover:text-primary transition-colors">
                Custom Studio
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-primary transition-colors">
                Account
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Theme Toggle */}
        <div className="space-y-4">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-foreground font-mono">
            Legal & Mode
          </h5>
          <ul className="text-[10px] uppercase tracking-widest text-muted-foreground space-y-3 font-mono">
            <li>
              <Link to="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:text-primary transition-colors">
                Accessibility
              </Link>
            </li>
            <li>
              <Link to="/lookbook" className="hover:text-primary transition-colors">
                Lookbook
              </Link>
            </li>
          </ul>

          <div className="pt-2">
            <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2 font-mono">
              Appearance
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-border pt-8">
        <div className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase font-mono">
          {t("footer.rights")}
        </div>
        <div className="flex items-center gap-6 text-[9px] text-muted-foreground tracking-[0.2em] uppercase font-mono">
          <Link to="/privacy" className="hover:text-primary transition-colors">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-primary transition-colors">
            Terms
          </Link>
          <Link to="/accessibility" className="hover:text-primary transition-colors">
            Accessibility
          </Link>
          <Link to="/lookbook" className="hover:text-primary transition-colors">
            Lookbook
          </Link>
        </div>
      </div>
    </footer>
  );
}

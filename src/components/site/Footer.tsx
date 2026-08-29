import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Instagram, ArrowUpRight } from "lucide-react";

export const INSTAGRAM_URL =
  "https://www.instagram.com/aimowear?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==";

export function Footer() {
  const { t, lang } = useI18n();

  return (
    <footer className="w-full pt-16 sm:pt-20 pb-12 px-4 sm:px-8 border-t border-border bg-surface/30">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 sm:mb-16">
        {/* Column 1 & 2: Brand Manifesto & Instagram */}
        <div className="sm:col-span-2 space-y-5">
          <div className="font-display text-4xl italic">AimoWear</div>
          <p className="text-xs text-muted-foreground max-w-[340px] leading-relaxed uppercase tracking-tighter">
            {lang === "ar"
              ? "دار أزياء أردنية رائدة. تشكيلات حصرية واستوديو تفصيل وطباعة فائق الدقة — صُممت ونُفذت بعناية في عمّان والزرقاء وكافة محافظات المملكة."
              : "A premium fashion house. Ready-made editorial collections and a couture-grade custom studio — designed and finished with intent, distributed across Jordan."}
          </p>

          {/* Official Instagram Link Badge */}
          <div className="pt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-surface border border-border/80 hover:border-primary/60 text-foreground hover:text-primary transition-all rounded-xs group shadow-sm"
              aria-label="Follow AimoWear on Instagram"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-xs">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="text-left rtl:text-right">
                <div className="text-[11px] font-bold font-mono tracking-wider text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                  <span>@aimowear</span>
                  <ArrowUpRight className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono">
                  {lang === "ar" ? "تابعنا على إنستغرام" : "Follow on Instagram"}
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Column 3: Navigation */}
        <div className="space-y-4">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-foreground font-mono">
            {t("footer.nav")}
          </h5>
          <ul className="text-[10px] uppercase tracking-widest text-muted-foreground space-y-3 font-mono">
            <li>
              <Link to="/shop" className="hover:text-primary transition-colors">
                {lang === "ar" ? "المتجر والتشكيلات" : "Collections"}
              </Link>
            </li>
            <li>
              <Link to="/custom" className="hover:text-primary transition-colors">
                {lang === "ar" ? "استوديو التخصيص" : "Custom Studio"}
              </Link>
            </li>
            <li>
              <Link to="/lookbook" className="hover:text-primary transition-colors">
                {lang === "ar" ? "كتالوج الإطلالات (Lookbook)" : "Lookbook"}
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-primary transition-colors">
                {lang === "ar" ? "حسابي والطلبات" : "Account & Orders"}
              </Link>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <span>Instagram: @aimowear</span>
                <ArrowUpRight className="w-2.5 h-2.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Theme Toggle */}
        <div className="space-y-4">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-foreground font-mono">
            {lang === "ar" ? "الشروط والمظهر" : "Legal & Mode"}
          </h5>
          <ul className="text-[10px] uppercase tracking-widest text-muted-foreground space-y-3 font-mono">
            <li>
              <Link to="/privacy" className="hover:text-primary transition-colors">
                {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary transition-colors">
                {lang === "ar" ? "الشروط والأحكام" : "Terms of Service"}
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:text-primary transition-colors">
                {lang === "ar" ? "إمكانية الوصول" : "Accessibility"}
              </Link>
            </li>
          </ul>

          <div className="pt-2">
            <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2 font-mono">
              {lang === "ar" ? "المظهر (الوضع الليلي)" : "Appearance"}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-border pt-8">
        <div className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase font-mono flex items-center gap-3">
          <span>{t("footer.rights")}</span>
          <span className="text-border">|</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            <Instagram className="w-3 h-3" />
            <span>@aimowear</span>
          </a>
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

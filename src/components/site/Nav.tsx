import { Link, useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { getSessionUser } from "@/lib/auth";
import { ShoppingBag, User, Menu, X, ShieldAlert, Search, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { SearchOverlay } from "@/components/site/SearchOverlay";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const INSTAGRAM_URL =
  "https://www.instagram.com/aimowear?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==";

export function Nav() {
  const { lang, setLang, t } = useI18n();
  const { count } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<ReturnType<typeof getSessionUser>>(null);

  useEffect(() => {
    setUser(getSessionUser());
  }, [pathname]);

  // Global shortcut for opening Search Overlay (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const linkClass = (p: string) =>
    `hover:text-primary transition-colors ${pathname.startsWith(p) && p !== "/" ? "text-primary font-bold" : ""}`;

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="font-display text-3xl tracking-tight">
              AimoWear
            </Link>
            <div className="hidden md:flex gap-6 text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">
              <Link to="/shop" className={linkClass("/shop")}>
                {t("nav.shop")}
              </Link>
              <Link to="/custom" className={linkClass("/custom")}>
                {t("nav.custom")}
              </Link>
              <Link to="/lookbook" className={linkClass("/lookbook")}>
                {t("nav.lookbook")}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
            {/* Search Trigger Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors px-2 py-1 border border-border/50 hover:border-primary/50 bg-surface/50 rounded-xs"
              aria-label="Search Catalog"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block text-[9px] font-mono px-1.5 py-0.2 bg-background border border-border/60 text-muted-foreground rounded-xs">
                ⌘K
              </kbd>
            </button>

            <LanguageSwitcher />
            <ThemeToggle />

            {/* Instagram Link */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center p-1.5 text-muted-foreground hover:text-[#e1306c] hover:bg-surface border border-transparent hover:border-border transition-colors rounded-xs"
              aria-label="AimoWear Instagram @aimowear"
              title="Instagram @aimowear"
            >
              <Instagram className="h-4 w-4" />
            </a>

            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="hidden md:inline-flex items-center gap-1.5 bg-primary/10 border border-primary/40 text-primary px-3 py-1 text-[10px] uppercase tracking-widest font-bold hover:bg-primary hover:text-white transition-colors"
              >
                <ShieldAlert className="h-3 w-3" />
                <span>Admin</span>
              </Link>
            )}

            <Link
              to="/account"
              className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-widest hover:text-primary"
            >
              <User className="h-4 w-4" />
              <span className="hidden lg:inline">{user ? user.username : t("nav.account")}</span>
            </Link>

            <Link
              to="/cart"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest hover:text-primary"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>({count})</span>
            </Link>

            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-border/50 px-6 py-5 flex flex-col gap-4 text-xs uppercase tracking-[0.2em] font-medium bg-background/95 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setSearchOpen(true);
              }}
              className="flex items-center gap-2.5 text-left rtl:text-right text-primary font-bold py-1"
            >
              <Search className="h-4 w-4" />
              <span>Search Catalog</span>
            </button>
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="py-1 hover:text-primary transition-colors"
            >
              {t("nav.shop")}
            </Link>
            <Link
              to="/custom"
              onClick={() => setOpen(false)}
              className="py-1 hover:text-primary transition-colors"
            >
              {t("nav.custom")}
            </Link>
            <Link
              to="/lookbook"
              onClick={() => setOpen(false)}
              className="py-1 hover:text-primary transition-colors"
            >
              {t("nav.lookbook")}
            </Link>
            <Link
              to="/account"
              onClick={() => setOpen(false)}
              className="py-1 hover:text-primary transition-colors"
            >
              {t("nav.account")}
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-[#e1306c] font-bold py-1"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram @aimowear</span>
            </a>
            {user?.role === "admin" && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="text-primary font-bold py-1"
              >
                Admin Dashboard
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

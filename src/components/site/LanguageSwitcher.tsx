import { motion } from "framer-motion";
import { useI18n, type Lang } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  const languages: { id: Lang; label: string; full: string }[] = [
    { id: "en", label: "EN", full: "English" },
    { id: "ar", label: "العربية", full: "Arabic" },
  ];

  return (
    <div className="relative inline-flex items-center bg-surface/90 border border-border/80 rounded-full p-1 shadow-xs hover:border-primary/50 transition-colors">
      <div className="pl-2 pr-1 text-muted-foreground/80 flex items-center justify-center">
        <Globe className="w-3 h-3 text-primary/80" />
      </div>

      <div className="relative flex items-center">
        {languages.map((item) => {
          const isActive = lang === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              className={`relative z-10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-bold transition-colors duration-200 cursor-pointer select-none ${
                isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
              }`}
              title={`Switch to ${item.full}`}
            >
              <span className="relative z-10">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="active-lang-pill"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-rose-600 rounded-full -z-10 shadow-[0_0_12px_rgba(225,29,72,0.4)]"
                  transition={{
                    type: "spring",
                    stiffness: 450,
                    damping: 32,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

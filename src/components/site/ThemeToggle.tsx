import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("aimowear-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else if (
      typeof document !== "undefined" &&
      !document.documentElement.classList.contains("dark")
    ) {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("aimowear-theme", theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const isDark = mounted ? theme === "dark" : true;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest bg-surface border border-border/80 hover:border-primary text-foreground rounded-xs transition-colors cursor-pointer select-none"
      title={`Switch to ${isDark ? "White (Light) Mode" : "Dark Mode"}`}
      aria-label="Toggle Dark and White mode"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400" />
          <span>White</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-primary" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}

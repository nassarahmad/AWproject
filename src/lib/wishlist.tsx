import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface WishlistCtx {
  items: string[];
  toggle: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const Ctx = createContext<WishlistCtx | null>(null);
const STORAGE = "aimo.wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch (e) {
      console.debug(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(items));
    } catch (e) {
      console.debug(e);
    }
  }, [items]);

  const toggle = (productId: string) => {
    setItems((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const isWishlisted = (productId: string) => items.includes(productId);

  return <Ctx.Provider value={{ items, toggle, isWishlisted }}>{children}</Ctx.Provider>;
}

export function useWishlist() {
  const c = useContext(Ctx);
  if (!c) {
    // Provide fallback if used outside provider so components don't crash
    return {
      items: [],
      toggle: () => {},
      isWishlisted: () => false,
    };
  }
  return c;
}

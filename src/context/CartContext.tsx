"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { CartLine, Product } from "@/types";

interface CartContextValue {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number, swatch?: string) => void;
  removeFromCart: (productId: string, swatch?: string) => void;
  updateQuantity: (productId: string, quantity: number, swatch?: string) => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const lineKey = (id: string, swatch?: string) => `${id}__${swatch ?? "default"}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem("glamify-cart");
      if (stored) {
        setLines(JSON.parse(stored) as CartLine[]);
      }
    } catch {
      // Ignore invalid persisted cart data and keep the default empty state.
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !hasHydrated) return;
    window.localStorage.setItem("glamify-cart", JSON.stringify(lines));
  }, [hasHydrated, lines]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback(
    (product: Product, quantity: number = 1, swatch?: string) => {
      setLines((prev) => {
        const key = lineKey(product.id, swatch);
        const existing = prev.find((l) => lineKey(l.product.id, l.swatch) === key);
        if (existing) {
          return prev.map((l) =>
            lineKey(l.product.id, l.swatch) === key
              ? { ...l, quantity: l.quantity + quantity }
              : l
          );
        }
        return [...prev, { product, quantity, swatch }];
      });
      setIsOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, swatch?: string) => {
    const key = lineKey(productId, swatch);
    setLines((prev) => prev.filter((l) => lineKey(l.product.id, l.swatch) !== key));
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, swatch?: string) => {
      const key = lineKey(productId, swatch);
      setLines((prev) =>
        prev
          .map((l) =>
            lineKey(l.product.id, l.swatch) === key ? { ...l, quantity } : l
          )
          .filter((l) => l.quantity > 0)
      );
    },
    []
  );

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity * l.product.price, 0),
    [lines]
  );

  const value: CartContextValue = {
    lines,
    isOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    itemCount,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

"use client";

import { createContext, useEffect, useContext, useMemo, useState } from "react";

type CartItem = {
  productId: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
};

type AddPayload = Omit<CartItem, "quantity">;

type CartContextValue = {
  items: CartItem[];
  addItem: (item: AddPayload) => void;
  removeItem: (productId: number) => void;
  changeQty: (productId: number, qty: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
};

const CART_KEY = "vremya-cart";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as CartItem[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addItem(item) {
        setItems((prev) => {
          const existing = prev.find((entry) => entry.productId === item.productId);
          if (existing) {
            return prev.map((entry) =>
              entry.productId === item.productId
                ? { ...entry, quantity: entry.quantity + 1 }
                : entry,
            );
          }

          return [...prev, { ...item, quantity: 1 }];
        });
      },
      removeItem(productId) {
        setItems((prev) => prev.filter((item) => item.productId !== productId));
      },
      changeQty(productId, qty) {
        setItems((prev) =>
          prev
            .map((item) => (item.productId === productId ? { ...item, quantity: qty } : item))
            .filter((item) => item.quantity > 0),
        );
      },
      clearCart() {
        setItems([]);
      },
      total: items.reduce((acc, item) => acc + item.price * item.quantity, 0),
      count: items.reduce((acc, item) => acc + item.quantity, 0),
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}

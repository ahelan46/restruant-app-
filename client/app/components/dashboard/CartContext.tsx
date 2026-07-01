"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import toast from "react-hot-toast";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  restaurant?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const STORAGE_KEY = "pos_cart";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount (client only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setCartItems(JSON.parse(stored));
    } catch {
      // ignore malformed data
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever cart changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors (e.g. private browsing quota)
    }
  }, [cartItems, hydrated]);

  const getDishStock = (id: string): number | null => {
    try {
      const saved = localStorage.getItem("adminDishes_v3");
      if (saved) {
        const dishes = JSON.parse(saved);
        const dish = dishes.find((d: any) => String(d.id) === id);
        if (dish && dish.stock !== undefined) {
          return dish.stock;
        }
      }
    } catch {
      // ignore
    }
    return null;
  };

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    let wasAdded = false;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      const stock = getDishStock(item.id);

      if (existing) {
        if (stock !== null && existing.quantity >= stock) {
          setTimeout(() => toast.error(`Only ${stock} items in stock!`), 0);
          return prev;
        }
        wasAdded = true;
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      
      if (stock !== null && stock <= 0) {
        setTimeout(() => toast.error(`Item is out of stock!`), 0);
        return prev;
      }
      wasAdded = true;
      return [...prev, { ...item, quantity: 1 }];
    });
    
    // Slight delay to ensure state updates first (although not strictly necessary for toast)
    setTimeout(() => {
      if (wasAdded) {
        toast.success(`${item.name} added to cart!`, {
          style: { borderRadius: "10px", background: "#333", color: "#fff" },
        });
      }
    }, 0);
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => {
        if (i.id === id) {
          const stock = getDishStock(id);
          if (stock !== null && quantity > stock) {
            setTimeout(() => toast.error(`Only ${stock} items in stock!`), 0);
            return i;
          }
          return { ...i, quantity };
        }
        return i;
      })
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);
  const cartTotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

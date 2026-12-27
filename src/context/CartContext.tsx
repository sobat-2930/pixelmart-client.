"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface CartItem {
  productId: string;
  name: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  sellerName: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  ready: boolean;
  add: (item: CartItem) => void;
  remove: (productId: string) => void;
  clear: () => void;
  has: (productId: string) => boolean;
}

const STORAGE_KEY = "pixelmart-cart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

function readCart(): CartItem[] {
  if (cache !== null) return cache;
  let value: CartItem[] = EMPTY;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) value = JSON.parse(saved) as CartItem[];
  } catch {
    value = EMPTY;
  }
  cache = value;
  return value;
}

function writeCart(next: CartItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage can be unavailable; the cart still works for this session
  }
  listeners.forEach((listener) => listener());
}

function subscribeCart(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerCart = () => EMPTY;
const subscribeNoop = () => () => {};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribeCart, readCart, getServerCart);
  const ready = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const add = useCallback((item: CartItem) => {
    const current = readCart();
    if (current.some((p) => p.productId === item.productId)) return;
    writeCart([...current, item]);
  }, []);

  const remove = useCallback((productId: string) => {
    writeCart(readCart().filter((p) => p.productId !== productId));
  }, []);

  const clear = useCallback(() => writeCart(EMPTY), []);

  const has = useCallback(
    (productId: string) => items.some((p) => p.productId === productId),
    [items],
  );

  const value = useMemo(
    () => ({ items, count: items.length, ready, add, remove, clear, has }),
    [items, ready, add, remove, clear, has],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
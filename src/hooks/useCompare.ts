"use client";

import { useCallback, useSyncExternalStore } from "react";
import toast from "react-hot-toast";

export interface CompareItem {
  _id: string;
  name: string;
  thumbnail: string;
}

export const MAX_COMPARE = 3;

const STORAGE_KEY = "pixelmart-compare";
const EMPTY: CompareItem[] = [];
const listeners = new Set<() => void>();
let cache: CompareItem[] | null = null;

function read(): CompareItem[] {
  if (cache !== null) return cache;
  let value: CompareItem[] = EMPTY;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) value = JSON.parse(saved) as CompareItem[];
  } catch {
    value = EMPTY;
  }
  cache = value;
  return value;
}

function write(next: CompareItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage can be unavailable; comparison still works for this session
  }
  listeners.forEach((listener) => listener());
}

function subscribe(callback: () => void) {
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

const getServerSnapshot = () => EMPTY;

export function useCompare() {
  const items = useSyncExternalStore(subscribe, read, getServerSnapshot);

  const has = useCallback((id: string) => items.some((i) => i._id === id), [items]);

  const toggle = useCallback((item: CompareItem) => {
    const current = read();
    if (current.some((i) => i._id === item._id)) {
      write(current.filter((i) => i._id !== item._id));
      return;
    }
    if (current.length >= MAX_COMPARE) {
      toast.error(`You can compare up to ${MAX_COMPARE} products`);
      return;
    }
    write([...current, item]);
    toast.success("Added to compare");
  }, []);

  const remove = useCallback((id: string) => {
    write(read().filter((i) => i._id !== id));
  }, []);

  const clear = useCallback(() => write(EMPTY), []);

  return { items, count: items.length, has, toggle, remove, clear };
}
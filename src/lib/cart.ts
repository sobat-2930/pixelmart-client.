import type { CartItem } from "@/context/CartContext";

export function unitPrice(item: CartItem): number {
  return item.discountPrice && item.discountPrice < item.price ? item.discountPrice : item.price;
}

export function calcTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, i) => sum + i.price, 0);
  const total = items.reduce((sum, i) => sum + unitPrice(i), 0);
  return { subtotal, discount: subtotal - total, total };
}

export const money = (value: number) => `$${value.toFixed(2)}`;
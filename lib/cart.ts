export type CartItem = { slug: string; title: string; priceToman: number; qty: number };
const KEY = "met-cart";
export function readCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
export function writeCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("met-cart-change"));
}
export function addToCart(item: Omit<CartItem, "qty">) {
  const items = readCart();
  const found = items.find((i) => i.slug === item.slug);
  if (found) found.qty += 1; else items.push({ ...item, qty: 1 });
  writeCart(items);
}
export const cartTotal = (items: CartItem[]) => items.reduce((s, i) => s + i.priceToman * i.qty, 0);

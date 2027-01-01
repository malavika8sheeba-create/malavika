import { CartItem, Order } from '../types';

const STORAGE_KEYS = {
  cart: 'foodiehub_cart_v1',
  favorites: 'foodiehub_favorites_v1',
  orders: 'foodiehub_orders_v1',
  promo: 'foodiehub_promo_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore storage quota or privacy mode errors
  }
}

export function loadCart(): CartItem[] {
  const data = readJson<CartItem[]>(STORAGE_KEYS.cart, []);
  return Array.isArray(data) ? data : [];
}

export function saveCart(items: CartItem[]): void {
  writeJson(STORAGE_KEYS.cart, items);
}

export function loadFavorites(): string[] {
  const data = readJson<string[]>(STORAGE_KEYS.favorites, []);
  return Array.isArray(data) ? data : [];
}

export function saveFavorites(ids: string[]): void {
  writeJson(STORAGE_KEYS.favorites, ids);
}

export function loadOrders(): Order[] {
  const data = readJson<Order[]>(STORAGE_KEYS.orders, []);
  return Array.isArray(data) ? data : [];
}

export function saveOrders(orders: Order[]): void {
  writeJson(STORAGE_KEYS.orders, orders);
}

export function loadPromoCode(): string | null {
  const data = readJson<string | null>(STORAGE_KEYS.promo, null);
  return typeof data === 'string' ? data : null;
}

export function savePromoCode(code: string | null): void {
  writeJson(STORAGE_KEYS.promo, code);
}

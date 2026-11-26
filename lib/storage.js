// Small helpers for saving data in the visitor's browser (localStorage).
// The cart, wishlist and past orders live here, so no database is needed.

export const KEYS = {
  cart: "reshelf:cart",
  wishlist: "reshelf:wishlist",
  orders: "reshelf:orders",
  customer: "reshelf:customer",
};

export function readJSON(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked (e.g. some private modes). Ignore.
  }
}

export function saveOrder(order) {
  const orders = readJSON(KEYS.orders, []);
  const others = Array.isArray(orders) ? orders.filter((o) => o?.id !== order.id) : [];
  writeJSON(KEYS.orders, [order, ...others].slice(0, 20));
}

export function findOrder(id) {
  const orders = readJSON(KEYS.orders, []);
  return (Array.isArray(orders) && orders.find((o) => o?.id === id)) || null;
}

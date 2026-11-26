"use client";

// Keeps the cart and wishlist for the whole site, saves them in the
// browser, and shows the small confirmation messages ("toasts").
// Any component can use them with: const { addToCart } = useStore();

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { KEYS, readJSON, writeJSON } from "@/lib/storage";

const StoreContext = createContext(null);

function cleanCart(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((line) => line && typeof line.slug === "string")
    .map((line) => ({ slug: line.slug, qty: Math.max(1, parseInt(line.qty, 10) || 1) }));
}

function cleanWishlist(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((slug) => typeof slug === "string"))];
}

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ slug, qty }]
  const [wishlist, setWishlist] = useState([]); // [slug]
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // Load saved data once the page is open in the browser
  useEffect(() => {
    setCart(cleanCart(readJSON(KEYS.cart, [])));
    setWishlist(cleanWishlist(readJSON(KEYS.wishlist, [])));
    setReady(true);

    // Keep several open tabs in sync
    function handleStorage(event) {
      if (event.key === KEYS.cart) setCart(cleanCart(readJSON(KEYS.cart, [])));
      if (event.key === KEYS.wishlist) setWishlist(cleanWishlist(readJSON(KEYS.wishlist, [])));
    }
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (ready) writeJSON(KEYS.cart, cart);
  }, [cart, ready]);

  useEffect(() => {
    if (ready) writeJSON(KEYS.wishlist, wishlist);
  }, [wishlist, ready]);

  const showToast = useCallback((message, link = null) => {
    clearTimeout(toastTimer.current);
    setToast({ message, link, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  // book: { slug, title, stock }
  const addToCart = useCallback(
    (book, qty = 1, { silent = false } = {}) => {
      if (!book || book.stock <= 0) return;
      const current = cart.find((line) => line.slug === book.slug)?.qty ?? 0;
      const next = Math.min(current + qty, book.stock);

      if (next === current) {
        if (!silent) {
          showToast(`Every copy of “${book.title}” is already in your cart.`, { href: "/cart", label: "View cart" });
        }
        return;
      }

      setCart((prev) =>
        prev.some((line) => line.slug === book.slug)
          ? prev.map((line) => (line.slug === book.slug ? { ...line, qty: next } : line))
          : [...prev, { slug: book.slug, qty: next }]
      );
      if (!silent) showToast(`Added “${book.title}” to your cart.`, { href: "/cart", label: "View cart" });
    },
    [cart, showToast]
  );

  const updateQty = useCallback((slug, qty, max = 99) => {
    setCart((prev) =>
      prev.map((line) => (line.slug === slug ? { ...line, qty: Math.min(Math.max(1, qty), max) } : line))
    );
  }, []);

  const removeFromCart = useCallback((slug) => {
    setCart((prev) => prev.filter((line) => line.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // book: { slug, title }
  const toggleWishlist = useCallback(
    (book) => {
      const saved = wishlist.includes(book.slug);
      setWishlist((prev) => (saved ? prev.filter((slug) => slug !== book.slug) : [...prev, book.slug]));
      showToast(
        saved ? `Removed “${book.title}” from your wishlist.` : `Saved “${book.title}” to your wishlist.`,
        saved ? null : { href: "/wishlist", label: "View wishlist" }
      );
    },
    [wishlist, showToast]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      ready,
      cartCount: cart.reduce((sum, line) => sum + line.qty, 0),
      qtyInCart: (slug) => cart.find((line) => line.slug === slug)?.qty ?? 0,
      isSaved: (slug) => wishlist.includes(slug),
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      showToast,
    }),
    [cart, wishlist, ready, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, showToast]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast" key={toast.id}>
            <span>{toast.message}</span>
            {toast.link && (
              <Link href={toast.link.href} onClick={() => setToast(null)}>
                {toast.link.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside <StoreProvider>");
  return context;
}

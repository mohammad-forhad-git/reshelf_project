"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import BookCover from "@/components/BookCover";
import Quantity from "@/components/Quantity";
import { ConditionLabel } from "@/components/BookBits";
import { getBook } from "@/lib/books";
import { amountUntilFreeDelivery, calculateTotals, lowestDeliveryFee } from "@/lib/pricing";
import { formatPrice, plural } from "@/lib/format";
import { site } from "@/lib/site";
import { BagIcon, TrashIcon } from "@/components/Icons";

export default function CartView() {
  const { cart, ready, updateQty, removeFromCart } = useStore();
  const [removedTitles, setRemovedTitles] = useState([]);

  const lines = cart.map((line) => ({ ...line, book: getBook(line.slug) }));
  const available = lines
    .filter((line) => line.book && line.book.stock > 0)
    .map((line) => ({ ...line, qty: Math.min(line.qty, line.book.stock), price: line.book.price }));
  const unavailableSlugs = lines
    .filter((line) => !line.book || line.book.stock <= 0)
    .map((line) => line.slug)
    .join(",");

  // Books that sold out (or were removed from the catalog) leave the cart
  useEffect(() => {
    if (!ready || !unavailableSlugs) return;
    const slugs = unavailableSlugs.split(",");
    setRemovedTitles(slugs.map((slug) => getBook(slug)?.title ?? "A book that's no longer listed"));
    slugs.forEach((slug) => removeFromCart(slug));
  }, [ready, unavailableSlugs, removeFromCart]);

  if (!ready) return <p className="loading">Loading your cart…</p>;

  const totals = calculateTotals(available, null);
  const untilFree = amountUntilFreeDelivery(totals.subtotal);

  if (available.length === 0) {
    return (
      <div className="empty">
        <BagIcon size={48} />
        <h2>Your cart is empty</h2>
        {removedTitles.length > 0 && (
          <p className="alert alert--info">{removedTitles.join(", ")} sold out and left your cart.</p>
        )}
        <p>Find your next book in the shop. Every copy is checked and graded.</p>
        <div className="empty__actions">
          <Link href="/books" className="btn btn--primary">
            Browse books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section aria-label="Books in your cart">
        {removedTitles.length > 0 && (
          <p className="alert alert--info">{removedTitles.join(", ")} sold out and left your cart.</p>
        )}
        <ul className="cart-list">
          {available.map(({ slug, qty, book }) => (
            <li className="cart-item" key={slug}>
              <Link href={`/books/${slug}`} className="cart-item__cover" tabIndex={-1} aria-hidden="true">
                <BookCover book={book} />
              </Link>
              <div className="cart-item__info">
                <h3>
                  <Link href={`/books/${slug}`}>{book.title}</Link>
                </h3>
                <p className="cart-item__author">{book.author}</p>
                <ConditionLabel id={book.condition} />
                <div className="cart-item__controls">
                  {book.stock > 1 ? (
                    <Quantity
                      value={qty}
                      max={book.stock}
                      onChange={(value) => updateQty(slug, value, book.stock)}
                      label={`Quantity of ${book.title}`}
                    />
                  ) : (
                    <span className="cart-item__single">1 copy</span>
                  )}
                  <button type="button" className="text-button" onClick={() => removeFromCart(slug)}>
                    <TrashIcon size={18} />
                    Remove
                  </button>
                </div>
              </div>
              <p className="cart-item__price">{formatPrice(book.price * qty)}</p>
            </li>
          ))}
        </ul>
        <Link href="/books" className="link-quiet">
          Continue shopping
        </Link>
      </section>

      <aside className="summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div className="summary__row summary__total">
          <span>Subtotal ({plural(totals.itemCount, "book")})</span>
          <span>{formatPrice(totals.subtotal)}</span>
        </div>
        <div className="summary__row">
          <span>Delivery</span>
          <span>{totals.freeDelivery ? "Free" : `From ${formatPrice(lowestDeliveryFee())}`}</span>
        </div>
        {untilFree !== null && (
          <div className="free-delivery">
            {untilFree > 0 ? (
              <p>
                Add {formatPrice(untilFree)} more for free delivery.
              </p>
            ) : (
              <p>Your order ships free.</p>
            )}
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${Math.min(100, (totals.subtotal / site.delivery.freeOver) * 100)}%` }} />
            </div>
          </div>
        )}
        {!totals.freeDelivery && (
          <p className="summary__note">The delivery charge is added at checkout, based on your address.</p>
        )}
        <Link href="/checkout" className="btn btn--primary btn--block">
          Go to checkout
        </Link>
        <p className="summary__note">
          {site.payments.map((payment) => payment.label).join(" or ")}. No account needed.
        </p>
      </aside>
      <p className="visually-hidden" aria-live="polite">
        {plural(totals.itemCount, "book")} in your cart
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import Quantity from "@/components/Quantity";
import WishlistButton from "@/components/WishlistButton";
import { CheckIcon } from "@/components/Icons";

// Quantity, "Add to cart" and "Buy now" on a book's page.
export default function BuyBox({ slug, title, stock }) {
  const router = useRouter();
  const { addToCart, qtyInCart, ready } = useStore();
  const [qty, setQty] = useState(1);

  const inCart = ready ? qtyInCart(slug) : 0;
  const remaining = Math.max(0, stock - inCart);
  const chosen = Math.min(Math.max(1, qty), Math.max(1, remaining));
  const book = { slug, title, stock };

  if (stock <= 0) {
    return (
      <div className="buy-box">
        <p className="buy-box__soldout">
          This book has sold out.{" "}
          <Link href={`/contact?topic=request&book=${encodeURIComponent(title)}`}>Ask us to find another copy</Link>
        </p>
        <WishlistButton slug={slug} title={title} withLabel />
      </div>
    );
  }

  return (
    <div className="buy-box">
      {remaining > 0 ? (
        <div className="buy-box__actions">
          {remaining > 1 && <Quantity value={chosen} max={remaining} onChange={setQty} />}
          <button type="button" className="btn btn--primary" onClick={() => addToCart(book, chosen)}>
            Add to cart
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              addToCart(book, chosen, { silent: true });
              router.push("/checkout");
            }}
          >
            Buy now
          </button>
        </div>
      ) : (
        <div className="buy-box__actions">
          <Link href="/cart" className="btn btn--primary">
            <CheckIcon size={18} />
            View cart
          </Link>
          <p className="buy-box__note">{stock > 1 ? "Every copy is in your cart." : "This copy is in your cart."}</p>
        </div>
      )}
      {inCart > 0 && remaining > 0 && (
        <p className="buy-box__note">
          You have {inCart} in your <Link href="/cart">cart</Link>.
        </p>
      )}
      <WishlistButton slug={slug} title={title} withLabel />
    </div>
  );
}

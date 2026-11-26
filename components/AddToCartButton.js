"use client";

import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { CheckIcon } from "@/components/Icons";

export default function AddToCartButton({ slug, title, stock }) {
  const { addToCart, qtyInCart, ready } = useStore();

  if (stock <= 0) {
    return (
      <button type="button" className="btn btn--small btn--block btn--soldout" disabled>
        Sold out
      </button>
    );
  }

  if (ready && qtyInCart(slug) > 0) {
    return (
      <Link href="/cart" className="btn btn--small btn--block btn--done">
        <CheckIcon size={18} />
        In your cart
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="btn btn--small btn--block btn--outline"
      onClick={() => addToCart({ slug, title, stock })}
    >
      Add to cart
    </button>
  );
}

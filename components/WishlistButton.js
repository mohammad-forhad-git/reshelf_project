"use client";

import { useStore } from "@/components/StoreProvider";
import { HeartIcon } from "@/components/Icons";

export default function WishlistButton({ slug, title, withLabel = false, className = "" }) {
  const { isSaved, toggleWishlist, ready } = useStore();
  const saved = ready && isSaved(slug);

  return (
    <button
      type="button"
      className={`wish-button${saved ? " is-saved" : ""}${withLabel ? " wish-button--label" : ""} ${className}`}
      aria-pressed={saved}
      aria-label={withLabel ? undefined : `Save ${title} to your wishlist`}
      onClick={() => toggleWishlist({ slug, title })}
    >
      <HeartIcon filled={saved} size={20} />
      {withLabel && <span>{saved ? "Saved to wishlist" : "Save to wishlist"}</span>}
    </button>
  );
}

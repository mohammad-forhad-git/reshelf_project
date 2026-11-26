"use client";

import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import BookCard from "@/components/BookCard";
import { getBook, toCardData } from "@/lib/books";
import { HeartIcon } from "@/components/Icons";

export default function WishlistView() {
  const { wishlist, ready } = useStore();

  if (!ready) return <p className="loading">Loading your wishlist…</p>;

  const saved = wishlist.map(getBook).filter(Boolean).map(toCardData);

  if (saved.length === 0) {
    return (
      <div className="empty">
        <HeartIcon size={48} />
        <h2>Nothing saved yet</h2>
        <p>Tap the heart on any book to keep it here for later.</p>
        <div className="empty__actions">
          <Link href="/books" className="btn btn--primary">
            Browse books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {saved.map((book) => (
        <BookCard key={book.slug} book={book} />
      ))}
    </div>
  );
}

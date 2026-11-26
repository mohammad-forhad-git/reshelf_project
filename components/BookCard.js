import Link from "next/link";
import BookCover from "@/components/BookCover";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";
import { ConditionLabel, Price } from "@/components/BookBits";

export default function BookCard({ book }) {
  const href = `/books/${book.slug}`;
  const soldOut = book.stock <= 0;

  return (
    <article className={`book-card${soldOut ? " is-sold-out" : ""}`}>
      {/* The title link below is the main link; the cover is a bigger tap target */}
      <Link href={href} className="book-card__cover" tabIndex={-1} aria-hidden="true">
        <BookCover book={book} />
        {soldOut && <span className="book-card__flag">Sold out</span>}
      </Link>

      <div className="book-card__body">
        <h3 className="book-card__title">
          <Link href={href}>{book.title}</Link>
        </h3>
        <p className="book-card__author">{book.author}</p>
        <ConditionLabel id={book.condition} />
        <div className="book-card__foot">
          <div className="book-card__price">
            <Price price={book.price} originalPrice={book.originalPrice} />
            <WishlistButton slug={book.slug} title={book.title} />
          </div>
          <AddToCartButton slug={book.slug} title={book.title} stock={book.stock} />
        </div>
      </div>
    </article>
  );
}

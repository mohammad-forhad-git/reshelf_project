import Link from "next/link";
import { spineDesign } from "@/lib/covers";
import { formatPrice } from "@/lib/format";

// The bookshelf on the home page. Every spine is a real book from the
// catalog and links to it; colours match the book's cover.
export default function Shelf({ books, total }) {
  return (
    <div className="shelf">
      <ul className="shelf__row" aria-label="Books on the shelf">
        {books.map((book, index) => {
          const spine = spineDesign(book);
          return (
            <li
              key={book.slug}
              style={{
                "--spine-bg": spine.bg,
                "--spine-fg": spine.fg,
                "--spine-w": `${spine.width}px`,
                "--spine-h": `${spine.height}px`,
                "--i": index,
              }}
            >
              <Link href={`/books/${book.slug}`} className="spine" title={`${book.title} by ${book.author}`}>
                <span className="spine__title" aria-hidden="true">
                  {book.titleBn || book.title}
                </span>
                <span className="visually-hidden">
                  {book.title} by {book.author}, {formatPrice(book.price)}
                </span>
              </Link>
            </li>
          );
        })}
        <li className="shelf__more" style={{ "--i": books.length }}>
          <Link href="/books" className="spine spine--more">
            <span className="spine__title">See all {total} books</span>
          </Link>
        </li>
      </ul>
      <div className="shelf__ledge" aria-hidden="true" />
    </div>
  );
}

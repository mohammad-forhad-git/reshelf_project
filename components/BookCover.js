import { coverDesign } from "@/lib/covers";

// Shows the book's photo if it has one; otherwise draws a cover.
export default function BookCover({ book, priority = false }) {
  if (book.image) {
    return (
      <div className="cover cover--photo">
        {/* A plain <img> works with any image link, no extra setup needed */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={book.image}
          alt={`Cover of ${book.title}`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }

  const design = coverDesign(book);
  const title = book.titleBn || book.title;
  return (
    <div
      className={`cover cover--${design.layout}`}
      style={{ "--cover-bg": design.bg, "--cover-fg": design.fg, "--title-size": titleSize(title) }}
      aria-hidden="true"
    >
      <div className="cover__inner">
        <p className="cover__title">{title}</p>
        <p className="cover__author">{book.authorBn || book.author}</p>
      </div>
    </div>
  );
}

// Long words and long titles get a smaller size so they fit the cover
function titleSize(title) {
  const longestWord = Math.max(...title.split(/\s+/).map((word) => word.length));
  if (longestWord >= 12 || title.length > 42) return "8.6cqi";
  if (longestWord >= 10 || title.length > 30) return "9.6cqi";
  return "11cqi";
}

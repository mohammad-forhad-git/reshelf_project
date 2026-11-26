import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookCover from "@/components/BookCover";
import BookCard from "@/components/BookCard";
import BuyBox from "@/components/BuyBox";
import { Price } from "@/components/BookBits";
import { CashIcon, LoopIcon, TruckIcon } from "@/components/Icons";
import {
  books,
  discountPercent,
  getBook,
  getCategory,
  getCondition,
  getRelatedBooks,
  toCardData,
} from "@/lib/books";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/url";

// Build a page for every book in data/books.js ahead of time
export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

// Any other address under /books/ shows the "not found" page
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const condition = getCondition(book.condition);
  const description = `${condition.label} used copy for ${formatPrice(book.price)}. ${book.description}`.slice(0, 300);
  return {
    title: `${book.title} by ${book.author}`,
    description,
    openGraph: {
      title: `${book.title} by ${book.author}`,
      description,
      type: "website",
      siteName: site.name,
      ...(book.image ? { images: [book.image] } : {}),
    },
  };
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const category = getCategory(book.category);
  const condition = getCondition(book.condition);
  const discount = discountPercent(book);
  const related = getRelatedBooks(book, 5).map(toCardData);
  const relatedSameSubject = related.length > 0 && related.every((item) => item.category === book.category);
  const soldOut = book.stock <= 0;

  // Structured data helps search engines show price and availability
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: book.author },
    inLanguage: { English: "en", Bangla: "bn" }[book.language] ?? book.language,
    bookFormat: book.format === "Hardcover" ? "https://schema.org/Hardcover" : "https://schema.org/Paperback",
    ...(book.image ? { image: new URL(book.image, getSiteUrl()).toString() } : {}),
    description: book.description,
    offers: {
      "@type": "Offer",
      price: book.price,
      priceCurrency: "BDT",
      itemCondition: "https://schema.org/UsedCondition",
      availability: soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      url: `${getSiteUrl()}/books/${book.slug}`,
    },
  };

  const details = [
    ["Author", book.author],
    ["Language", book.language],
    ["Format", book.format],
    book.edition ? ["Edition", book.edition] : null,
    ["Subject", category ? <Link href={`/books?category=${category.slug}`}>{category.name}</Link> : "Other"],
    ["Condition", condition.label],
    ["Copies available", soldOut ? "None, sold out" : book.stock],
  ].filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className="container">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/books", label: "Shop" },
            ...(category ? [{ href: `/books?category=${category.slug}`, label: category.name }] : []),
            { label: book.title },
          ]}
        />

        <article className="book-detail">
          <div className="book-detail__cover">
            <BookCover book={book} priority />
            {soldOut && <span className="book-card__flag">Sold out</span>}
          </div>

          <div className="book-detail__info">
            <h1>{book.title}</h1>
            {book.titleBn && (
              <p className="book-detail__bn" lang="bn">
                {book.titleBn}
              </p>
            )}
            <p className="book-detail__author">
              by <Link href={`/books?q=${encodeURIComponent(book.author)}`}>{book.author}</Link>
            </p>

            <div className="book-detail__price">
              <Price price={book.price} originalPrice={book.originalPrice} size="lg" />
              {discount > 0 && !soldOut && (
                <p className="saving">
                  You save {formatPrice(book.originalPrice - book.price)} ({discount}%) on the cover price
                </p>
              )}
            </div>

            <div className="book-detail__status">
              <span className={`stamp condition--${condition.id}`}>{condition.label}</span>
              {!soldOut && book.stock === 1 && <span className="scarce">Last copy</span>}
              {!soldOut && book.stock > 1 && <span className="in-stock">{book.stock} copies in stock</span>}
            </div>

            <BuyBox slug={book.slug} title={book.title} stock={book.stock} />

            <ul className="delivery-info">
              {site.delivery.zones.map((zone) => (
                <li key={zone.id}>
                  <TruckIcon size={20} />
                  <span>
                    <strong>{zone.label}:</strong> {formatPrice(zone.fee)}, {zone.time}
                  </span>
                </li>
              ))}
              <li>
                <CashIcon size={20} />
                <span>{site.payments.map((payment) => payment.label).join(" or ")}</span>
              </li>
              <li>
                <LoopIcon size={20} />
                <span>
                  Not as described? Return it within {site.returnDays} days for a full refund.
                </span>
              </li>
            </ul>
          </div>
        </article>

        <div className="book-more">
          <section aria-labelledby="about-book">
            <h2 id="about-book">About this book</h2>
            <p className="book-more__description">{book.description}</p>

            <div className="catalog-card">
              <h3>About this copy</h3>
              <p className="catalog-card__note">{book.conditionNote}</p>
              <p className="catalog-card__grade">
                <strong>{condition.label}:</strong> {condition.description}
              </p>
            </div>
          </section>

          <section aria-labelledby="book-details">
            <h2 id="book-details">Details</h2>
            <table className="details-table">
              <tbody>
                {details.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section--tint" aria-labelledby="related-title">
          <div className="container">
            <div className="section__head">
              <h2 id="related-title">
                {category && relatedSameSubject ? `More in ${category.name}` : "You might also like"}
              </h2>
              {category && (
                <Link href={`/books?category=${category.slug}`} className="link-more">
                  See all in {category.name}
                </Link>
              )}
            </div>
            <div className="book-grid">
              {related.map((item) => (
                <BookCard key={item.slug} book={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

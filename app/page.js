import Link from "next/link";
import Shelf from "@/components/Shelf";
import BookCard from "@/components/BookCard";
import { SearchForm } from "@/components/Header";
import { CashIcon, GradeIcon, TagIcon, TruckIcon } from "@/components/Icons";
import {
  books,
  categories,
  conditions,
  countByCategory,
  getNewArrivals,
  getShelfBooks,
  toCardData,
} from "@/lib/books";
import { formatPrice, plural } from "@/lib/format";
import { site } from "@/lib/site";

export default function HomePage() {
  const shelfBooks = getShelfBooks(22);
  const newBooks = getNewArrivals(10).map(toCardData);
  const counts = countByCategory();
  const [firstZone] = site.delivery.zones;

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__text">
            <h1>
              <span>Buy used books for less.</span> <span>Sell the ones you&rsquo;ve finished.</span>
            </h1>
            <p className="hero__lead">
              Textbooks, novels and Bangla classics, each copy checked page by page and graded honestly. Pay in cash
              when your books arrive.
            </p>
            <SearchForm large className="hero__search" />
            <p className="hero__try">
              Try <Link href="/books?q=atomic+habits">Atomic Habits</Link>,{" "}
              <Link href="/books?q=humayun">Humayun Ahmed</Link> or{" "}
              <Link href="/books?category=academic">textbooks</Link>
            </p>
          </div>

          <Shelf books={shelfBooks} total={books.length} />

          <ul className="hero__facts">
            <li>
              <CashIcon />
              Cash on delivery across Bangladesh
            </li>
            <li>
              <TruckIcon />
              {firstZone.label}: {firstZone.time}, {formatPrice(firstZone.fee)}
            </li>
            <li>
              <GradeIcon />
              Every copy graded for condition
            </li>
            {site.delivery.freeOver > 0 && (
              <li>
                <TagIcon />
                Free delivery over {formatPrice(site.delivery.freeOver)}
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="subjects-title">
        <div className="container">
          <div className="section__head">
            <h2 id="subjects-title">Browse by subject</h2>
          </div>
          <ul className="contents">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/books?category=${category.slug}`}>
                  <span className="contents__name">{category.name}</span>
                  <span className="contents__dots" aria-hidden="true" />
                  <span className="contents__count">{plural(counts[category.slug] ?? 0, "book")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="new-title">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 id="new-title">New on the shelf</h2>
              <p>The latest copies we&rsquo;ve checked and listed.</p>
            </div>
            <Link href="/books" className="link-more">
              See all books
            </Link>
          </div>
          <div className="book-grid">
            {newBooks.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section__head">
            <h2 id="how-title">How it works</h2>
          </div>
          <div className="how">
            <div>
              <h3 className="how__title">Buying a book</h3>
              <ol className="steps">
                <li>
                  <h4>Find your book</h4>
                  <p>Search or browse by subject. Each listing shows the copy&rsquo;s condition and price.</p>
                </li>
                <li>
                  <h4>Place your order</h4>
                  <p>Check out in a minute. No account or card needed.</p>
                </li>
                <li>
                  <h4>Pay when it arrives</h4>
                  <p>We call to confirm, then deliver. Pay in cash, or by bKash or Nagad.</p>
                </li>
              </ol>
            </div>
            <div>
              <h3 className="how__title">Selling your books</h3>
              <ol className="steps">
                <li>
                  <h4>Send us your list</h4>
                  <p>Tell us the titles and their condition with the sell form.</p>
                </li>
                <li>
                  <h4>Get an offer</h4>
                  <p>We reply with a price within one working day.</p>
                </li>
                <li>
                  <h4>Get paid</h4>
                  <p>We collect the books from your home in Dhaka and pay you in cash or by bKash.</p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="grades-title">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 id="grades-title">What our condition grades mean</h2>
              <p>We check every page before a book is listed. Each listing also notes anything specific to that copy.</p>
            </div>
          </div>
          <ol className="grades">
            {conditions.map((condition) => (
              <li key={condition.id} className={`grade condition--${condition.id}`}>
                <h3>{condition.label}</h3>
                <p className="grade__summary">{condition.summary}</p>
                <p>{condition.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="sell-title">
        <div className="container">
          <div className="notebook sell-band">
            <div className="sell-band__text">
              <h2 id="sell-title">Have books you&rsquo;ve finished? Sell them to us.</h2>
              <p>
                Send us a list of titles. We&rsquo;ll reply with an offer within one working day and collect the books
                from your door.
              </p>
            </div>
            <Link href="/sell" className="btn btn--primary btn--large">
              Get an offer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

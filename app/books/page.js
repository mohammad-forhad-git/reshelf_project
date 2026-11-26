import { Suspense } from "react";
import BookBrowser from "@/components/BookBrowser";
import { books, categories, conditions, getCategory, toCardData } from "@/lib/books";

// The title changes with the chosen subject, e.g. "Fiction | ReShelf"
export async function generateMetadata({ searchParams }) {
  const { category, q } = await searchParams;
  const subject = getCategory(typeof category === "string" ? category : "");
  if (subject) {
    return { title: `${subject.name}: used books`, description: subject.description };
  }
  if (typeof q === "string" && q.trim()) {
    return { title: `Search: ${q.trim().slice(0, 60)}` };
  }
  return {
    title: "Shop used books",
    description: "Browse checked and graded used books: textbooks, novels, Bangla literature and more.",
  };
}

export default function BooksPage() {
  const cardBooks = books.map(toCardData);
  const languages = [...new Set(books.map((book) => book.language))].sort();
  const priceCeiling = Math.ceil(Math.max(...books.map((book) => book.price)) / 100) * 100;

  return (
    <Suspense fallback={<p className="loading container">Loading books…</p>}>
      <BookBrowser
        books={cardBooks}
        categories={categories}
        conditions={conditions}
        languages={languages}
        priceCeiling={priceCeiling}
      />
    </Suspense>
  );
}

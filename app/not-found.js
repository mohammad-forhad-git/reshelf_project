import Link from "next/link";
import { SearchForm } from "@/components/Header";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty empty--page">
        <p className="empty__code">404</p>
        <h1>This page isn&rsquo;t on our shelves</h1>
        <p>The link may be old, or the book may have been removed. Try searching instead.</p>
        <SearchForm large className="empty__search" />
        <div className="empty__actions">
          <Link href="/books" className="btn btn--secondary">
            Browse all books
          </Link>
          <Link href="/" className="btn btn--secondary">
            Go to the home page
          </Link>
        </div>
      </div>
    </div>
  );
}

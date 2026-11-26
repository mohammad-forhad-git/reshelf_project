"use client";

import Link from "next/link";

// Shown if something on a page breaks unexpectedly
export default function ErrorPage({ reset }) {
  return (
    <div className="container">
      <div className="empty empty--page">
        <h1>This page didn&rsquo;t load properly</h1>
        <p>Try again. If it keeps happening, go back to the shop and try another page.</p>
        <div className="empty__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => (typeof reset === "function" ? reset() : window.location.reload())}
          >
            Try again
          </button>
          <Link href="/books" className="btn btn--secondary">
            Go to the shop
          </Link>
        </div>
      </div>
    </div>
  );
}

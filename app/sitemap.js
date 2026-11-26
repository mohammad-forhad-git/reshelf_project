import { books } from "@/lib/books";
import { getSiteUrl } from "@/lib/url";

// Served at /sitemap.xml so search engines can find every page
export default function sitemap() {
  const base = getSiteUrl();
  const now = new Date();

  const pages = ["", "/books", "/sell", "/about", "/faq", "/contact", "/policies"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/books" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.6,
  }));

  const bookPages = books.map((book) => ({
    url: `${base}/books/${book.slug}`,
    lastModified: new Date(book.addedOn),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...pages, ...bookPages];
}

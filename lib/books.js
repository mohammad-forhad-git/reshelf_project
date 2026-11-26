import { books } from "@/data/books";
import { categories } from "@/data/categories";
import { conditions } from "@/data/conditions";

export { books, categories, conditions };

export function getBook(slug) {
  return books.find((book) => book.slug === slug) ?? null;
}

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug) ?? null;
}

export function getCondition(id) {
  return conditions.find((condition) => condition.id === id) ?? conditions[conditions.length - 1];
}

export function isInStock(book) {
  return book.stock > 0;
}

// Percentage saved against the original price, e.g. 49
export function discountPercent(book) {
  if (!book.originalPrice || book.originalPrice <= book.price) return 0;
  return Math.round((1 - book.price / book.originalPrice) * 100);
}

const byNewest = (a, b) => (a.addedOn < b.addedOn ? 1 : a.addedOn > b.addedOn ? -1 : 0);

export function getNewArrivals(limit = 10) {
  return books.filter(isInStock).sort(byNewest).slice(0, limit);
}

// Books for the home page shelf: featured first, then the newest
export function getShelfBooks(limit = 24) {
  const available = books.filter(isInStock).sort(byNewest);
  const featured = available.filter((book) => book.featured);
  const rest = available.filter((book) => !book.featured);
  return [...featured, ...rest].slice(0, limit);
}

// Same subject first, then the newest books from other subjects
export function getRelatedBooks(book, limit = 5) {
  const others = books.filter((b) => b.slug !== book.slug && isInStock(b));
  const sameSubject = others.filter((b) => b.category === book.category);
  const elsewhere = others.filter((b) => b.category !== book.category).sort(byNewest);
  return [...sameSubject, ...elsewhere].slice(0, limit);
}

export function countByCategory() {
  const counts = {};
  for (const book of books) counts[book.category] = (counts[book.category] || 0) + 1;
  return counts;
}

// Only the fields a book card needs (keeps pages light)
export function toCardData(book) {
  const {
    slug, title, titleBn, author, authorBn, category, price, originalPrice,
    condition, language, edition, stock, image, addedOn, coverColor,
  } = book;
  return {
    slug, title, titleBn, author, authorBn, category, price, originalPrice,
    condition, language, edition, stock, image, addedOn, coverColor,
  };
}

/* ------------------------------------------------------------------ */
/*  Search, filter and sort (used by the shop page)                    */
/* ------------------------------------------------------------------ */

export const sortOptions = [
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "discount", label: "Biggest saving" },
  { id: "title", label: "Title: A to Z" },
];

const sorters = {
  newest: byNewest,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  discount: (a, b) => discountPercent(b) - discountPercent(a),
  title: (a, b) => a.title.localeCompare(b.title, "en"),
};

function normalise(text) {
  return String(text ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");
}

function searchableText(book) {
  return normalise(
    [
      book.title,
      book.titleBn,
      book.author,
      book.authorBn,
      book.edition,
      book.language,
      getCategory(book.category)?.name,
    ]
      .filter(Boolean)
      .join(" ")
  );
}

// Reads the shop filters from the address bar, e.g. ?q=physics&sort=price-asc
export function parseFilters(searchParams) {
  return {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    conditions: (searchParams.get("condition") ?? "").split(",").filter(Boolean),
    language: searchParams.get("language") ?? "",
    maxPrice: Number(searchParams.get("max")) || 0,
    inStock: searchParams.get("stock") === "1",
    sort: searchParams.get("sort") ?? "newest",
  };
}

export function filterBooks(list, filters = {}) {
  const words = normalise(filters.q).split(/\s+/).filter(Boolean);

  const matches = list.filter((book) => {
    if (filters.category && book.category !== filters.category) return false;
    if (filters.conditions?.length && !filters.conditions.includes(book.condition)) return false;
    if (filters.language && book.language !== filters.language) return false;
    if (filters.maxPrice && book.price > filters.maxPrice) return false;
    if (filters.inStock && !isInStock(book)) return false;
    if (words.length) {
      const text = searchableText(book);
      if (!words.every((word) => text.includes(word))) return false;
    }
    return true;
  });

  const sorter = sorters[filters.sort] ?? sorters.newest;
  // Sold-out books always go to the end
  return [...matches].sort((a, b) => isInStock(b) - isInStock(a) || sorter(a, b));
}

"use client";

// The shop page: search, filters, sorting and the list of books.
// Filters are kept in the address bar (e.g. /books?category=fiction&sort=price-asc)
// so a filtered list can be bookmarked or shared.

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BookCard from "@/components/BookCard";
import { filterBooks, parseFilters, sortOptions } from "@/lib/books";
import { formatPrice, plural } from "@/lib/format";
import { CloseIcon, FilterIcon, SearchIcon } from "@/components/Icons";

const PAGE_SIZE = 20;

export default function BookBrowser({ books, categories, conditions, languages, priceCeiling }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  const filters = useMemo(() => parseFilters(new URLSearchParams(paramsKey)), [paramsKey]);
  const results = useMemo(() => filterBooks(books, filters), [books, filters]);

  // Update the address bar without reloading the page
  const setParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(window.location.search);
      for (const [key, value] of Object.entries(updates)) {
        if (value === "" || value === null || value === undefined || value === false) params.delete(key);
        else params.set(key, String(value));
      }
      const query = params.toString();
      window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
    },
    [pathname]
  );

  // Search box: typing feels instant; the address bar updates after a short pause
  const [text, setText] = useState(filters.q);
  const lastSent = useRef(filters.q);

  useEffect(() => {
    // The search changed from outside this box (e.g. the header search)
    if (filters.q !== lastSent.current) {
      lastSent.current = filters.q;
      setText(filters.q);
    }
  }, [filters.q]);

  useEffect(() => {
    if (text === lastSent.current) return;
    const timer = setTimeout(() => {
      lastSent.current = text;
      setParams({ q: text });
    }, 300);
    return () => clearTimeout(timer);
  }, [text, setParams]);

  // "Show more" paging, reset whenever the filters change
  const [visible, setVisible] = useState(PAGE_SIZE);
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [paramsKey]);

  const [panelOpen, setPanelOpen] = useState(false);

  const countFor = useMemo(() => {
    const counts = {};
    for (const book of books) counts[book.category] = (counts[book.category] || 0) + 1;
    return counts;
  }, [books]);

  const category = categories.find((c) => c.slug === filters.category);
  const maxPrice = filters.maxPrice && filters.maxPrice < priceCeiling ? filters.maxPrice : priceCeiling;

  function toggleCondition(id) {
    const chosen = new Set(filters.conditions);
    if (chosen.has(id)) chosen.delete(id);
    else chosen.add(id);
    setParams({ condition: [...chosen].join(",") });
  }

  function clearAll() {
    lastSent.current = "";
    setText("");
    window.history.replaceState(null, "", pathname);
  }

  // Active filters, shown as removable chips above the results
  const chips = [];
  if (filters.q) chips.push({ key: "q", label: `“${filters.q}”`, clear: () => { lastSent.current = ""; setText(""); setParams({ q: "" }); } });
  if (category) chips.push({ key: "category", label: category.name, clear: () => setParams({ category: "" }) });
  for (const id of filters.conditions) {
    const condition = conditions.find((c) => c.id === id);
    if (condition) chips.push({ key: `c-${id}`, label: condition.label, clear: () => toggleCondition(id) });
  }
  if (filters.language) chips.push({ key: "language", label: filters.language, clear: () => setParams({ language: "" }) });
  if (filters.maxPrice && filters.maxPrice < priceCeiling) {
    chips.push({ key: "max", label: `Up to ${formatPrice(filters.maxPrice)}`, clear: () => setParams({ max: "" }) });
  }
  if (filters.inStock) chips.push({ key: "stock", label: "In stock", clear: () => setParams({ stock: "" }) });

  const heading = category ? category.name : filters.q ? `Results for “${filters.q}”` : "Shop used books";
  const intro = category
    ? category.description
    : "Every copy is checked page by page and graded before it's listed, so you know exactly what you're getting.";

  return (
    <div className="container">
      <header className="page-head">
        <h1>{heading}</h1>
        <p>{intro}</p>
      </header>

      <div className="shop">
        <aside id="shop-filters" className={`filters${panelOpen ? " is-open" : ""}`} aria-label="Filters">
          <div className="filters__head">
            <h2>Filters</h2>
            <button type="button" className="icon-button" onClick={() => setPanelOpen(false)}>
              <CloseIcon />
              <span className="visually-hidden">Close filters</span>
            </button>
          </div>
          <fieldset className="filter-group">
            <legend>Subject</legend>
            <label className="option">
              <input type="radio" name="category" checked={!filters.category} onChange={() => setParams({ category: "" })} />
              <span>All subjects</span>
              <span className="option__count">{books.length}</span>
            </label>
            {categories.map((c) => (
              <label className="option" key={c.slug}>
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === c.slug}
                  onChange={() => setParams({ category: c.slug })}
                />
                <span>{c.name}</span>
                <span className="option__count">{countFor[c.slug] ?? 0}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend>Condition</legend>
            {conditions.map((c) => (
              <label className="option" key={c.id}>
                <input type="checkbox" checked={filters.conditions.includes(c.id)} onChange={() => toggleCondition(c.id)} />
                <span>{c.label}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend>Language</legend>
            <label className="option">
              <input type="radio" name="language" checked={!filters.language} onChange={() => setParams({ language: "" })} />
              <span>Any language</span>
            </label>
            {languages.map((language) => (
              <label className="option" key={language}>
                <input
                  type="radio"
                  name="language"
                  checked={filters.language === language}
                  onChange={() => setParams({ language })}
                />
                <span>{language}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend>Price</legend>
            <label className="range">
              <span className="range__value">
                {maxPrice >= priceCeiling ? "Any price" : `Up to ${formatPrice(maxPrice)}`}
              </span>
              <input
                type="range"
                min={100}
                max={priceCeiling}
                step={50}
                value={maxPrice}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  setParams({ max: value >= priceCeiling ? "" : value });
                }}
                aria-label="Highest price"
              />
            </label>
          </fieldset>

          <fieldset className="filter-group">
            <legend className="visually-hidden">Availability</legend>
            <label className="option">
              <input type="checkbox" checked={filters.inStock} onChange={() => setParams({ stock: filters.inStock ? "" : "1" })} />
              <span>Hide sold-out books</span>
            </label>
          </fieldset>

          <button type="button" className="btn btn--primary btn--block filters__done" onClick={() => setPanelOpen(false)}>
            Show {plural(results.length, "book")}
          </button>
        </aside>

        <section className="shop-results" aria-label="Books">
          <div className="shop-toolbar">
            <div className="search-form shop-search">
              <label htmlFor="shop-search" className="visually-hidden">
                Search books
              </label>
              <SearchIcon size={20} className="shop-search__icon" />
              <input
                id="shop-search"
                type="search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Search by title, author or subject"
                autoComplete="off"
              />
            </div>
            <button
              type="button"
              className="btn btn--secondary filters-toggle"
              aria-expanded={panelOpen}
              aria-controls="shop-filters"
              onClick={() => setPanelOpen((open) => !open)}
            >
              <FilterIcon size={20} />
              Filters{chips.length ? ` (${chips.length})` : ""}
            </button>
            <label className="sort">
              <span className="visually-hidden">Sort books</span>
              <select value={filters.sort} onChange={(event) => setParams({ sort: event.target.value === "newest" ? "" : event.target.value })}>
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="shop-summary">
            <p aria-live="polite">{plural(results.length, "book")}</p>
            {chips.length > 0 && (
              <ul className="chips">
                {chips.map((chip) => (
                  <li key={chip.key}>
                    <button type="button" className="chip" onClick={chip.clear}>
                      {chip.label}
                      <CloseIcon size={14} />
                      <span className="visually-hidden">Remove filter</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" className="chip chip--clear" onClick={clearAll}>
                    Clear all
                  </button>
                </li>
              </ul>
            )}
          </div>

          {results.length > 0 ? (
            <>
              <div className="book-grid book-grid--shop">
                {results.slice(0, visible).map((book) => (
                  <BookCard key={book.slug} book={book} />
                ))}
              </div>
              {visible < results.length && (
                <div className="show-more">
                  <button type="button" className="btn btn--secondary" onClick={() => setVisible((n) => n + PAGE_SIZE)}>
                    Show more books
                  </button>
                  <p>
                    Showing {visible} of {results.length}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="empty">
              <h2>No books match these filters</h2>
              <p>Try fewer filters or a different search. If we don&rsquo;t have the book yet, we can look for it.</p>
              <div className="empty__actions">
                <button type="button" className="btn btn--primary" onClick={clearAll}>
                  Clear filters
                </button>
                <Link
                  href={`/contact?topic=request${filters.q ? `&book=${encodeURIComponent(filters.q)}` : ""}`}
                  className="btn btn--secondary"
                >
                  Request a book
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

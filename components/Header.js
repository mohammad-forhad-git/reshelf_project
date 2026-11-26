"use client";

import Link from "next/link";
import Form from "next/form";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { site } from "@/lib/site";
import { telHref } from "@/lib/format";
import { BagIcon, CloseIcon, HeartIcon, LogoMark, MenuIcon, PhoneIcon, SearchIcon } from "@/components/Icons";

const links = [
  { href: "/books", label: "Shop" },
  { href: "/sell", label: "Sell your books" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "Help" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, ready } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after moving to another page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // While the menu is open: Escape closes it and the page behind can't scroll
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isCurrent = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const savedCount = ready ? wishlist.length : 0;
  const bagCount = ready ? cartCount : 0;
  const tel = telHref(site.contact.phone);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__bar">
          <Link href="/" className="logo">
            <LogoMark />
            <span>{site.name}</span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>

          <SearchForm className="header-search" />

          <div className="header-actions">
            <Link href="/wishlist" className="icon-button" aria-label={savedCount ? `Wishlist, ${savedCount} saved` : "Wishlist"}>
              <HeartIcon />
              {savedCount > 0 && <span className="count-badge">{savedCount}</span>}
            </Link>
            <Link href="/cart" className="icon-button" aria-label={bagCount ? `Cart, ${bagCount} in cart` : "Cart"}>
              <BagIcon />
              {bagCount > 0 && <span className="count-badge">{bagCount}</span>}
            </Link>
            <button
              type="button"
              className="icon-button menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
              <span className="visually-hidden">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Kept outside <header>: its blur effect would otherwise trap this fixed panel inside the header */}
      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__backdrop" onClick={() => setMenuOpen(false)} />
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <span className="logo">
                <LogoMark />
                <span>{site.name}</span>
              </span>
              <button type="button" className="icon-button" onClick={() => setMenuOpen(false)} autoFocus>
                <CloseIcon />
                <span className="visually-hidden">Close menu</span>
              </button>
            </div>
            <SearchForm />
            <nav className="mobile-menu__nav" aria-label="Mobile">
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
                Home
              </Link>
              {links.map((link) => (
                <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>
                  {link.label}
                </Link>
              ))}
              <Link href="/wishlist">Wishlist</Link>
            </nav>
            {tel && (
              <a className="mobile-menu__call" href={tel}>
                <PhoneIcon size={20} />
                {site.contact.phone}
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// The search box. It sends people to the shop page: /books?q=...
export function SearchForm({ className = "", large = false }) {
  const id = useId();
  return (
    <Form action="/books" className={`search-form${large ? " search-form--large" : ""} ${className}`} role="search">
      <label htmlFor={id} className="visually-hidden">
        Search books
      </label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder={large ? "Title, author or subject" : "Search by title, author or subject"}
        autoComplete="off"
      />
      {large ? (
        <button type="submit" className="btn btn--primary">
          Search
        </button>
      ) : (
        <button type="submit" className="search-form__icon" aria-label="Search">
          <SearchIcon size={20} />
        </button>
      )}
    </Form>
  );
}

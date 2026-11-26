"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import BookCover from "@/components/BookCover";
import Field, { inputProps, SpamTrap } from "@/components/Field";
import { getBook } from "@/lib/books";
import { calculateTotals } from "@/lib/pricing";
import { validateCheckout } from "@/lib/validation";
import { formatPrice } from "@/lib/format";
import { KEYS, readJSON, saveOrder, writeJSON } from "@/lib/storage";
import { site } from "@/lib/site";

const FIELD_ORDER = ["name", "phone", "email", "address", "city", "zone", "payment"];

export default function CheckoutForm() {
  const router = useRouter();
  const { cart, ready, clearCart } = useStore();
  const formRef = useRef(null);
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    zone: site.delivery.zones[0].id,
    payment: site.payments[0].id,
    note: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | placed
  const [serverError, setServerError] = useState("");

  // Fill in the details saved from this customer's last order
  useEffect(() => {
    const saved = readJSON(KEYS.customer, null);
    if (saved && typeof saved === "object") {
      setValues((current) => ({
        ...current,
        name: saved.name ?? "",
        phone: saved.phone ?? "",
        email: saved.email ?? "",
        address: saved.address ?? "",
        city: saved.city ?? "",
        zone: site.delivery.zones.some((z) => z.id === saved.zone) ? saved.zone : current.zone,
      }));
    }
  }, []);

  const lines = cart
    .map((line) => ({ ...line, book: getBook(line.slug) }))
    .filter((line) => line.book && line.book.stock > 0)
    .map((line) => ({ ...line, qty: Math.min(line.qty, line.book.stock), price: line.book.price }));
  const totals = calculateTotals(lines, values.zone);

  if (!ready) return <p className="loading">Loading your cart…</p>;
  if (status === "placed") return <p className="loading">Opening your order…</p>;

  if (lines.length === 0) {
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <p>Add a book to your cart, then come back here to check out.</p>
        <div className="empty__actions">
          <Link href="/books" className="btn btn--primary">
            Browse books
          </Link>
        </div>
      </div>
    );
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  function focusFirstError(found) {
    const first = FIELD_ORDER.find((name) => found[name]);
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const spamTrap = event.currentTarget.elements.website?.value ?? "";

    const check = validateCheckout(values);
    if (!check.ok) {
      setErrors(check.errors);
      setServerError("");
      focusFirstError(check.errors);
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: check.values,
          items: lines.map((line) => ({ slug: line.slug, qty: line.qty })),
          website: spamTrap,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setErrors(data.fields ?? {});
        setServerError(data.error ?? "Your order wasn't placed. Please try again.");
        setStatus("idle");
        if (data.fields) focusFirstError(data.fields);
        return;
      }

      const { name, phone, email, address, city, zone } = check.values;
      writeJSON(KEYS.customer, { name, phone, email, address, city, zone });
      saveOrder(data.order);
      setStatus("placed");
      clearCart();
      router.push(`/order-success?id=${encodeURIComponent(data.order.id)}`);
    } catch {
      setServerError("We couldn't reach the shop. Check your internet connection and try again.");
      setStatus("idle");
    }
  }

  const sending = status === "sending";

  return (
    <form ref={formRef} className="checkout" onSubmit={handleSubmit} noValidate>
      <div className="checkout__form">
        {serverError && (
          <p className="alert alert--error" role="alert">
            {serverError}
          </p>
        )}

        <fieldset className="form-section">
          <legend>
            <span className="form-section__step">1</span> Your details
          </legend>
          <div className="field-row">
            <Field name="name" label="Full name" error={errors.name}>
              <input {...inputProps("name", errors.name)} value={values.name} onChange={handleChange} autoComplete="name" />
            </Field>
            <Field name="phone" label="Phone number" hint="We'll call this number to confirm your order." error={errors.phone}>
              <input
                {...inputProps("phone", errors.phone, true)}
                type="tel"
                value={values.phone}
                onChange={handleChange}
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
              />
            </Field>
          </div>
          <Field name="email" label="Email" optional hint="For a copy of your order details." error={errors.email}>
            <input
              {...inputProps("email", errors.email, true)}
              type="email"
              value={values.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </Field>
        </fieldset>

        <fieldset className="form-section">
          <legend>
            <span className="form-section__step">2</span> Delivery address
          </legend>
          <Field name="address" label="Address" hint="House, road, area and any landmark." error={errors.address}>
            <textarea
              {...inputProps("address", errors.address, true)}
              rows={3}
              value={values.address}
              onChange={handleChange}
              autoComplete="street-address"
            />
          </Field>
          <Field name="city" label="City or district" error={errors.city}>
            <input {...inputProps("city", errors.city)} value={values.city} onChange={handleChange} autoComplete="address-level2" />
          </Field>
          <div className="field" role="radiogroup" aria-labelledby="zone-label">
            <p id="zone-label" className="field__label">
              Delivery area
            </p>
            <div className="choices">
              {site.delivery.zones.map((zone) => (
                <label className="choice" key={zone.id}>
                  <input type="radio" name="zone" value={zone.id} checked={values.zone === zone.id} onChange={handleChange} />
                  <span className="choice__text">
                    <strong>{zone.label}</strong>
                    <span>
                      {formatPrice(zone.fee)}, {zone.time}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            {errors.zone && <p className="field__error">{errors.zone}</p>}
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>
            <span className="form-section__step">3</span> Payment
          </legend>
          <div className="choices" role="radiogroup" aria-label="Payment method">
            {site.payments.map((payment) => (
              <label className="choice" key={payment.id}>
                <input
                  type="radio"
                  name="payment"
                  value={payment.id}
                  checked={values.payment === payment.id}
                  onChange={handleChange}
                />
                <span className="choice__text">
                  <strong>{payment.label}</strong>
                  <span>{payment.note}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.payment && <p className="field__error">{errors.payment}</p>}
          <Field name="note" label="Note for us" optional hint="Delivery instructions or a question.">
            <textarea {...inputProps("note", null, true)} rows={2} value={values.note} onChange={handleChange} />
          </Field>
        </fieldset>
        <SpamTrap />
      </div>

      <aside className="summary checkout__summary" aria-label="Order summary">
        <h2>Your order</h2>
        <ul className="summary__items">
          {lines.map(({ slug, qty, book }) => (
            <li key={slug}>
              <div className="summary__thumb">
                <BookCover book={book} />
              </div>
              <div>
                <p className="summary__title">{book.title}</p>
                <p className="summary__meta">
                  {qty > 1 ? `${qty} × ${formatPrice(book.price)}` : book.author}
                </p>
              </div>
              <span>{formatPrice(book.price * qty)}</span>
            </li>
          ))}
        </ul>
        <div className="summary__row">
          <span>Subtotal</span>
          <span>{formatPrice(totals.subtotal)}</span>
        </div>
        <div className="summary__row">
          <span>Delivery</span>
          <span>{totals.freeDelivery ? "Free" : formatPrice(totals.delivery)}</span>
        </div>
        <div className="summary__row summary__total">
          <span>Total</span>
          <span>{formatPrice(totals.total)}</span>
        </div>
        <button type="submit" className="btn btn--primary btn--block btn--large" disabled={sending}>
          {sending ? "Placing your order…" : "Place order"}
        </button>
        <p className="summary__note">
          We&rsquo;ll call you to confirm before we send anything. <Link href="/policies#returns">Returns policy</Link>
        </p>
      </aside>
    </form>
  );
}

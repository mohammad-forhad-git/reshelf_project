"use client";

import { useRef, useState } from "react";
import Field, { inputProps, SpamTrap } from "@/components/Field";
import { conditions } from "@/data/conditions";
import { handoverOptions, validateSellRequest } from "@/lib/validation";
import { CheckIcon, PlusIcon, TrashIcon } from "@/components/Icons";

const MAX_BOOKS = 30;

export default function SellForm() {
  const nextId = useRef(2);
  const formRef = useRef(null);
  const [seller, setSeller] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    handover: "pickup",
    expected: "",
    note: "",
  });
  const [rows, setRows] = useState([{ id: 1, title: "", author: "", condition: "good" }]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  function clearError(key) {
    if (!errors[key]) return;
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function handleSeller(event) {
    const { name, value } = event.target;
    setSeller((current) => ({ ...current, [name]: value }));
    clearError(name);
  }

  function updateRow(index, key, value) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
    clearError(`books.${index}.${key}`);
  }

  function addRow() {
    setRows((current) => [...current, { id: nextId.current++, title: "", author: "", condition: "good" }]);
    // Move focus to the new title box
    requestAnimationFrame(() => {
      const inputs = formRef.current?.querySelectorAll(".sell-book input[data-title]");
      inputs?.[inputs.length - 1]?.focus();
    });
  }

  function removeRow(index) {
    setRows((current) => current.filter((_, i) => i !== index));
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const spamTrap = event.currentTarget.elements.website?.value ?? "";

    // Ignore rows left completely empty
    const filled = rows
      .map((row, index) => ({ row, index }))
      .filter(({ row }) => row.title.trim() || row.author.trim());
    const books = filled.map(({ row }) => ({ title: row.title, author: row.author, condition: row.condition }));
    const check = validateSellRequest({ ...seller, books });

    // Error keys like "books.0.title" count only the filled rows; point them at the right row
    const toRowErrors = (found) =>
      Object.fromEntries(
        Object.entries(found).map(([key, message]) => {
          const match = key.match(/^books\.(\d+)\.(.+)$/);
          return match ? [`books.${filled[Number(match[1])]?.index ?? match[1]}.${match[2]}`, message] : [key, message];
        })
      );

    if (!check.ok) {
      setErrors(toRowErrors(check.errors));
      setServerError("");
      const first = formRef.current?.querySelector('[aria-invalid="true"]');
      first?.focus();
      // The invalid field renders on the next paint, so check again
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch("/api/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.values, website: spamTrap }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setErrors(toRowErrors(data.fields ?? {}));
        setServerError(data.error ?? "Your list wasn't sent. Please try again.");
        setStatus("idle");
        return;
      }
      setReference(data.reference);
      setStatus("sent");
      window.scrollTo({ top: formRef.current?.offsetTop ? formRef.current.offsetTop - 100 : 0, behavior: "smooth" });
    } catch {
      setServerError("We couldn't reach the shop. Check your internet connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" ref={formRef} role="status">
        <span className="success__icon">
          <CheckIcon size={30} />
        </span>
        <h2>Thanks, we&rsquo;ve got your list</h2>
        <p>
          Your reference is <strong>{reference}</strong>. We&rsquo;ll call or message you within one working day with
          an offer.
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            setRows([{ id: nextId.current++, title: "", author: "", condition: "good" }]);
            setStatus("idle");
          }}
        >
          Send another list
        </button>
      </div>
    );
  }

  const booksError = errors.books;

  return (
    <form ref={formRef} className="sell-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <p className="alert alert--error" role="alert">
          {serverError}
        </p>
      )}

      <fieldset className="form-section">
        <legend>
          <span className="form-section__step">1</span> Your books
        </legend>
        <p className="form-section__intro">One row per title. Not sure of the condition? Choose &ldquo;Not sure&rdquo;.</p>
        <ol className="sell-books">
          {rows.map((row, index) => {
            const titleError = errors[`books.${index}.title`];
            return (
              <li className="sell-book" key={row.id}>
                <div className="field">
                  <label htmlFor={`book-title-${row.id}`}>Title</label>
                  <input
                    id={`book-title-${row.id}`}
                    data-title
                    value={row.title}
                    onChange={(event) => updateRow(index, "title", event.target.value)}
                    aria-invalid={titleError ? true : undefined}
                    aria-describedby={titleError ? `book-title-${row.id}-error` : undefined}
                  />
                  {titleError && (
                    <p className="field__error" id={`book-title-${row.id}-error`}>
                      {titleError}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor={`book-author-${row.id}`}>
                    Author<span className="field__optional"> (optional)</span>
                  </label>
                  <input
                    id={`book-author-${row.id}`}
                    value={row.author}
                    onChange={(event) => updateRow(index, "author", event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor={`book-condition-${row.id}`}>Condition</label>
                  <select
                    id={`book-condition-${row.id}`}
                    value={row.condition}
                    onChange={(event) => updateRow(index, "condition", event.target.value)}
                  >
                    {conditions.map((condition) => (
                      <option key={condition.id} value={condition.id}>
                        {condition.label}
                      </option>
                    ))}
                    <option value="not-sure">Not sure</option>
                  </select>
                </div>
                {rows.length > 1 && (
                  <button type="button" className="icon-button sell-book__remove" onClick={() => removeRow(index)}>
                    <TrashIcon size={20} />
                    <span className="visually-hidden">Remove book {index + 1}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        {booksError && <p className="field__error">{booksError}</p>}
        {rows.length < MAX_BOOKS && (
          <button type="button" className="btn btn--secondary btn--small" onClick={addRow}>
            <PlusIcon size={18} />
            Add another book
          </button>
        )}
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span className="form-section__step">2</span> Your details
        </legend>
        <div className="field-row">
          <Field name="name" label="Your name" error={errors.name}>
            <input {...inputProps("name", errors.name)} value={seller.name} onChange={handleSeller} autoComplete="name" />
          </Field>
          <Field name="phone" label="Phone number" error={errors.phone}>
            <input
              {...inputProps("phone", errors.phone)}
              type="tel"
              value={seller.phone}
              onChange={handleSeller}
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
            />
          </Field>
        </div>
        <div className="field-row">
          <Field name="email" label="Email" optional error={errors.email}>
            <input {...inputProps("email", errors.email)} type="email" value={seller.email} onChange={handleSeller} autoComplete="email" />
          </Field>
          <Field name="area" label="Your area" hint="For example Mirpur, Uttara or Chattogram." error={errors.area}>
            <input {...inputProps("area", errors.area, true)} value={seller.area} onChange={handleSeller} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span className="form-section__step">3</span> Handing over the books
        </legend>
        <div className="choices choices--stack" role="radiogroup" aria-label="How you'll hand over the books">
          {handoverOptions.map((option) => (
            <label className="choice" key={option.id}>
              <input type="radio" name="handover" value={option.id} checked={seller.handover === option.id} onChange={handleSeller} />
              <span className="choice__text">
                <strong>{option.label}</strong>
                <span>{option.note}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.handover && <p className="field__error">{errors.handover}</p>}
        <div className="field-row">
          <Field name="expected" label="Price you have in mind" optional hint="For the whole list, in taka.">
            <input {...inputProps("expected", null, true)} value={seller.expected} onChange={handleSeller} inputMode="numeric" />
          </Field>
        </div>
        <Field name="note" label="Anything else?" optional>
          <textarea {...inputProps("note")} rows={3} value={seller.note} onChange={handleSeller} />
        </Field>
      </fieldset>

      <SpamTrap />
      <button type="submit" className="btn btn--primary btn--large" disabled={status === "sending"}>
        {status === "sending" ? "Sending your list…" : "Get an offer"}
      </button>
      <p className="form-footnote">Sending a list is free and doesn&rsquo;t commit you to selling.</p>
    </form>
  );
}

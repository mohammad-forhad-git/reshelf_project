"use client";

import { useEffect, useRef, useState } from "react";
import Field, { inputProps, SpamTrap } from "@/components/Field";
import { contactTopics, validateContact } from "@/lib/validation";
import { CheckIcon } from "@/components/Icons";

export default function ContactForm() {
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", topic: "order", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [serverError, setServerError] = useState("");

  // Links like /contact?topic=request&book=Sapiens pre-fill the form
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    const book = params.get("book");
    setValues((current) => ({
      ...current,
      topic: contactTopics.some((t) => t.id === topic) ? topic : current.topic,
      message: book ? `I'm looking for: ${book.slice(0, 150)}` : current.message,
    }));
  }, []);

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

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const spamTrap = event.currentTarget.elements.website?.value ?? "";

    const check = validateContact(values);
    if (!check.ok) {
      setErrors(check.errors);
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.values, website: spamTrap }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setErrors(data.fields ?? {});
        setServerError(data.error ?? "Your message wasn't sent. Please try again.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setServerError("We couldn't reach the shop. Check your internet connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <span className="success__icon">
          <CheckIcon size={30} />
        </span>
        <h2>Message sent</h2>
        <p>Thanks, {values.name.split(" ")[0]}. We usually reply within one working day.</p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            setValues((current) => ({ ...current, message: "" }));
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <p className="alert alert--error" role="alert">
          {serverError}
        </p>
      )}
      <Field name="name" label="Your name" error={errors.name}>
        <input {...inputProps("name", errors.name)} value={values.name} onChange={handleChange} autoComplete="name" />
      </Field>
      <div className="field-row">
        <Field name="email" label="Email" error={errors.email} hint="Email or phone, so we can reply.">
          <input {...inputProps("email", errors.email, true)} type="email" value={values.email} onChange={handleChange} autoComplete="email" />
        </Field>
        <Field name="phone" label="Phone" optional error={errors.phone}>
          <input {...inputProps("phone", errors.phone)} type="tel" value={values.phone} onChange={handleChange} autoComplete="tel" />
        </Field>
      </div>
      <Field name="topic" label="What is it about?" error={errors.topic}>
        <select {...inputProps("topic", errors.topic)} value={values.topic} onChange={handleChange}>
          {contactTopics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.label}
            </option>
          ))}
        </select>
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        <textarea {...inputProps("message", errors.message)} rows={5} value={values.message} onChange={handleChange} />
      </Field>
      <SpamTrap />
      <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

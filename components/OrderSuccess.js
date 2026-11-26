"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { findOrder } from "@/lib/storage";
import { formatPrice, telHref, whatsappHref } from "@/lib/format";
import { getPayment, getZone } from "@/lib/pricing";
import { site } from "@/lib/site";
import { ChatIcon, CheckIcon } from "@/components/Icons";

export default function OrderSuccess() {
  const id = useSearchParams().get("id") ?? "";
  const [order, setOrder] = useState(undefined); // undefined while loading

  // The order details were saved in this browser when it was placed
  useEffect(() => {
    setOrder(id ? findOrder(id) : null);
  }, [id]);

  if (order === undefined) return <p className="loading">Loading your order…</p>;

  const tel = telHref(site.contact.phone);

  // Opened on another device, or the browser's storage was cleared
  if (!order) {
    return (
      <div className="empty">
        <h1>{id ? "Thank you for your order" : "No recent order found"}</h1>
        {id ? (
          <p>
            Your order number is <strong>{id}</strong>. We&rsquo;ll call you to confirm it.
          </p>
        ) : (
          <p>We couldn&rsquo;t find an order placed on this device.</p>
        )}
        <div className="empty__actions">
          <Link href="/books" className="btn btn--primary">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  const zone = getZone(order.customer.zone);
  const payment = getPayment(order.customer.payment);
  const firstName = order.customer.name.split(" ")[0];
  const whatsapp = whatsappHref(
    `Hi ${site.name}, I just placed order ${order.id} for ${formatPrice(order.totals.total)}. My name is ${order.customer.name}.`
  );

  return (
    <div className="success">
      <div className="success__head">
        <span className="success__icon">
          <CheckIcon size={30} />
        </span>
        <h1>Thank you, {firstName}. Your order is placed.</h1>
        <p>
          Order number <strong>{order.id}</strong>. We&rsquo;ll call <strong>{order.customer.phone}</strong> within one
          working day to confirm it, then send your books.
        </p>
        {whatsapp && (
          <a className="btn btn--secondary" href={whatsapp} target="_blank" rel="noopener noreferrer">
            <ChatIcon size={20} />
            Send the order on WhatsApp
          </a>
        )}
      </div>

      <div className="success__grid">
        <section className="summary" aria-label="Order details">
          <h2>Order details</h2>
          <ul className="summary__items summary__items--plain">
            {order.items.map((item) => (
              <li key={item.slug}>
                <div>
                  <p className="summary__title">{item.title}</p>
                  <p className="summary__meta">
                    {item.qty} × {formatPrice(item.price)}
                  </p>
                </div>
                <span>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="summary__row">
            <span>Subtotal</span>
            <span>{formatPrice(order.totals.subtotal)}</span>
          </div>
          <div className="summary__row">
            <span>Delivery{zone ? ` (${zone.label})` : ""}</span>
            <span>{order.totals.delivery ? formatPrice(order.totals.delivery) : "Free"}</span>
          </div>
          <div className="summary__row summary__total">
            <span>Total</span>
            <span>{formatPrice(order.totals.total)}</span>
          </div>
          <p className="summary__note">
            {payment?.label}. Delivering to {order.customer.address}, {order.customer.city}.
          </p>
        </section>

        <section className="next-steps" aria-labelledby="next-steps-title">
          <h2 id="next-steps-title">What happens next</h2>
          <ol className="steps">
            <li>
              <h3>We call to confirm</h3>
              <p>A quick call to check your order and address.</p>
            </li>
            <li>
              <h3>We pack and send your books</h3>
              <p>
                {zone ? `${zone.label}: usually ${zone.time}.` : "Usually within a few days."}
              </p>
            </li>
            <li>
              <h3>{payment?.id === "cod" ? "You pay when the books arrive" : `You pay by ${payment?.label ?? "your chosen method"}`}</h3>
              <p>{payment?.note}</p>
            </li>
          </ol>
          <p className="next-steps__help">
            Questions about your order?{" "}
            {tel ? <a href={tel}>Call {site.contact.phone}</a> : <Link href="/contact">Contact us</Link>}.
          </p>
          <Link href="/books" className="btn btn--primary">
            Continue shopping
          </Link>
        </section>
      </div>
    </div>
  );
}

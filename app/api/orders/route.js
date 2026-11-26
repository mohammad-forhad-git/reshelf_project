// Receives orders from the checkout page.
// Prices are recalculated here from data/books.js, so the total can't be
// changed from the browser. The order is then sent to you (see lib/notify.js).
import { NextResponse } from "next/server";
import { getBook, getCondition } from "@/lib/books";
import { calculateTotals, getPayment, getZone } from "@/lib/pricing";
import { validateCheckout } from "@/lib/validation";
import { formatPrice } from "@/lib/format";
import { formatDateTime, makeReference, notify } from "@/lib/notify";
import { site } from "@/lib/site";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The order couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  // Bots fill in the hidden "website" field; pretend all went well
  if (body?.website) {
    return NextResponse.json({ ok: true, order: { id: makeReference(site.orderPrefix) } });
  }

  const { ok, values, errors } = validateCheckout(body?.customer);
  if (!ok) {
    return NextResponse.json({ error: "Some details need fixing. Check the highlighted fields.", fields: errors }, { status: 400 });
  }

  const requested = Array.isArray(body?.items) ? body.items.slice(0, 50) : [];
  const items = [];

  for (const line of requested) {
    const book = getBook(String(line?.slug ?? ""));
    if (!book) {
      return NextResponse.json(
        { error: "A book in your cart is no longer listed. Go back to your cart to review it." },
        { status: 409 }
      );
    }
    if (book.stock <= 0) {
      return NextResponse.json(
        { error: `“${book.title}” has sold out. Remove it from your cart to continue.` },
        { status: 409 }
      );
    }
    const qty = Math.min(Math.max(parseInt(line?.qty, 10) || 1, 1), book.stock);
    const existing = items.find((item) => item.slug === book.slug);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, book.stock);
    } else {
      items.push({
        slug: book.slug,
        title: book.title,
        author: book.author,
        condition: book.condition,
        price: book.price,
        qty,
      });
    }
  }

  if (items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const totals = calculateTotals(items, values.zone);
  const order = {
    id: makeReference(site.orderPrefix),
    placedAt: new Date().toISOString(),
    customer: values,
    items,
    totals: {
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
      itemCount: totals.itemCount,
    },
  };

  const result = await notify({
    subject: `New order ${order.id}: ${formatPrice(order.totals.total)}`,
    text: orderMessage(order),
    replyTo: values.email || undefined,
  });

  if (result.configured && !result.delivered) {
    return NextResponse.json(
      { error: "Your order didn't go through. Please try again in a minute, or call us to order." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, order });
}

function orderMessage(order) {
  const { customer, items, totals } = order;
  const zone = getZone(customer.zone);
  const payment = getPayment(customer.payment);
  return [
    `Order ${order.id}`,
    `Placed ${formatDateTime(new Date(order.placedAt))}`,
    "",
    "CUSTOMER",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    customer.email ? `Email: ${customer.email}` : null,
    `Address: ${customer.address.replace(/\n/g, ", ")}`,
    `City: ${customer.city}`,
    `Delivery: ${zone?.label ?? customer.zone}`,
    `Payment: ${payment?.label ?? customer.payment}`,
    customer.note ? `Note: ${customer.note}` : null,
    "",
    "BOOKS",
    ...items.map(
      (item) => `${item.qty} × ${item.title} (${getCondition(item.condition).label}) ${formatPrice(item.price * item.qty)}`
    ),
    "",
    `Subtotal: ${formatPrice(totals.subtotal)}`,
    `Delivery: ${totals.delivery ? formatPrice(totals.delivery) : "Free"}`,
    `TOTAL: ${formatPrice(totals.total)}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

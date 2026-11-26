// Receives "sell your books" lists and sends them to you (see lib/notify.js).
import { NextResponse } from "next/server";
import { validateSellRequest, handoverOptions } from "@/lib/validation";
import { getCondition } from "@/lib/books";
import { formatDateTime, makeReference, notify } from "@/lib/notify";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The form couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  if (body?.website) {
    return NextResponse.json({ ok: true, reference: makeReference("SELL") });
  }

  const { ok, values, errors } = validateSellRequest(body);
  if (!ok) {
    return NextResponse.json({ error: "Some details need fixing. Check the highlighted fields.", fields: errors }, { status: 400 });
  }

  const reference = makeReference("SELL");
  const handover = handoverOptions.find((option) => option.id === values.handover);
  const text = [
    `Sell request ${reference}`,
    `Received ${formatDateTime()}`,
    "",
    "SELLER",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    values.email ? `Email: ${values.email}` : null,
    `Area: ${values.area}`,
    `Hand-over: ${handover?.label ?? values.handover}`,
    values.expected ? `Price in mind: ${values.expected}` : null,
    values.note ? `Note: ${values.note}` : null,
    "",
    `BOOKS (${values.books.length})`,
    ...values.books.map((book, index) => {
      const condition = book.condition === "not-sure" ? "condition not sure" : getCondition(book.condition).label;
      return `${index + 1}. ${book.title}${book.author ? ` by ${book.author}` : ""} (${condition})`;
    }),
  ]
    .filter((line) => line !== null)
    .join("\n");

  const result = await notify({
    subject: `Sell request ${reference}: ${values.books.length} book${values.books.length === 1 ? "" : "s"}`,
    text,
    replyTo: values.email || undefined,
  });

  if (result.configured && !result.delivered) {
    return NextResponse.json({ error: "Your list didn't go through. Please try again in a minute." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, reference });
}

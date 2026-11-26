// Receives messages from the contact page and sends them to you (see lib/notify.js).
import { NextResponse } from "next/server";
import { contactTopics, validateContact } from "@/lib/validation";
import { formatDateTime, notify } from "@/lib/notify";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The form couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  if (body?.website) {
    return NextResponse.json({ ok: true });
  }

  const { ok, values, errors } = validateContact(body);
  if (!ok) {
    return NextResponse.json({ error: "Some details need fixing. Check the highlighted fields.", fields: errors }, { status: 400 });
  }

  const topic = contactTopics.find((t) => t.id === values.topic)?.label ?? values.topic;
  const text = [
    `From: ${values.name}`,
    values.email ? `Email: ${values.email}` : null,
    values.phone ? `Phone: ${values.phone}` : null,
    `Topic: ${topic}`,
    `Received: ${formatDateTime()}`,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const result = await notify({
    subject: `Message from ${values.name}: ${topic}`,
    text,
    replyTo: values.email || undefined,
  });

  if (result.configured && !result.delivered) {
    return NextResponse.json({ error: "Your message didn't go through. Please try again in a minute." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

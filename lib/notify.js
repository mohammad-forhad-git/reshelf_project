// Sends new orders, sell requests and messages to the shop owner.
// Server only: used by the files in app/api/.
//
// Turn on one or both channels with environment variables
// (see .env.example and the README):
//   Telegram: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
//   Email:    RESEND_API_KEY + NOTIFY_EMAIL (and optionally EMAIL_FROM)
import { site } from "@/lib/site";

export async function notify({ subject, text, replyTo }) {
  const {
    TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID,
    RESEND_API_KEY,
    NOTIFY_EMAIL,
    EMAIL_FROM,
  } = process.env;

  const channels = [];

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    channels.push({
      name: "Telegram",
      send: () => sendTelegram(TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, `${subject}\n\n${text}`),
    });
  }

  if (RESEND_API_KEY && NOTIFY_EMAIL) {
    channels.push({
      name: "Email",
      send: () =>
        sendEmail({
          apiKey: RESEND_API_KEY,
          from: EMAIL_FROM || `${site.name} <onboarding@resend.dev>`,
          to: NOTIFY_EMAIL.split(",").map((address) => address.trim()).filter(Boolean),
          subject,
          text,
          replyTo,
        }),
    });
  }

  if (channels.length === 0) {
    console.warn(
      `[notify] No notification channel is set up, so this was only written to the log.\n${subject}\n\n${text}`
    );
    return { configured: false, delivered: false };
  }

  const results = await Promise.allSettled(channels.map((channel) => channel.send()));
  results.forEach((outcome, index) => {
    if (outcome.status === "rejected") {
      console.error(`[notify] ${channels[index].name} failed:`, outcome.reason?.message ?? outcome.reason);
    }
  });

  return {
    configured: true,
    delivered: results.some((outcome) => outcome.status === "fulfilled"),
  };
}

async function sendTelegram(token, chatId, text) {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000) }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`Telegram answered ${response.status}: ${await response.text()}`);
  }
}

async function sendEmail({ apiKey, from, to, subject, text, replyTo }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
}

// A short reference like RS-261126-4F2K (prefix, date, random letters)
export function makeReference(prefix) {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timeZone,
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replace(/\D/g, "");
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i += 1) code += letters[Math.floor(Math.random() * letters.length)];
  return `${prefix}-${date}-${code}`;
}

export function formatDateTime(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: site.timeZone,
  }).format(date);
}

import { site } from "@/lib/site";

// 1250 -> "৳1,250"
export function formatPrice(amount) {
  const value = Math.round(Number(amount) || 0);
  return `${site.currency}${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

// plural(1, "book") -> "1 book", plural(3, "book") -> "3 books"
export function plural(count, one, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}

// A tel: link, or null if the number is still a placeholder
export function telHref(phone) {
  const cleaned = String(phone || "").replace(/[^\d+]/g, "");
  return cleaned.replace(/\D/g, "").length >= 9 ? `tel:${cleaned}` : null;
}

// A WhatsApp chat link with an optional pre-filled message,
// or null if no WhatsApp number is set in lib/site.js
export function whatsappHref(message = "") {
  const number = String(site.whatsapp || "").replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

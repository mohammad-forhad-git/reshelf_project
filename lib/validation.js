// Form checks shared by the browser (instant feedback) and the server
// (the final word). Each function returns { ok, values, errors }.
import { site } from "@/lib/site";
import { conditions } from "@/data/conditions";

export function cleanLine(value, max = 200) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanText(value, max = 1000) {
  return String(value ?? "").replace(/\r\n?/g, "\n").trim().slice(0, max);
}

export function isValidPhone(value) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(value) && digits.length >= 9 && digits.length <= 15;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function result(values, errors) {
  return { ok: Object.keys(errors).length === 0, values, errors };
}

export function validateCheckout(input = {}) {
  const values = {
    name: cleanLine(input.name, 80),
    phone: cleanLine(input.phone, 25),
    email: cleanLine(input.email, 120),
    address: cleanText(input.address, 300),
    city: cleanLine(input.city, 80),
    zone: cleanLine(input.zone, 40),
    payment: cleanLine(input.payment, 40),
    note: cleanText(input.note, 500),
  };
  const errors = {};

  if (values.name.length < 2) errors.name = "Enter your full name.";
  if (!isValidPhone(values.phone)) errors.phone = "Enter a phone number we can call, like 01XXXXXXXXX.";
  if (values.email && !isValidEmail(values.email)) errors.email = "Enter a valid email address, or leave it empty.";
  if (values.address.length < 8) errors.address = "Enter your full address: house, road and area.";
  if (values.city.length < 2) errors.city = "Enter your city or district.";
  if (!site.delivery.zones.some((zone) => zone.id === values.zone)) errors.zone = "Choose where we should deliver.";
  if (!site.payments.some((payment) => payment.id === values.payment)) errors.payment = "Choose how you'd like to pay.";

  return result(values, errors);
}

export const handoverOptions = [
  { id: "pickup", label: "Pick up from my home", note: "Free inside Dhaka" },
  { id: "dropoff", label: "I'll bring them to the shop", note: site.contact.address },
  { id: "courier", label: "I'll send them by courier", note: "For sellers outside Dhaka" },
];

export function validateSellRequest(input = {}) {
  const rows = Array.isArray(input.books) ? input.books.slice(0, 30) : [];
  const values = {
    name: cleanLine(input.name, 80),
    phone: cleanLine(input.phone, 25),
    email: cleanLine(input.email, 120),
    area: cleanLine(input.area, 120),
    handover: cleanLine(input.handover, 20),
    expected: cleanLine(input.expected, 60),
    note: cleanText(input.note, 800),
    books: rows.map((row) => ({
      title: cleanLine(row?.title, 150),
      author: cleanLine(row?.author, 100),
      condition: cleanLine(row?.condition, 20),
    })),
  };
  const errors = {};

  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!isValidPhone(values.phone)) errors.phone = "Enter a phone number we can call, like 01XXXXXXXXX.";
  if (values.email && !isValidEmail(values.email)) errors.email = "Enter a valid email address, or leave it empty.";
  if (values.area.length < 2) errors.area = "Tell us your area, like Mirpur or Chattogram.";
  if (!handoverOptions.some((option) => option.id === values.handover)) errors.handover = "Choose how you'd like to hand the books over.";

  values.books.forEach((book, index) => {
    if (book.title.length < 2) errors[`books.${index}.title`] = "Enter the book's title.";
    if (book.condition && book.condition !== "not-sure" && !conditions.some((c) => c.id === book.condition)) {
      errors[`books.${index}.condition`] = "Choose a condition.";
    }
  });
  if (values.books.length === 0) errors.books = "Add at least one book.";

  return result(values, errors);
}

export const contactTopics = [
  { id: "order", label: "A question about an order" },
  { id: "request", label: "Find a book for me" },
  { id: "selling", label: "Selling my books" },
  { id: "other", label: "Something else" },
];

export function validateContact(input = {}) {
  const values = {
    name: cleanLine(input.name, 80),
    email: cleanLine(input.email, 120),
    phone: cleanLine(input.phone, 25),
    topic: cleanLine(input.topic, 20),
    message: cleanText(input.message, 2000),
  };
  const errors = {};

  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!values.email && !values.phone) errors.email = "Give us an email or a phone number so we can reply.";
  if (values.email && !isValidEmail(values.email)) errors.email = "Enter a valid email address.";
  if (values.phone && !isValidPhone(values.phone)) errors.phone = "Enter a valid phone number.";
  if (!contactTopics.some((topic) => topic.id === values.topic)) errors.topic = "Choose a topic.";
  if (values.message.length < 10) errors.message = "Write a short message (at least 10 characters).";

  return result(values, errors);
}

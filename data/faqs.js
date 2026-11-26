// Questions and answers for the Help page. Answers that mention prices
// or delivery read from lib/site.js, so they stay correct when you
// change your settings.
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";

const [inside, outside] = site.delivery.zones;

const deliveryAnswer = [
  `Delivery costs ${formatPrice(inside.fee)} ${inside.label.toLowerCase()} (${inside.time})`,
  outside ? ` and ${formatPrice(outside.fee)} ${outside.label.toLowerCase()} (${outside.time}).` : ".",
  site.delivery.freeOver
    ? ` Orders of ${formatPrice(site.delivery.freeOver)} or more ship free.`
    : "",
].join("");

export const faqGroups = [
  {
    title: "Ordering",
    items: [
      {
        q: "Do I need an account to order?",
        a: "No. Add books to your cart, enter your delivery details and place the order. We'll call you to confirm before we send anything.",
      },
      {
        q: "How do you grade a book's condition?",
        a: "We check every copy page by page and give it one of four grades: Like new, Very good, Good or Acceptable. Each listing also has a note about that exact copy, such as a name inside the cover or pencil marks.",
      },
      {
        q: "The book I want is sold out. Can you find it?",
        a: "Often, yes. Send us the title through the contact page and we'll tell you when a copy comes in.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Yes, any time before it's sent. Call us or reply to our confirmation call and we'll update it.",
      },
    ],
  },
  {
    title: "Delivery and payment",
    items: [
      { q: "How much is delivery, and how long does it take?", a: deliveryAnswer },
      {
        q: "How can I pay?",
        a: `${site.payments.map((payment) => payment.label).join(" or ")}. With cash on delivery you pay the delivery person when your books arrive.`,
      },
      {
        q: "Do you deliver outside Bangladesh?",
        a: "Not at the moment. We deliver to every district in Bangladesh.",
      },
    ],
  },
  {
    title: "Selling your books",
    items: [
      {
        q: "What kind of books do you buy?",
        a: "Textbooks, novels, Bangla literature, children's books and non-fiction in readable condition. We don't buy photocopies, or books with missing pages or water damage.",
      },
      {
        q: "How do you decide what to pay?",
        a: "We look at the condition, the edition and how many readers are asking for the book. Recent editions of course books and popular novels get the best offers.",
      },
      {
        q: "How do I get paid?",
        a: "In cash when we collect the books, or by bKash or Nagad the same day.",
      },
    ],
  },
  {
    title: "Returns",
    items: [
      {
        q: "What if a book isn't as described?",
        a: `Tell us within ${site.returnDays} days of delivery. We'll collect it and refund you in full, including delivery.`,
      },
    ],
  },
];

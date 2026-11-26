import Link from "next/link";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";

export const metadata = {
  title: "Delivery, returns and privacy",
  description: `How ${site.name} handles delivery, returns, refunds and your personal information.`,
};

// A starting point for your shop's policies. Read it through and adjust
// it to match how you actually work.
export default function PoliciesPage() {
  const sections = [
    { id: "delivery", label: "Delivery" },
    { id: "returns", label: "Returns and refunds" },
    { id: "cancellations", label: "Cancellations" },
    { id: "privacy", label: "Privacy" },
    { id: "terms", label: "Terms of sale" },
  ];

  return (
    <div className="container">
      <header className="page-head">
        <h1>Delivery, returns and privacy</h1>
        <p>The short version: we call before we send, you pay when the books arrive, and if a book isn&rsquo;t as described you get your money back.</p>
      </header>

      <div className="policies">
        <nav className="policies__nav" aria-label="On this page">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="prose">
          <section id="delivery">
            <h2>Delivery</h2>
            <ul>
              {site.delivery.zones.map((zone) => (
                <li key={zone.id}>
                  {zone.label}: {formatPrice(zone.fee)}, usually {zone.time} after we confirm your order.
                </li>
              ))}
              {site.delivery.freeOver > 0 && (
                <li>Orders of {formatPrice(site.delivery.freeOver)} or more ship free.</li>
              )}
            </ul>
            <p>
              We call every customer to confirm the order and address before sending it. Delivery times can be longer
              during holidays and bad weather.
            </p>
          </section>

          <section id="returns">
            <h2>Returns and refunds</h2>
            <p>
              Every listing describes the book&rsquo;s condition. If the book you receive doesn&rsquo;t match its
              description, tell us within {site.returnDays} days of delivery. We&rsquo;ll collect it and refund the full
              price, including delivery.
            </p>
            <p>
              Refunds are paid by bKash, Nagad or bank transfer within 3 working days of us receiving the book. Because
              every book is described in detail, we can&rsquo;t take returns for change of mind.
            </p>
          </section>

          <section id="cancellations">
            <h2>Cancellations</h2>
            <p>
              You can cancel or change an order free of charge any time before it&rsquo;s sent: call us, or tell us when we
              call to confirm.
            </p>
          </section>

          <section id="privacy">
            <h2>Privacy</h2>
            <p>When you place an order, sell us books or send a message, we receive the details you enter in the form. We use them only to:</p>
            <ul>
              <li>confirm, deliver and support your order, or reply to your message</li>
              <li>contact you about books you&rsquo;ve offered to sell us</li>
            </ul>
            <p>
              We never sell your details or use them for advertising. Your cart, wishlist and recent orders are stored in
              your own browser on this device, not on our servers. To remove your information, contact us at{" "}
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
          </section>

          <section id="terms">
            <h2>Terms of sale</h2>
            <ul>
              <li>All books are used and sold in the condition described in their listing.</li>
              <li>Prices are in Bangladeshi taka and include all charges except delivery.</li>
              <li>An order is confirmed once we&rsquo;ve called you and checked the details.</li>
              <li>If a book sells out before we confirm your order, we&rsquo;ll tell you and won&rsquo;t charge for it.</li>
            </ul>
            <p>
              Questions about any of this? <Link href="/contact">Contact us</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { faqGroups } from "@/data/faqs";

export const metadata = {
  title: "Questions and answers",
  description: "Ordering, delivery, payment, returns and selling your books: answers to common questions.",
};

export default function FaqPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Questions and answers</h1>
        <p>
          Can&rsquo;t find what you need? <Link href="/contact">Send us a message</Link>.
        </p>
      </header>

      <div className="faq-page">
        <nav className="faq-page__nav" aria-label="Topics">
          <ul>
            {faqGroups.map((group) => (
              <li key={group.title}>
                <a href={`#${slugify(group.title)}`}>{group.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="faq">
          {faqGroups.map((group) => (
            <section key={group.title} id={slugify(group.title)} aria-labelledby={`${slugify(group.title)}-title`}>
              <h2 id={`${slugify(group.title)}-title`}>{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

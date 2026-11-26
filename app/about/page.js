import Link from "next/link";
import { site } from "@/lib/site";
import { conditions } from "@/data/conditions";

export const metadata = {
  title: "About us",
  description: `${site.name} buys and sells used books at fair prices, with every copy checked and honestly graded.`,
};

export default function AboutPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>About {site.name}</h1>
        <p>
          A small shop with a simple idea: good books should keep being read. We buy books people have finished with,
          check every page, grade each copy honestly and sell it on at a fair price.
        </p>
      </header>

      <div className="about">
        <div className="prose">
          <h2>Why used books?</h2>
          <p>
            A used copy costs a fraction of a new one. For a student buying a whole year&rsquo;s textbooks, that
            difference adds up quickly. For everyone else, it means trying an author you&rsquo;re not sure about
            without paying full price.
          </p>
          <p>
            It&rsquo;s also the greener choice. A book that&rsquo;s read twice needs no new paper, no new ink and no new
            shipping.
          </p>

          <h2>How we check every book</h2>
          <ul>
            <li>We turn every page, looking for missing, loose or torn pages.</li>
            <li>We note any writing, highlighting, stamps or names inside.</li>
            <li>We check the binding, the cover and the edges for wear and damp.</li>
            <li>We clean the cover and give the copy one of four grades.</li>
          </ul>
          <p>
            Each listing shows the grade and a short note about that exact copy, so you know what you&rsquo;re getting
            before you order.
          </p>

          <h2>Our grades</h2>
          <dl className="grade-list">
            {conditions.map((condition) => (
              <div key={condition.id}>
                <dt className={`condition condition--${condition.id}`}>{condition.label}</dt>
                <dd>{condition.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="about__aside">
          <div className="values">
            <h2>What we care about</h2>
            <dl>
              <dt>Fair prices</dt>
              <dd>Most of our books cost half their cover price or less.</dd>
              <dt>Honest grades</dt>
              <dd>If a book isn&rsquo;t as described, send it back for a full refund.</dd>
              <dt>Books kept in use</dt>
              <dd>Every book we sell is one less sitting unread on a shelf.</dd>
            </dl>
          </div>
          <div className="about__cta">
            <Link href="/books" className="btn btn--primary btn--block">
              Browse books
            </Link>
            <Link href="/sell" className="btn btn--secondary btn--block">
              Sell your books
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

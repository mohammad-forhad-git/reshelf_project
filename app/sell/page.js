import SellForm from "@/components/SellForm";
import { faqGroups } from "@/data/faqs";

export const metadata = {
  title: "Sell your used books",
  description:
    "Turn the books you've finished into cash. Send us a list and get an offer within one working day, with free pickup in Dhaka.",
};

export default function SellPage() {
  const sellingQuestions = faqGroups.find((group) => group.title === "Selling your books")?.items ?? [];

  return (
    <>
      <section className="sell-hero">
        <div className="container">
          <div className="notebook sell-hero__page">
            <h1>Sell your books</h1>
            <p className="sell-hero__lead">
              Finished with your textbooks or novels? Send us the list. We&rsquo;ll reply with an offer within one
              working day, collect the books and pay you on the spot.
            </p>
            <ol className="sell-steps">
              <li>
                <strong>Send your list</strong>
                <span>Titles and condition, in the form below.</span>
              </li>
              <li>
                <strong>Get an offer</strong>
                <span>We call or message you with a price.</span>
              </li>
              <li>
                <strong>Get paid</strong>
                <span>Cash or bKash when we collect the books.</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <div className="container sell-layout">
        <SellForm />

        <aside className="sell-aside">
          <section>
            <h2>What we buy</h2>
            <ul className="check-list">
              <li>College and university textbooks, recent editions especially</li>
              <li>Admission and job-exam preparation books</li>
              <li>Novels and stories in English and Bangla</li>
              <li>Children&rsquo;s books and non-fiction</li>
            </ul>
          </section>
          <section>
            <h2>What we can&rsquo;t take</h2>
            <ul className="cross-list">
              <li>Photocopied or pirated books</li>
              <li>Books with missing or torn-out pages</li>
              <li>Water damage or mould</li>
            </ul>
          </section>
          <section className="faq faq--compact">
            <h2>Questions</h2>
            {sellingQuestions.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}

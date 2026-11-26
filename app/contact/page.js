import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { telHref, whatsappHref } from "@/lib/format";
import { ChatIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata = {
  title: "Contact us",
  description: `Questions about an order, a book you're looking for or selling your books? Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  const tel = telHref(site.contact.phone);
  const whatsapp = whatsappHref();

  return (
    <div className="container">
      <header className="page-head">
        <h1>Contact us</h1>
        <p>
          Ask about an order, tell us a book you&rsquo;re looking for, or ask about selling your books. We usually
          reply within one working day.
        </p>
      </header>

      <div className="contact">
        <ContactForm />

        <aside className="contact__info">
          <ul className="contact-list">
            <li>
              <PhoneIcon />
              <div>
                <h2>Call us</h2>
                {tel ? <a href={tel}>{site.contact.phone}</a> : <p>{site.contact.phone}</p>}
              </div>
            </li>
            {whatsapp && (
              <li>
                <ChatIcon />
                <div>
                  <h2>WhatsApp</h2>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                    Start a chat
                  </a>
                </div>
              </li>
            )}
            <li>
              <MailIcon />
              <div>
                <h2>Email</h2>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </div>
            </li>
            <li>
              <PinIcon />
              <div>
                <h2>Visit the shop</h2>
                <p>{site.contact.address}</p>
              </div>
            </li>
            <li>
              <ClockIcon />
              <div>
                <h2>Opening hours</h2>
                <p>{site.contact.hours}</p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

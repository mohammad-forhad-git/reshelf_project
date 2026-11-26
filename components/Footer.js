import Link from "next/link";
import { site } from "@/lib/site";
import { categories } from "@/data/categories";
import { telHref, whatsappHref } from "@/lib/format";
import { ChatIcon, ClockIcon, LogoMark, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const tel = telHref(site.contact.phone);
  const whatsapp = whatsappHref();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <LogoMark />
              <span>{site.name}</span>
            </Link>
            <p>{site.description}</p>
            {(site.social.facebook || site.social.instagram) && (
              <p className="footer-social">
                {site.social.facebook && <a href={site.social.facebook}>Facebook</a>}
                {site.social.instagram && <a href={site.social.instagram}>Instagram</a>}
              </p>
            )}
          </div>

          <div className="footer-col">
            <h2>Shop</h2>
            <ul>
              {categories.slice(0, 6).map((category) => (
                <li key={category.slug}>
                  <Link href={`/books?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/books">All books</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Help</h2>
            <ul>
              <li><Link href="/sell">Sell your books</Link></li>
              <li><Link href="/faq">Questions and answers</Link></li>
              <li><Link href="/policies#delivery">Delivery</Link></li>
              <li><Link href="/policies#returns">Returns and refunds</Link></li>
              <li><Link href="/policies#privacy">Privacy</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Get in touch</h2>
            <ul className="footer-contact">
              <li>
                <PhoneIcon size={18} />
                {tel ? <a href={tel}>{site.contact.phone}</a> : <span>{site.contact.phone}</span>}
              </li>
              {whatsapp && (
                <li>
                  <ChatIcon size={18} />
                  <a href={whatsapp}>Chat on WhatsApp</a>
                </li>
              )}
              <li>
                <MailIcon size={18} />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              <li>
                <PinIcon size={18} />
                <span>{site.contact.address}</span>
              </li>
              <li>
                <ClockIcon size={18} />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}
          </p>
          <p>Prices in Bangladeshi taka. Cash on delivery across Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}

# ReShelf: a used-book shop  # id: 232-35-256 , 765, 766

A complete website for buying and selling used books, built with **Next.js**, plain **JavaScript** and plain **CSS**. No database, no paid services and no complicated setup: it deploys to Vercel as it is.

## What's included

**For customers**
- Home page with a clickable bookshelf, subjects, new arrivals and how it works
- Shop page with live search, filters (subject, condition, language, price, in stock) and sorting
- A page for every book: condition grade, a note about that exact copy, price and savings, delivery info
- Cart and wishlist that are remembered in the browser (no account needed)
- Checkout with cash on delivery or bKash/Nagad, delivery charges by area, and free delivery over a set amount
- Order confirmation page, with an optional "Send the order on WhatsApp" button
- "Sell your books" form, so people can offer you their old books
- Contact form, help page (FAQ), About page and a delivery, returns and privacy page
- Works on phones, tablets and computers; keyboard and screen-reader friendly

**For you, the shop owner**
- All books live in one easy file: `data/books.js`
- All shop settings live in one file: `lib/site.js`
- New orders, sell requests and messages arrive on **Telegram** and/or by **email**
- Prices are checked again on the server, so nobody can change a price in their browser
- SEO built in: page titles, descriptions, sitemap, `robots.txt`, social sharing image and Google-friendly book data

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) version 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Put it online with Vercel (free)

1. Create a free account at [github.com](https://github.com) and a new repository, then upload this folder to it (on github.com use **Add file > Upload files**, or use `git push`).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub and click **Add New > Project**.
3. Pick your repository and click **Deploy**. No settings to change.

That's it. Every time you change a file on GitHub, Vercel updates the site by itself in about a minute.

## 3. Make it yours

Open **`lib/site.js`** and change:

| Setting | What it does |
|---|---|
| `name`, `tagline`, `description` | Your shop's name and the text used on Google and when links are shared |
| `contact` | Phone, email, address and opening hours shown on the site |
| `whatsapp` | Your WhatsApp number, digits only (e.g. `"8801712345678"`). Shows WhatsApp buttons. |
| `delivery.zones` | Delivery areas, charges and times |
| `delivery.freeOver` | Free delivery above this amount (`0` turns it off) |
| `payments` | Payment options shown at checkout |
| `currency` | The sign in front of prices (`৳`) |

Colours and fonts are at the top of `app/globals.css` (look for "Design tokens"). The text on each page is in `app/<page name>/page.js`.

**Check the policies page** (`app/policies/page.js`) and make sure it matches how you really work.

## 4. Add, edit or sell out books

Open **`data/books.js`**. Each book looks like this:

```js
{
  slug: "the-alchemist",          // used in the link: /books/the-alchemist
  title: "The Alchemist",
  author: "Paulo Coelho",
  category: "fiction",             // a slug from data/categories.js
  price: 280,                      // your price
  originalPrice: 550,              // the cover price when new
  condition: "very-good",          // like-new, very-good, good or acceptable
  conditionNote: "Faint crease along the spine. Pages are clean.",
  language: "English",
  format: "Paperback",
  stock: 2,                        // 0 = sold out
  featured: true,                  // optional: first on the home page shelf
  image: "/books/the-alchemist.jpg", // optional photo
  addedOn: "2026-11-24",
  description: "A few sentences about the book.",
}
```

- **Add a book:** copy an entry, change the details, give it a new `slug`.
- **Sold a copy:** lower `stock`. At `0` the book shows "Sold out" and can't be ordered.
- **Photos:** put the image in `public/books/` (e.g. `public/books/the-alchemist.jpg`) and set `image: "/books/the-alchemist.jpg"`. A link to an image on another website works too. Without a photo, the site draws a neat cover for you.
- **Bangla titles:** add `titleBn` and `authorBn` to show them on the cover.
- **Subjects:** edit `data/categories.js`. **Help page questions:** edit `data/faqs.js`.

## 5. Receive orders (important)

Orders, sell requests and contact messages are sent to you. Set up **at least one** of these, otherwise they're only written to Vercel's logs, which are deleted after a short time.

### Option A: Telegram (free, instant on your phone)

1. In Telegram, open **@BotFather**, send `/newbot` and follow the steps. Copy the **token** it gives you.
2. Open your new bot and send it any message, for example "hi".
3. In a browser, open `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates` (put your token in place of `<YOUR_TOKEN>`). Find `"chat":{"id":` and copy the number after it. That's your **chat ID**.
4. In Vercel: **Project > Settings > Environment Variables**, add:
   - `TELEGRAM_BOT_TOKEN` = your token
   - `TELEGRAM_CHAT_ID` = your chat ID
5. Go to **Deployments**, open the latest one's menu (**⋯**) and click **Redeploy**.

Tip: to get orders in a group (for example you and a partner), add the bot to a Telegram group and use the group's chat ID (it starts with `-`).

### Option B: Email (free with Resend)

1. Sign up at [resend.com](https://resend.com) with the email address where you want orders, and create an **API key**.
2. In Vercel, add:
   - `RESEND_API_KEY` = your key
   - `NOTIFY_EMAIL` = your email (the one you signed up with)
3. Redeploy.

Until you verify your own domain in Resend, emails can only go to the address you signed up with, and they come from `onboarding@resend.dev`. After verifying a domain you can set `EMAIL_FROM`, e.g. `ReShelf <orders@yourshop.com>`, and send to any address.

If you set up both options, you get both. When you reply to an order email, the reply goes to the customer (if they gave an email).

**Test it:** place an order on your live site. It should arrive within seconds.

## How it works (in plain words)

- **No database.** Books are in a file. Each visitor's cart and wishlist are saved in their own browser.
- **Placing an order** sends it to a small server function (`app/api/orders/route.js`). It checks the details, recalculates prices from `data/books.js`, gives the order a number like `RS-261126-4F2K` and sends it to your Telegram and/or email.
- **Stock** doesn't go down by itself. When you sell a copy, lower `stock` in `data/books.js`. Each order is confirmed by phone anyway, which is when you'd check.
- A hidden field in each form catches most spam bots.

## Project structure

```
app/                      Pages (each folder is a web address)
  page.js                 Home page                      /
  books/page.js           Shop with filters              /books
  books/[slug]/page.js    One book                       /books/the-alchemist
  cart/ checkout/ order-success/ wishlist/
  sell/ about/ contact/ faq/ policies/
  api/orders|sell|contact/route.js   Receive forms and notify you
  layout.js               Fonts, header and footer around every page
  globals.css             All the styles
components/               Building blocks (header, book card, forms, ...)
data/                     Books, subjects, condition grades, FAQ
lib/                      Settings, prices, form checks, notifications
public/books/             Your book photos
```

## Common questions

**I changed a book but the site didn't update.** Changes go live after Vercel redeploys: upload the changed file to GitHub, or run `npm run dev` to preview locally.

**Can I use my own domain?** Yes. In Vercel: **Project > Settings > Domains**.

**Orders aren't arriving.** Check the environment variable names (they must match exactly), redeploy after adding them, and look at **Vercel > Project > Logs** for lines starting with `[notify]`.

**I want online card payments, customer accounts or an admin panel.** Those need a database and a payment provider (for example Supabase or Neon for data, SSLCommerz or bKash for payments). The code is organised so you can add them later without starting over.

---

Built with Next.js 16, React 19 and plain CSS.

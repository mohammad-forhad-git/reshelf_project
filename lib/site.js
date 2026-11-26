/**
 * SHOP SETTINGS
 * -------------
 * Everything that makes this shop yours lives here: the name, contact
 * details, delivery charges and payment options. Change a value, save,
 * and the whole site updates.
 */
export const site = {
  name: "ReShelf",
  tagline: "Buy and sell used books",
  description:
    "Checked and graded used books at fair prices: textbooks, novels and Bangla classics. Cash on delivery across Bangladesh, and we buy the books you've finished.",

  // Order numbers look like RS-261126-4F2K
  orderPrefix: "RS",

  // Used for the date and time in order notifications
  timeZone: "Asia/Dhaka",

  contact: {
    phone: "+880 1XXX-XXXXXX", // replace with your real number
    email: "hello@example.com", // replace with your real email
    address: "Nilkhet Road, Dhaka 1205",
    hours: "Saturday to Thursday, 10am to 8pm",
  },

  // Your WhatsApp number in international format, digits only,
  // for example "8801712345678". Leave empty to hide WhatsApp buttons.
  whatsapp: "",

  // Links to your social pages. Leave empty to hide them.
  social: {
    facebook: "",
    instagram: "",
  },

  // Shown in front of every price
  currency: "৳",

  delivery: {
    zones: [
      { id: "inside-dhaka", label: "Inside Dhaka", fee: 60, time: "1–2 days" },
      { id: "outside-dhaka", label: "Outside Dhaka", fee: 120, time: "2–5 days" },
    ],
    // Orders of this amount or more ship free. Set to 0 to turn it off.
    freeOver: 1500,
  },

  payments: [
    {
      id: "cod",
      label: "Cash on delivery",
      note: "Pay in cash when your books arrive.",
    },
    {
      id: "mobile",
      label: "bKash or Nagad",
      note: "We'll share our number when we call to confirm your order.",
    },
  ],

  // How many days customers have to report a problem with a book
  returnDays: 3,
};

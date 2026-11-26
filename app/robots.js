import { getSiteUrl } from "@/lib/url";

// Served at /robots.txt
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/checkout", "/order-success", "/wishlist"],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}

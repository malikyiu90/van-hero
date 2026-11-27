import { SITE_URL, url } from "@/lib/site";

// Served at /robots.txt. Everything is open to crawlers except the API routes,
// which only accept POST and would be dead weight in the index.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: url("/sitemap.xml"),
    host: SITE_URL,
  };
}

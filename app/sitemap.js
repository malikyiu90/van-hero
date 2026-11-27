import { ROUTES, url } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

// Served at /sitemap.xml. Next builds this at compile time, so the lastModified
// date is the date of the deploy — which is honest: that is when the page last
// changed.
export default function sitemap() {
  const lastModified = new Date();

  const pages = ROUTES.map((r) => ({
    url: url(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const articles = blogPosts.map((p) => ({
    url: url(`/blog/${p.slug}`),
    lastModified,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...articles];
}

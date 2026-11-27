import { BUSINESS, SITE_URL, url } from "@/lib/site";

const CTX = "https://schema.org";

// The business itself. Everything else points back at this @id instead of
// repeating the name, phone and address, which is what lets Google treat the
// whole site as one entity — the thing that earns sitelinks and a knowledge
// panel rather than 57 unrelated pages.
export function organisationSchema() {
  const a = BUSINESS.address;
  return {
    "@context": CTX,
    "@type": "MovingCompany",
    "@id": url("/#business"),
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description: BUSINESS.description,
    url: SITE_URL,
    logo: BUSINESS.logo,
    image: BUSINESS.image,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    openingHoursSpecification: BUSINESS.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: BUSINESS.sameAs,
  };
}

export function websiteSchema() {
  return {
    "@context": CTX,
    "@type": "WebSite",
    "@id": url("/#website"),
    url: SITE_URL,
    name: BUSINESS.name,
    inLanguage: "en-GB",
    publisher: { "@id": url("/#business") },
  };
}

// items: [{ name, path }] from the top down. The last crumb is the current
// page, so it carries no URL — that is what Google expects.
export function breadcrumbSchema(items = []) {
  if (!items.length) return null;
  return {
    "@context": CTX,
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path && i < items.length - 1 ? { item: url(it.path) } : {}),
    })),
  };
}

// faqs: [{ q, a }] — the same array the page already renders, so the markup
// can never drift from what the visitor sees (Google penalises that).
export function faqSchema(faqs = []) {
  const list = faqs.filter((f) => f && f.q && f.a);
  if (!list.length) return null;
  return {
    "@context": CTX,
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema({ name, description, path }) {
  return {
    "@context": CTX,
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: { "@id": url("/#business") },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    ...(path ? { url: url(path) } : {}),
  };
}

// No datePublished: the posts carry no date, and inventing one would be
// telling Google something untrue. Add dates to lib/blog.js and pass them
// through here if article dates are wanted in search results.
export function articleSchema({ title, excerpt, image, path }) {
  return {
    "@context": CTX,
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    ...(image ? { image: url(image) } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url(path) },
    author: { "@id": url("/#business") },
    publisher: { "@id": url("/#business") },
    inLanguage: "en-GB",
  };
}

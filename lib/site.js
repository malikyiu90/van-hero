// One place for the facts Google needs about Van Hero.
//
// The live site redirects vanhero.online -> www.vanhero.online and strips
// trailing slashes, so every canonical, sitemap entry and schema URL is built
// from SITE_URL to match exactly what the server actually serves. A canonical
// that 301s is a canonical Google ignores.

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://www.vanhero.online").replace(/\/+$/, "");

export const url = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;

export const BUSINESS = {
  name: "Van Hero",
  legalName: "V.M.T Removals Ltd",
  description:
    "Van Hero is a UK removals and logistics company — house removals, man & van, office moves, packing, storage, couriers and clearance, nationwide.",
  phone: "+447847117933",
  email: "info@vanhero.online",
  logo: url("/logo.webp"),
  image: url("/og.jpg"),
  address: {
    street: "Unit 14, Herald Business Park, Golden Acres Lane",
    locality: "Coventry",
    region: "West Midlands",
    postalCode: "CV3 2SY",
    country: "GB",
  },
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00" },
    { days: ["Sunday"], opens: "10:00", closes: "14:00" },
  ],
  sameAs: ["https://www.trustpilot.com/review/vanhero.online"],
};

// Every indexable route, with the weight each one carries. Blog articles are
// appended from lib/blog.js by app/sitemap.js, so adding a post needs no edit
// here. /api is excluded by app/robots.js rather than listed.
export const ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/local-moving", priority: 0.9, changeFrequency: "monthly" },
  { path: "/office-removals", priority: 0.9, changeFrequency: "monthly" },
  { path: "/man-with-van", priority: 0.9, changeFrequency: "monthly" },
  { path: "/furniture-removals-coventry", priority: 0.8, changeFrequency: "monthly" },
  { path: "/packing-services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/storage", priority: 0.8, changeFrequency: "monthly" },
  { path: "/residential-storage", priority: 0.8, changeFrequency: "monthly" },
  { path: "/courier-services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/house-clearance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/student-moves-coventry", priority: 0.8, changeFrequency: "monthly" },
  { path: "/european-moves-coventry", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cleaning-services-coventry", priority: 0.7, changeFrequency: "monthly" },
  { path: "/handyman", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/become-hero", priority: 0.7, changeFrequency: "monthly" },
  { path: "/moving-costs", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blogs", priority: 0.7, changeFrequency: "weekly" },
  { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
];

import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import FloatingContact from "@/components/FloatingContact";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { organisationSchema, websiteSchema } from "@/lib/schema";

// Display: Bricolage Grotesque — the exact bold grotesque headline used on
// vanhero.online. Variable font: omit `weight` (avoids Vercel next/font build error).
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// Body / UI: Inter — the live site's body typeface. Variable: omit `weight`.
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  // Every relative URL below (canonicals, og:image) is resolved against this,
  // and it is the host the server actually serves: vanhero.online 308s to www.
  metadataBase: new URL(SITE_URL),
  title: "Van Hero — UK Removals & Logistics",
  description:
    "Van Hero is Moving Britain Right Now. House removals, man & van, storage and couriers across the UK. Fixed or hourly pricing, fully insured & licensed.",
  applicationName: "Van Hero",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Van Hero",
    locale: "en_GB",
    url: "/",
    title: "Van Hero — UK Removals & Logistics",
    description:
      "House removals, man & van, storage and couriers across the UK. Free fixed quotes, fully insured.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Van Hero — moving Britain, right now" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Van Hero — UK Removals & Logistics",
    description:
      "House removals, man & van, storage and couriers across the UK. Free fixed quotes, fully insured.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Google Search Console ownership proof for vanhero.online.
  verification: {
    google: "L6ylNbtIciFMZzjJKUFROeZ_NuM0oVZ6IXSudGz0ZwM",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <JsonLd data={organisationSchema()} />
        <JsonLd data={websiteSchema()} />
        <Loader />
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}

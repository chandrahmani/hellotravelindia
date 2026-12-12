import type { Metadata, Viewport } from "next";
import { business } from "@/data/business";
import { GoogleAnalytics } from "@/components/google-analytics";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: "Hello Travel India | Private Kashmir Tours & Cabs", template: "%s | Hello Travel India" },
  description: "Discover Kashmir with thoughtful private tours, trusted local hosts, and comfortable cabs from Hello Travel India, Srinagar.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.name,
    title: "Hello Travel India | Private Kashmir Tours & Cabs",
    description: "Your Kashmir story, thoughtfully planned by local hosts in Srinagar.",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: { card: "summary_large_image", title: "Hello Travel India", description: "Private Kashmir tours and cabs, thoughtfully planned." },
};

export const viewport: Viewport = { themeColor: "#FAF9F6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${business.siteUrl}/#travel-agency`,
    name: business.name,
    telephone: [...business.phones],
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nowgam near railway station",
      addressLocality: "Srinagar",
      addressRegion: "Jammu & Kashmir",
      postalCode: "190015",
      addressCountry: "IN",
    },
    areaServed: [...business.destinations],
    url: business.siteUrl,
  };

  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

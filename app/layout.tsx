import type { Metadata } from "next";
import { images, SiteFooter, SiteHeader } from "./components/site-chrome";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anjali Sain | Bridal Makeup Artist in Bharatpur, Gurugram & Delhi NCR",
  description: "Skin-first bridal makeup and soft glam by Anjali Sain for weddings in Bharatpur, Gurugram, and across Delhi NCR.",
  applicationName: "Anjali Sain Beauty",
  category: "Beauty & personal care",
  openGraph: { siteName: "Anjali Sain Beauty", type: "website", locale: "en_IN", images: [{ url: images.hero, width: 1200, height: 630, alt: "Anjali Sain bridal makeup artistry" }] },
  twitter: { card: "summary_large_image", images: [images.hero] },
};

const artistSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#artist`,
      name: "Anjali Sain",
      jobTitle: "Bridal Makeup Artist",
      description: "Bridal and soft glam makeup artist serving Bharatpur, Gurugram, and Delhi NCR.",
      knowsAbout: ["Bridal makeup", "Soft glam makeup", "Editorial makeup artistry"],
      url: siteUrl,
    },
    {
      "@type": "Service",
      name: "Bridal and Soft Glam Makeup Artistry",
      serviceType: "Bridal makeup, wedding makeup, soft glam, and makeup trials",
      provider: { "@id": `${siteUrl}/#artist` },
      areaServed: [
        { "@type": "City", name: "Bharatpur", containedInPlace: { "@type": "AdministrativeArea", name: "Rajasthan" } },
        { "@type": "City", name: "Gurugram", containedInPlace: { "@type": "AdministrativeArea", name: "Haryana" } },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-IN" data-scroll-behavior="smooth"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(artistSchema) }}/><SiteHeader/>{children}<SiteFooter/></body></html>;
}

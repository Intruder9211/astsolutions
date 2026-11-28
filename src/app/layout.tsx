import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteLoader from "@/components/SiteLoader";
import { InquiryProvider } from "@/components/InquiryDrawer";
import { SITE_CONFIG } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "AST Solutions | India's Premium Tempo Traveller & Cab Service",
    template: "%s | AST Solutions",
  },
  description:
    "Explore More. Live More. Book verified Tempo Travellers, Force Urbania, Innova Crysta & Luxury Cabs across Delhi NCR & Pan-India with AST Solutions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: "AST Solutions",
    title: "AST Solutions | India's Premium Tempo Traveller & Cab Service",
    description:
      "500+ GPS-secured vehicles, 26+ years of excellence, 24x7 support. Local, outstation, airport, corporate & wedding travel across Pan-India.",
    images: [{ url: "/images/gallery/33.webp", width: 1200, height: 800, alt: "AST Solutions Fleet" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    telephone: [SITE_CONFIG.primaryPhone, SITE_CONFIG.secondaryPhone],
    email: SITE_CONFIG.emails.head,
    founder: SITE_CONFIG.founder,
    areaServed: "India",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.offices.branch.address,
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.offices.head.address,
        addressLocality: "Ghaziabad",
        addressCountry: "IN",
      },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="antialiased bg-[var(--bg)] text-[var(--ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <InquiryProvider>
          <SiteLoader />
          <SmoothScroll>
            <Header />
            {children}
            <Footer />
          </SmoothScroll>
        </InquiryProvider>
      </body>
    </html>
  );
}

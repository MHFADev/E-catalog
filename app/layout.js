import "./globals.css";
import { Manrope, Sora } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import OnboardingGate from "@/components/onboarding/OnboardingGate";
import CookieConsent from "@/components/common/CookieConsent";
import { getSiteUrl } from "@/lib/siteUrl";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const siteOrigin = getSiteUrl();

const SITE_DESCRIPTION =
  "Katalog digital UMKM Kemayoran, Gunung Putri, Bogor: kuliner, camilan, frozen food, hampers, dan kebutuhan harian dari 30+ usaha lokal terverifikasi. Pesan langsung via WhatsApp.";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "UMKM Kemayoran — Katalog Digital Produk Lokal Gunung Putri, Bogor",
    template: "%s | UMKM Kemayoran",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: siteOrigin },
  keywords: [
    "UMKM Kemayoran",
    "UMKM Gunung Putri",
    "UMKM Bogor",
    "UMKM Ciangsana",
    "UMKM Kabupaten Bogor",
    "katalog UMKM",
    "katalog produk lokal",
    "produk UMKM Bogor",
    "kuliner Kemayoran",
    "kuliner Gunung Putri",
    "jajanan Kemayoran",
    "camilan Kemayoran",
    "oleh-oleh Gunung Putri",
    "oleh-oleh Bogor",
    "hampers Bogor",
    "frozen food Gunung Putri",
    "masakan siap saji Bogor",
    "sembako Kemayoran",
    "kerajinan tangan Bogor",
    "UMKM terdekat",
    "belanja produk lokal",
    "produk lokal Bogor",
    "UMKM Jawa Barat",
    "makanan khas Bogor",
    "daftar UMKM Gunung Putri",
  ],
  category: "shopping",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "UMKM Kemayoran",
    url: siteOrigin,
    title: "UMKM Kemayoran — Katalog Digital Produk Lokal",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${siteOrigin}/icon.png`,
        alt: "UMKM Kemayoran — Katalog Digital Produk Lokal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UMKM Kemayoran — Katalog Digital Produk Lokal",
    description: SITE_DESCRIPTION,
    images: [`${siteOrigin}/icon.png`],
  },
  other: {
    "geo.region": "ID-JB",
    "geo.placename": "Gunung Putri, Kabupaten Bogor, Jawa Barat",
    "content-language": "id",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteOrigin}/#organization`,
        name: "UMKM Kemayoran",
        url: siteOrigin,
        logo: `${siteOrigin}/icon.png`,
        description:
          "Katalog digital produk dan usaha lokal UMKM Kemayoran, Kecamatan Gunung Putri, Kabupaten Bogor.",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+62-813-1494-6638",
          contactType: "customer service",
          areaServed: "ID",
          availableLanguage: ["id"],
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteOrigin}/#localbusiness`,
        name: "UMKM Kemayoran — Katalog Digital Produk Lokal",
        url: siteOrigin,
        logo: `${siteOrigin}/icon.png`,
        image: `${siteOrigin}/icon.png`,
        description: SITE_DESCRIPTION,
        priceRange: "Rp",
        telephone: "+62-813-1494-6638",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kemayoran, Ciangsana",
          addressLocality: "Gunung Putri",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Kemayoran, Ciangsana" },
          { "@type": "AdministrativeArea", name: "Kecamatan Gunung Putri" },
          { "@type": "AdministrativeArea", name: "Kabupaten Bogor" },
          { "@type": "AdministrativeArea", name: "Cileungsi" },
          { "@type": "AdministrativeArea", name: "Citeureup" },
        ],
        parentOrganization: { "@id": `${siteOrigin}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: "UMKM Kemayoran",
        url: siteOrigin,
        inLanguage: "id-ID",
        publisher: { "@id": `${siteOrigin}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteOrigin}/catalog?search={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="id">
      <head />
      <body className={`${manrope.variable} ${sora.variable}`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <OnboardingGate />
        <Navbar />
        <PageTransition>
          <main className="min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}

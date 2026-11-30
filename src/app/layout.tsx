import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Manrope, Newsreader, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeaderChromeProvider } from "@/components/headers/useHeaderChrome";
import { MobileStickyCtas } from "@/components/MobileStickyCtas";
import { site } from "@/content/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#c8e6d0" },
    { media: "(prefers-color-scheme: dark)", color: "#c8e6d0" },
  ],
  viewportFit: "cover",
};

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

const lead = Newsreader({
  variable: "--font-lead",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

function requestOrigin(headerList: Headers) {
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  if (!host) return site.url;
  const proto =
    headerList.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");
  return `${proto}://${host}`;
}

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const origin = requestOrigin(headerList);
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  const previewHost = host.endsWith(".vercel.app");

  return {
  metadataBase: new URL(origin),
  title: {
    default: `${site.legalName} | Private Dentist Banbury`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [
    "private dentist Banbury",
    "dental practice Banbury",
    "45 The Green",
    "dental implants Banbury",
    "cosmetic dentist Banbury",
    "Denplan Banbury",
    "emergency dentist Banbury",
    "family dentist Banbury",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.operator,
  category: "health",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.legalName} | Private Dentist Banbury`,
    description: site.description,
    url: origin,
    siteName: site.legalName,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 4794,
        height: 3196,
        alt: "45 The Green Dental Practice exterior in Banbury",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.legalName} | Private Dentist Banbury`,
    description: site.description,
    images: ["/images/hero.jpg"],
  },
  robots: previewHost
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo-512.png", type: "image/png" }],
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  };
}

function siteJsonLd(origin: string) {
  return {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${origin}/#dentist`,
  name: site.legalName,
  legalName: site.operator,
  image: [`${origin}/images/hero.jpg`, `${origin}/images/logo.png`],
  logo: `${origin}/images/logo.png`,
  url: origin,
  telephone: site.phone,
  email: site.email,
  priceRange: "££",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.mapsLink,
  areaServed: [
    {
      "@type": "City",
      name: "Banbury",
    },
    {
      "@type": "AdministrativeArea",
      name: "Oxfordshire",
    },
  ],
  medicalSpecialty: [
    "Dentistry",
    "CosmeticDentistry",
    "OralSurgery",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday"],
      opens: "08:30",
      closes: "18:15",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Wednesday",
      opens: "08:30",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Thursday",
      opens: "08:30",
      closes: "17:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "08:30",
      closes: "17:00",
    },
  ],
  sameAs: [site.instagramHref],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: ["English"],
    },
  ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const origin = requestOrigin(await headers());
  const jsonLd = siteJsonLd(origin);

  return (
    <html lang="en-GB">
      <body
        className={`${display.variable} ${lead.variable} ${sans.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <HeaderChromeProvider>
          <Header />
          <main className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileStickyCtas />
        </HeaderChromeProvider>
      </body>
    </html>
  );
}

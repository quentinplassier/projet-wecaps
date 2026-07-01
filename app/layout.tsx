import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { MotionProvider } from "@/components/motion-config";
import { PartnerFormProvider } from "@/components/partner-form";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

export const viewport: Viewport = {
  themeColor: "#090a10",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Capsules de repos premium en aéroport`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "capsule de sieste aéroport",
    "sleep pod aéroport",
    "capsule de repos CDG",
    "dormir à l'aéroport Paris",
    "sieste escale",
    "nap capsule Roissy Orly",
    "repos voyageur d'affaires",
    "WeCap's",
  ],
  authors: [{ name: SITE.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Transformez l'attente en détente`,
    description: SITE.description,
    images: [{ url: "/brand/wecaps-logo-slogan.jpg", width: 1200, height: 800, alt: "WeCap's — Turn wait into rest" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Capsules de repos en aéroport`,
    description: SITE.description,
    images: ["/brand/wecaps-logo-slogan.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/brand/wecaps-logo.png",
  },
  category: "travel",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  email: SITE.email,
  slogan: SITE.taglineEn,
  description: SITE.description,
  logo: `${SITE.url}/brand/wecaps-logo.png`,
  areaServed: ["Paris-Charles de Gaulle", "Paris-Orly", "Nice Côte d'Azur", "Lyon-Saint-Exupéry"],
  knowsAbout: ["sleep pods", "airport rest", "capsule hôtel", "travel wellness"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-navy-900 text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain" aria-hidden />
        <MotionProvider>
          <PartnerFormProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </PartnerFormProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

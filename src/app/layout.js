import "./globals.css";
import { Space_Grotesk, Inter, JetBrains_Mono, Yellowtail } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { brand, seo, pageSeo, contact } from "@/data/site";

// Self-hosted at build time; exposed as CSS variables that globals.css maps to --font-display/body/mono
const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--nf-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--nf-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--nf-mono", display: "swap" });

// Flowing script for single accent words on the CARGO scene (dusk)
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--nf-script", display: "swap" });

const SITE = brand.url;
const { title: TITLE, description: DESCRIPTION } = pageSeo.home;

// Social card: src/app/opengraph-image.png (file convention, adds og:image automatically).
// Site-wide defaults. pageSeo titles (@/data/site) already carry the brand, so there is no title template.
// Each page sets its own title, description and alternates.canonical (a root canonical of "/" would point every page at home).
export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: brand.name,
  keywords: seo.keywords,
  authors: [{ name: brand.name, url: SITE }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE,
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/brand/apple-touch-icon.png" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F9F6",
  colorScheme: "light",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  url: SITE,
  logo: `${SITE}/brand/voltava-logo.svg`,
  description: DESCRIPTION,
  email: contact.email.display,
  telephone: contact.phone.display,
  address: {
    "@type": "PostalAddress",
    addressLocality: contact.address.city,
    postalCode: contact.address.postalCode,
    addressCountry: "IN",
  },
  contactPoint: [
    { "@type": "ContactPoint", telephone: contact.phone.display, email: contact.email.display, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

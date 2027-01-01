import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnalyticsBeacon from "@/components/AnalyticsBeacon";
import { SITE } from "@/lib/data";

export const viewport: Viewport = {
  themeColor: "#101813",
  width: "device-width", initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "UNIFYX — Technology That Moves Your Business Forward | Zimbabwe", template: "%s | UNIFYX Zimbabwe" },
  description: "UNIFYX is a Zimbabwean software development company building custom business management systems, inventory, sales and workforce systems, web applications and business automation. Technology designed around the way your business works.",
  keywords: ["software development company Zimbabwe", "business management systems Zimbabwe", "custom software development Zimbabwe", "inventory management systems Zimbabwe", "fuel station management software", "web application development Zimbabwe", "business automation Zimbabwe"],
  authors: [{ name: "UNIFYX" }],
  openGraph: {
    type: "website", siteName: "UNIFYX", locale: "en_ZW", url: SITE.url,
    title: "UNIFYX — Technology That Moves Your Business Forward",
    description: "Custom business management systems that simplify operations, improve efficiency and give businesses better control. Designed and developed in Zimbabwe.",
  },
  twitter: { card: "summary_large_image", title: "UNIFYX — BUILD. CONNECT. TRANSFORM.", description: SITE.strapline },
  robots: { index: true, follow: true },
  icons: { icon: "/unifyx-icon.png", apple: "/unifyx-icon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService", "@id": `${SITE.url}/#org`, name: "UNIFYX",
      slogan: "BUILD. CONNECT. TRANSFORM.", description: "Zimbabwean software development and digital solutions company specialising in custom business management systems.",
      url: SITE.url, areaServed: "Zimbabwe",
      knowsAbout: ["Custom software development", "Business management systems", "Inventory management systems", "Fuel station management software", "Web application development", "Business automation"],
    },
    {
      "@type": "WebSite", name: "UNIFYX", url: SITE.url, publisher: { "@id": `${SITE.url}/#org` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZW">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">Skip to main content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <AnalyticsBeacon />
      </body>
    </html>
  );
}

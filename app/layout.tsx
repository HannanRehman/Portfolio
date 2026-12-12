import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { site, services } from "./content";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Full-Stack Web Developer in Hyderabad, Pakistan`,
  description: site.description,
  keywords: [
    "full stack developer",
    "web developer Hyderabad",
    "Next.js developer",
    "React developer",
    "website development",
    "web app development",
    "SaaS development",
    "website maintenance",
  ],
  openGraph: {
    title: `${site.name}, ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: ["/work/applicant-portal.png"],
  },
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name}, ${site.role}`,
  url: site.url,
  email: site.email,
  telephone: site.phoneDisplay.replace(/\s/g, ""),
  description: site.description,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Sindh", addressCountry: "PK" },
  founder: { "@type": "Person", name: site.name, jobTitle: site.role, sameAs: [site.github, site.upwork].filter(Boolean) },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web development services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.summary } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

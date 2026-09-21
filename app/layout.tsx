import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const SITE_URL = "https://ronjames.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ron James — AI-Driven Growth Marketing & AIOS Architect",
    template: "%s · Ron James",
  },
  description:
    "Ron James builds AI-enhanced marketing systems and AIOS workflows that scale revenue through data, creativity, and automation. San Diego, CA.",
  keywords: [
    "Ron James",
    "AI marketing",
    "AIOS",
    "marketing automation",
    "growth marketing",
    "predictive analytics",
    "head of marketing consultant",
    "San Diego marketing",
  ],
  authors: [{ name: "Ron James", url: SITE_URL }],
  creator: "Ron James",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Ron James — AI-Driven Growth Marketing & AIOS Architect",
    description:
      "Building AI-enhanced marketing engines for high-growth teams. Predictive systems, automation, and the AIOS playbook.",
    siteName: "Ron James",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ron James — AI-Driven Growth Marketing & AIOS Architect",
    description:
      "Building AI-enhanced marketing engines for high-growth teams.",
    creator: "@ronjamesapp",
  },
  robots: { index: true, follow: true },
  category: "business",
};

const schemaPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ron James",
  url: SITE_URL,
  email: "mailto:rj@ronjames.app",
  telephone: "+1-310-748-8758",
  jobTitle: "AI-Driven Growth Marketing Leader & AIOS Architect",
  description:
    "Marketing leader and systems architect building AI-enhanced growth engines, predictive analytics, and AIOS workflows for high-growth teams.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US",
  },
  knowsAbout: [
    "AI Marketing",
    "AIOS",
    "Growth Marketing",
    "Marketing Automation",
    "Predictive Analytics",
    "HubSpot",
    "Marketo",
    "Salesforce",
    "GA4",
    "Vertex AI",
    "Large Language Models",
  ],
  sameAs: [
    "https://www.linkedin.com/in/ronjames/",
  ],
};

const schemaService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ron James — AI Marketing & AIOS Studio",
  url: SITE_URL,
  email: "mailto:rj@ronjames.app",
  telephone: "+1-310-748-8758",
  priceRange: "$$$",
  areaServed: { "@type": "AdministrativeArea", name: "United States" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US",
  },
  founder: { "@type": "Person", name: "Ron James" },
  serviceType: [
    "AI Marketing Strategy",
    "AIOS Implementation",
    "Marketing Automation",
    "Predictive Analytics",
    "Growth Marketing",
    "Demand Generation",
    "Brand Strategy",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Engagements",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Marketing Audit",
          description:
            "Diagnostic of your current marketing stack, automation gaps, and AI opportunity surface area.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AIOS Implementation",
          description:
            "Design and rollout of an AI Operating System tailored to your team's workflows and revenue model.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Fractional Head of Marketing",
          description:
            "Senior marketing leadership embedded with your team for a defined growth window.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaService) }}
        />
      </head>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

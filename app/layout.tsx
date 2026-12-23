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
    default: "Ronzo Marketing Group: AI-Native Marketing and Custom Software",
    template: "%s · Ronzo Marketing Group",
  },
  description:
    "Ronzo Marketing Group Inc, founded by Ron James, is an AI-native marketing group for brands and SMBs: brand, growth and performance marketing, plus custom software and support. San Diego, CA.",
  keywords: [
    "Ron James",
    "Ronzo Marketing Group Inc",
    "custom software development",
    "software support and maintenance",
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
    title: "Ronzo Marketing Group: AI-Native Marketing and Custom Software",
    description:
      "Brand, growth and performance marketing, plus custom web and iPhone apps, from Ronzo Marketing Group Inc.",
    siteName: "Ronzo Marketing Group",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ronzo Marketing Group: AI-Native Marketing and Custom Software",
    description:
      "Custom web and iPhone apps, AI workflows and growth marketing.",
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
  name: "Ronzo Marketing Group Inc",
  legalName: "Ronzo Marketing Group Inc",
  url: SITE_URL,
  email: "mailto:rj@ronjames.app",
  telephone: "+1-310-748-8758",
  priceRange: "$$$",
  areaServed: { "@type": "AdministrativeArea", name: "United States" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "2869 Historic Decatur Rd",
    addressLocality: "San Diego",
    addressRegion: "CA",
    postalCode: "92106",
    addressCountry: "US",
  },
  founder: { "@type": "Person", name: "Ron James" },
  serviceType: [
    "Custom Software Development",
    "Software Support and Maintenance",
    "Forward-Deployed Engineering",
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
          name: "Custom Software Development and Support",
          description:
            "Design, build, hosting and ongoing support of custom web and iPhone apps.",
        },
      },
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

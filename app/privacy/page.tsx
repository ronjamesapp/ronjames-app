import type { Metadata } from "next";
import Policy from "@/components/policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ronzo Marketing Group Inc collects, uses and shares information on ronjames.app.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    heading: "What this covers",
    body: [
      "This policy covers ronjames.app and invoices from Ronzo Marketing Group Inc. Apps we build for clients have their own privacy policies.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "When you use the contact form or email us, we receive your name, email address and message. When you book a session, Google Calendar collects the details you enter and shares the booking with us.",
      "When you pay an invoice, we receive your billing contact details and a record of the payment.",
      "We may use Vercel Web Analytics to measure visits to the site, such as pages viewed, referring site, device type and approximate location.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use this information to reply to you, provide our services, send invoices, keep business records and improve the site. We do not sell your information or use it for advertising.",
    ],
  },
  {
    heading: "Online payments",
    body: [
      "Online payments are processed by Stripe. You enter your bank or card details on Stripe’s secure payment page, and we do not store full card or bank account numbers from those payments.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We share information only with service providers that help us run the business, such as Vercel for hosting, Google for email and booking and Stripe for payments, or when the law requires it.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "Email us to ask for a copy of your information, or to have it corrected or deleted. We may need to keep some records, such as invoices, for tax and legal reasons.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Policy
      title="Privacy policy"
      updated="December 22, 2026"
      sections={SECTIONS}
    />
  );
}

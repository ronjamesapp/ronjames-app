import type { Metadata } from "next";
import Policy from "@/components/policy";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description:
    "How refunds and cancellations work for software and services from Ronzo Marketing Group Inc.",
  alternates: { canonical: "/refunds" },
};

const SECTIONS = [
  {
    heading: "Cancelling a support plan",
    body: [
      "You can cancel a monthly or annual plan at any time by emailing us. Your service continues to the end of the period you have paid for, and you will not be billed again.",
    ],
  },
  {
    heading: "Cancelling a project",
    body: [
      "You can cancel a software project at any time by emailing us. We stop work and bill only for work completed up to that day. If your deposit is more than the work completed, we refund the difference.",
    ],
  },
  {
    heading: "Refunds",
    body: [
      "Completed work and plan periods that have already started are not refundable. If we billed you by mistake or charged you twice, we refund the full amount of the error.",
      "To ask for a refund, email us with your invoice number. Approved refunds go back to the payment method you used.",
    ],
  },
  {
    heading: "Delivery",
    body: [
      "Software and services are delivered online, on the schedule in your quote. We do not ship physical goods, so there is nothing to return.",
    ],
  },
  {
    heading: "Signed agreements",
    body: [
      "If you have a signed agreement with us and it says something different, the agreement applies.",
    ],
  },
];

export default function RefundsPage() {
  return (
    <Policy
      title="Refund and cancellation policy"
      updated="December 22, 2026"
      sections={SECTIONS}
    />
  );
}

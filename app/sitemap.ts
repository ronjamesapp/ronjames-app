import type { MetadataRoute } from "next";
import { CARDS } from "@/lib/learn/cards";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ronjames.app";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/software`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/learn-something`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    ...CARDS.map((c) => ({ url: `${base}/learn-something/${c.key}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.4 })),
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/refunds`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}

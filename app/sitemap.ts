import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: brand.siteURL, changeFrequency: "monthly", priority: 1 },
    { url: `${brand.siteURL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}

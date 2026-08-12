import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://techenjaz.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },{ url: "https://techenjaz.com/privacy", lastModified: new Date(), priority: .3 },{ url: "https://techenjaz.com/terms", lastModified: new Date(), priority: .3 }];
}
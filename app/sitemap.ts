import type { MetadataRoute } from "next";
import { CAREERS_UPDATED, CONTENT_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: CONTENT_UPDATED,
    },
    {
      url: `${SITE_URL}/careers`,
      lastModified: CAREERS_UPDATED,
    },
  ];
}

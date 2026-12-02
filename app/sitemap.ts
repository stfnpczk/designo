import type { MetadataRoute } from "next";

import { categories } from "@/data/categories";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...categories.map((category) => `/${category.slug}`),
    "/about",
    "/locations",
    "/contact",
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}

import type { MetadataRoute } from "next";
import { posts, postPath, photoPath } from "@/lib/journal";
import { site, alternates } from "@/lib/seo";
import { languages, localPath, keys } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...languages.flatMap(lang => keys.map(page => ({
      url: site + localPath(lang, page),
      alternates: { languages: alternates(page) },
      ...(page === "product" ? { images: [site + "/images/can-persian.webp"] } : {}),
    }))),
    ...posts.map(post => ({
      url: site + postPath(post),
      lastModified: post.published,
      images: [site + photoPath(post)],
    })),
  ];
}

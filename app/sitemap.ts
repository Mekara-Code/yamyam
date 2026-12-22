import type { MetadataRoute } from "next";
import { posts, postPath, photoPath } from "@/lib/journal";
import { site } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site + "/" },
    { url: site + "/about/" },
    { url: site + "/blog/" },
    ...posts.map(post => ({
      url: site + postPath(post),
      lastModified: post.published,
      images: [site + photoPath(post)],
    })),
  ];
}

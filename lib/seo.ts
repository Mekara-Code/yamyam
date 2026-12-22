import type { Metadata } from "next";
import { email, phone } from "./contact";

export const site = "https://www.yamyamgroup.com";
export const publisher = {
  "@type": "Organization",
  "@id": site + "/#organization",
  name: "یام‌یام",
  url: site + "/",
  logo: { "@type": "ImageObject", url: site + "/images/yamyam-logo.png" },
  telephone: phone,
  email,
};

export function pageMetadata(path: string, title: string, description: string, image: string, published?: string): Metadata {
  const url = site + path;
  const images = [{ url: site + image, alt: title }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: published ? "article" : "website",
      ...(published && { publishedTime: published }),
      title, description, siteName: "یام‌یام", url, locale: "fa_IR", images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

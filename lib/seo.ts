import type { Metadata } from "next";
import { email, phone } from "./contact";
import { keys, languages, localPath, routes, type Lang, type PageKey } from "./routes";

export const site = "https://www.yamyamgroup.com";
export const publisher = {
  "@type": "Organization", "@id": site + "/#organization",
  name: "یام‌یام", alternateName: ["Yam Yam", "یام یام", "يام يام", "Ям Ям"],
  url: site + "/",
  logo: { "@type": "ImageObject", url: site + "/images/yamyam-logo.png" },
  telephone: phone, email,
};

export function alternates(page: PageKey) {
  return {
    ...Object.fromEntries(languages.map(lang => [lang, site + localPath(lang, page)])),
    "x-default": site + routes[page],
  };
}

export function pageMetadata(path: string, title: string, description: string, image: string, published?: string, lang: Lang = "fa"): Metadata {
  const url = site + path;
  const page = keys.find(key => localPath(lang, key) === path);
  const images = [{ url: site + image, alt: title }];
  return {
    title, description,
    alternates: { canonical: url, languages: page ? alternates(page) : undefined },
    openGraph: {
      type: published ? "article" : "website",
      ...(published && { publishedTime: published }),
      title, description, siteName: lang === "fa" ? "یام‌یام" : "Yam Yam", url,
      locale: { fa: "fa_IR", ar: "ar_SA", en: "en_US", ru: "ru_RU" }[lang], images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function crumbs(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site + path })),
  };
}

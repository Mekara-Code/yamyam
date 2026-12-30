import type { Metadata } from "next";
import { email, instagram, phone } from "./contact";
import { keys, labels, languages, localPath, routes, type Lang, type PageKey } from "./routes";

export const site = "https://www.yamyamgroup.com";
const logoPath = "/images/yamyam-logo.png";
const identity = {
  name: labels.fa.brand,
  alternateName: [labels.en.brand, "یام‌یام", labels.ar.brand, "Ям Ям"],
  url: site + "/",
};
export const brand = {
  "@type": "Brand", "@id": site + "/#brand",
  ...identity, logo: site + logoPath, sameAs: [instagram],
};
export const publisher = {
  "@type": "Organization", "@id": site + "/#organization",
  ...identity, brand,
  logo: { "@type": "ImageObject", url: site + logoPath, width: 300, height: 300 },
  telephone: phone, email, sameAs: [instagram],
};
export const website = {
  "@type": "WebSite", "@id": site + "/#website",
  ...identity, inLanguage: languages,
  publisher: { "@id": publisher["@id"] },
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
    icons: {
      icon: { url: logoPath, type: "image/png", sizes: "300x300" },
      apple: { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    },
    alternates: { canonical: url, languages: page ? alternates(page) : undefined },
    openGraph: {
      type: published ? "article" : "website",
      ...(published && { publishedTime: published }),
      title, description, siteName: labels[lang].brand, url,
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

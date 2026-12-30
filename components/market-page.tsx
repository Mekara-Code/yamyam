import Image from "next/image";
import { ArrowUpRight, Mail, Phone, PackageOpen } from "lucide-react";
import { email, phone } from "@/lib/contact";
import { actions, fa, type Market } from "@/lib/market";
import en from "@/lib/international";
import ru from "@/lib/market-ru";
import ar from "@/lib/market-ar";
import { labels, localPath, type Lang, type PageKey } from "@/lib/routes";
import { brand, crumbs, pageMetadata, publisher, site, website } from "@/lib/seo";
import { StructuredData } from "./structured-data";
import { PackCalculator } from "./pack-calculator";
import { Languages } from "./site-shell";
import styles from "./market.module.css";

const markets = { fa, en, ar, ru } satisfies Record<Lang, Market>;
const specs = {
  fa: ["وزن خالص", "قوطی در کارتن", "وزن خالص کارتن", "بریکس بدون نمک", "گرم", "کیلوگرم"],
  ar: ["الوزن الصافي", "علبة في الكرتونة", "وزن الكرتونة الصافي", "بريكس دون الملح", "غ", "كغ"],
  ru: ["Масса нетто", "Банок в коробке", "Нетто в коробке", "Брикс без соли", "г", "кг"],
  en: ["Net weight", "Cans per case", "Case net weight", "Brix excl. salt", "g", "kg"],
};
function art(page: PageKey, lang: Lang) {
  if (page === "small") return "/images/tomato-story/tomato-hero.webp";
  if (page === "blog") return "/images/journal/pasta-720.webp";
  if (page === "about") return "/images/tomato-story/kitchen.webp";
  if (page === "wholesale" || page === "export") return "/images/tomato-story/grocery.webp";
  return lang === "fa" ? "/images/can-persian.webp" : "/images/can-english.webp";
}

export function marketMetadata(page: PageKey, lang: Lang = "fa") {
  const { title, intro } = markets[lang][page];
  const fullTitle = title.includes(labels[lang].brand) ? title : title + " | " + labels[lang].brand;
  return pageMetadata(localPath(lang, page), fullTitle, intro, art(page, lang), undefined, lang);
}

export function PackLinks({ lang }: { lang: Lang }) {
  const ui = labels[lang];
  return <div className={styles.packs}>
    {(["small", "product"] as const).map(page => (
      <a key={page} href={localPath(lang, page)}>
        <Image src={art(page, lang)} alt="" width={100} height={110} />
        <span><strong>{ui[page]}</strong><bdi dir="ltr">12 × {page === "small" ? "400 g · 4.8 kg" : "800 g · 9.6 kg"}</bdi></span>
        <ArrowUpRight aria-hidden="true" />
      </a>
    ))}
  </div>;
}

export function MarketPage({ page, lang = "fa" }: { page: PageKey; lang?: Lang }) {
  const ui = labels[lang];
  const words = actions[lang];
  const { title, intro, sections } = markets[lang][page];
  const path = (key: PageKey) => localPath(lang, key);
  const url = site + path(page);
  const product = page === "product" || page === "small";
  const trade = page === "wholesale" || page === "export";
  const weight = page === "small" ? 400 : 800;
  const stats = specs[lang];
  const n = new Intl.NumberFormat(lang);
  const values = [n.format(weight) + " " + stats[4], n.format(12), n.format(weight * 12 / 1000) + " " + stats[5], n.format(25)];
  const photo = art(page, lang);
  const trail: PageKey[] = page === "home" ? [] : product ? ["home", "products", page] : ["home", page];
  const contact = page === "contact" || trade || product;
  const related: PageKey[] = product ? [page === "small" ? "product" : "small", "wholesale", "blog"]
    : trade ? ["products", page === "export" ? "wholesale" : "export", "contact"]
    : page === "blog" ? ["product", "small", "about"] : ["wholesale", "export", page === "contact" ? "products" : "contact"];
  const isScene = trade || page === "about" || page === "blog";
  const entity = product ? {
    "@type": "Product", "@id": url + "#product", name: title, url, description: intro,
    brand: { "@id": brand["@id"] },
    ...(page === "product" && { image: [site + photo] }),
    weight: { "@type": "QuantitativeValue", value: weight, unitCode: "GRM" },
    countryOfOrigin: { "@type": "Country", name: "Iran" },
    additionalProperty: stats.slice(1,4).map((name, i) => ({ "@type": "PropertyValue", name, value: values[i+1] })),
  } : {
    "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage"
      : page === "products" ? "CollectionPage" : "WebPage",
    url, name: title, description: intro, inLanguage: lang, publisher: { "@id": publisher["@id"] },
    isPartOf: { "@id": website["@id"] },
    ...(page === "about" || page === "contact" || page === "home"
      ? { mainEntity: { "@id": publisher["@id"] } }
      : { about: { "@id": brand["@id"] } }),
  };
  return (
    <div className={styles.page}>
      <StructuredData data={{ "@graph": [publisher, entity, ...(trail.length ? [crumbs(trail.map(key => [ui[key], path(key)]))] : [])] }} />
      <div className={styles.wrap}>
        <div className={styles.head}>
          <nav className={styles.trail} aria-label={ui.links}>
            {trail.slice(0, -1).map(key => <a key={key} href={path(key)}>{ui[key]}</a>)}
            <span>{product ? (weight + " g") : page === "home" ? ui.brand : ui[page]}</span>
          </nav>
          <Languages lang={lang} page={page} />
        </div>
        <div className={styles.hero}>
          <div className={styles.intro}>
            <h1>{title}</h1>
            <p>{intro}</p>
            <div className={styles.buttons}>
              {contact ? <>
                <a className={styles.primary} href={`mailto:${email}?subject=${encodeURIComponent(title)}`}><Mail size={18}/>{page === "contact" ? words.write : words.ask}</a>
                <a href={`tel:${phone}`}><Phone size={16}/><bdi dir="ltr">{phone}</bdi></a>
              </> : <>
                <a className={styles.primary} href={page === "products" ? "#packs" : path("products")}><PackageOpen size={19}/>{page === "products" ? words.spec : ui.products}</a>
                <a href={path("wholesale")}>{ui.wholesale} <ArrowUpRight size={17}/></a>
              </>}
            </div>
            {contact && <a className={styles.email} dir="ltr" href={`mailto:${email}`}>{email}</a>}
          </div>
          <div className={isScene ? styles.scene : styles.visual}>
            <Image src={photo} alt={page === "product" || page === "home" || page === "products" ? ui.product : ""}
              width={720} height={720} loading="eager" fetchPriority="high" />
          </div>
        </div>
        {product && <dl className={styles.stats}>
          {values.map((value,i) => <div key={i}><dt>{stats[i]}</dt><dd>{value}</dd></div>)}
        </dl>}
        {(page === "products" || page === "home" || trade) && <div id="packs"><PackLinks lang={lang} /></div>}
        {trade && <PackCalculator lang={lang} />}
        {page === "products" && <a className={styles.quote} href={path("wholesale") + "#calculate"}>{ui.wholesale} · {words.ask} <ArrowUpRight size={17} /></a>}
        <div className={styles.details}>
          {sections.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
        </div>
        {lang === "fa" && <nav className={styles.related} aria-label="مطالب مرتبط">
          <a href="/blog/tomato-paste-brix/">بریکس رب چیست؟</a>
          <a href="/blog/store-opened-tomato-paste/">نگهداری رب</a>
          <a href="/blog/buy-tomato-paste-wholesale/">راهنمای خرید عمده</a>
          <a href="/blog/tomato-paste-export-checklist/">راهنمای استعلام صادرات</a>
        </nav>}
        <nav className={styles.related} aria-label={words.explore}>
          {related.map(key => <a key={key} href={path(key)}>{ui[key]} <ArrowUpRight size={18}/></a>)}
        </nav>
      </div>
    </div>
  );
}

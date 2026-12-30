import { PackLinks } from "@/components/market-page";
import { Languages } from "@/components/site-shell";
import { fa } from "@/lib/market";
import styles from "@/components/market.module.css";
import { VideoStory } from "@/components/video-story";
import { Journal } from "@/components/journal";
import { AboutSection } from "@/components/about-section";
import { StructuredData } from "@/components/structured-data";
import { brand, pageMetadata, publisher, site, website } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  fa.home.title,
  fa.home.intro,
  "/images/yamyam-hero-splash-v3.webp",
);

export default function Home() {
  return (
    <>
      <StructuredData data={{
        "@graph": [
          publisher,
          website,
          {
            "@type": "WebPage", "@id": site + "/#homepage", url: site + "/",
            name: fa.home.title, description: fa.home.intro, inLanguage: "fa-IR",
            isPartOf: { "@id": website["@id"] },
            about: { "@id": brand["@id"] },
            mainEntity: { "@id": publisher["@id"] },
            video: { "@id": site + "/#story" },
          },
          {
            "@type": "VideoObject", "@id": site + "/#story",
            name: "داستان رب گوجه‌فرنگی یام یام",
            description: "نمایش غلظت رب گوجه‌فرنگی و قوطی ۸۰۰ گرمی یام یام",
            thumbnailUrl: site + "/videos/yamyam-scroll-desktop-poster.webp?v=2",
            contentUrl: site + "/videos/yamyam-scroll-desktop.mp4?v=2",
            uploadDate: "2026-11-24T22:57:46+03:30",
            publisher: { "@id": publisher["@id"] },
          },
        ],
      }} />
      <link rel="preload" as="image" href="/videos/yamyam-scroll-portrait-poster.webp?v=2"
        media="(max-width: 1024px) and (orientation: portrait)" fetchPriority="high" />
      <VideoStory />
      <Journal />
      <section className={styles.home} aria-labelledby="range">
        <h2 id="range">کدام قوطی برای شما مناسب است؟</h2>
        <p>رب گوجه‌فرنگی یام یام با بریکس ۲۵ بدون احتساب نمک، در دو وزن عرضه می‌شود. هر کارتن ۱۲ قوطی دارد.</p>
        <PackLinks lang="fa" />
        <details><summary>تفاوت قوطی ۴۰۰ و ۸۰۰ گرمی چیست؟</summary>
          <p>اگر هر بار مقدار کمی رب استفاده می‌کنید، قوطی کوچک را انتخاب کنید. قوطی ۸۰۰ گرمی درپوش پلاستیکی دارد و وزن خالص رب در هر کارتن آن ۹٫۶ کیلوگرم است.</p></details>
        <details><summary>بریکس ۲۵ یعنی چه؟</summary>
          <p>بریکس نشان‌دهندهٔ میزان مواد جامد محلول است. روی قوطی ۸۰۰ گرمی یام یام حداقل بریکس بدون احتساب نمک ۲۵ درج شده است.</p></details>
        <details><summary>چطور قیمت عمده و هزینهٔ ارسال را بپرسیم؟</summary>
          <p>در صفحهٔ خرید عمده، تعداد کارتن‌های هر وزن را مشخص کنید و شهر مقصد و تاریخ تحویل را در ایمیل استعلام بنویسید.</p></details>
        <nav className={styles.related} aria-label="خدمات بازرگانی">
          <a href="/products/">محصولات یام یام</a><a href="/wholesale/">محاسبهٔ وزن و خرید عمده</a><a href="/export/">استعلام صادرات</a>
          <a href="/contact/">تماس با یام یام</a>
        </nav>
        <Languages lang="fa" page="home" />
      </section>
      <AboutSection />
    </>
  );
}

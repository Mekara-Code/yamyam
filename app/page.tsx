import { VideoStory } from "@/components/video-story";
import { Journal } from "@/components/journal";
import { AboutSection } from "@/components/about-section";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, publisher, site } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "رب گوجه‌فرنگی یام‌یام | داستان محصول و مجلهٔ آشپزی",
  "رب گوجه‌فرنگی یام‌یام را در داستان تصویری محصول ببینید و با دستورهای آشپزی، از املت قهوه‌خانه‌ای تا سس پاستا، برای وعدهٔ بعدی ایده بگیرید.",
  "/images/yamyam-hero-splash-v3.webp",
);

export default function Home() {
  return (
    <>
      <StructuredData data={{
        "@graph": [
          publisher,
          { "@type": "WebSite", url: site + "/", name: "یام‌یام", inLanguage: "fa-IR",
            publisher: { "@id": publisher["@id"] } },
        ],
      }} />
      <VideoStory />
      <Journal />
      <AboutSection />
    </>
  );
}

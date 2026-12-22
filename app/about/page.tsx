import { AboutSection } from "@/components/about-section";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, publisher, site } from "@/lib/seo";

const title = "دربارهٔ یام‌یام | رب گوجه‌فرنگی و مجلهٔ آشپزی";
const description = "با یام‌یام، رب گوجه‌فرنگی ۸۰۰ گرمی و مجلهٔ آشپزی ما آشنا شوید. برای پرسش دربارهٔ محصول یا همکاری تجاری، راه‌های تماس با یام‌یام را اینجا پیدا کنید.";
export const metadata = pageMetadata("/about/", title, description, "/images/yamyam-hero-splash-v3.webp");

export default function AboutPage() {
  return (
    <>
      <StructuredData data={{
        "@type": "AboutPage",
        url: site + "/about/",
        name: title,
        description,
        inLanguage: "fa-IR",
        mainEntity: publisher,
      }} />
      <AboutSection standalone />
    </>
  );
}

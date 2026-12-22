import Image from "next/image";
import { ArrowLeft, BookOpenText, Mail, Phone } from "lucide-react";
import { StructuredData } from "@/components/structured-data";
import { email, phone } from "@/lib/contact";
import { pageMetadata, publisher, site } from "@/lib/seo";
import styles from "./about.module.css";

const title = "دربارهٔ یام‌یام | رب گوجه‌فرنگی و مجلهٔ آشپزی";
const description = "با یام‌یام، رب گوجه‌فرنگی ۸۰۰ گرمی و مجلهٔ آشپزی ما آشنا شوید. برای پرسش دربارهٔ محصول یا همکاری تجاری، راه‌های تماس با یام‌یام را اینجا پیدا کنید.";
export const metadata = pageMetadata("/about/", title, description, "/images/yamyam-hero-splash-v3.webp");

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <StructuredData data={{
        "@type": "AboutPage",
        url: site + "/about/",
        name: title,
        description,
        inLanguage: "fa-IR",
        mainEntity: publisher,
      }} />
      <section className={styles.story} aria-labelledby="about-title">
        <div className={styles.heading}>
          <p>از گوجه تا سفره</p>
          <h1 id="about-title">دربارهٔ <em>یام‌یام</em></h1>
        </div>
        <div className={styles.photo}>
          <picture>
            <source media="(max-width: 600px)" srcSet="/images/tomato-story/kitchen-small.webp" />
            <Image src="/images/tomato-story/kitchen.webp" width={1536} height={1024}
              alt="بشقاب پاستا با سس گوجه و ریحان تازه روی میز آشپزخانه" loading="eager" fetchPriority="high" />
          </picture>
          <Image className={styles.can} src="/images/tomato-story/can.webp" width={724} height={907}
            alt="قوطی رب گوجه‌فرنگی یام‌یام" loading="eager" />
        </div>
        <div className={styles.copy}>
          <p>
            برای ما در یام‌یام، عطر آشپزخانه از همان لحظه‌ای شروع می‌شود که یک قاشق رب کنار پیازداغ به جلزولز می‌افتد.
            رب گوجه‌فرنگی یام‌یام را در قوطی ۸۰۰ گرمی عرضه می‌کنیم، برای املت صبح جمعه، خورش جاافتادهٔ ظهر و سس پاستای شب.
          </p>
          <p>
            در مجلهٔ یام‌یام از تجربه‌های کوچک آشپزی می‌نویسیم. از کجا بفهمیم رب به اندازهٔ کافی تفت خورده؟
            چطور سس گوجه را به رشته‌های پاستا بچسبانیم؟ برای هر سؤال، راهی پیشنهاد می‌کنیم که بتوانید در آشپزخانهٔ خودتان امتحان کنید.
          </p>
          <div className={styles.links}>
            <a href="/#about">آشنایی با محصول <ArrowLeft size={18} /></a>
            <a href="/blog/"><BookOpenText size={19} /> مجلهٔ یام‌یام</a>
          </div>
        </div>
      </section>
      <section className={styles.contact} aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">با ما در تماس باشید</h2>
          <p>برای پرسش دربارهٔ محصول یا همکاری تجاری با یام‌یام</p>
        </div>
        <address>
          <a href={`tel:${phone}`}><Phone size={19} /><bdi dir="ltr">{phone}</bdi></a>
          <a href={`mailto:${email}`}><Mail size={20} /><bdi dir="ltr">{email}</bdi></a>
        </address>
      </section>
    </div>
  );
}

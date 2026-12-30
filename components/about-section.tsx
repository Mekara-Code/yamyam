import Image from "next/image";
import { ArrowLeft, BookOpenText } from "lucide-react";
import { ContactLinks } from "./contact-links";
import styles from "./about-section.module.css";

export function AboutSection() {
  return (
    <div className={styles.about}>
      <section id="company" className={styles.story} aria-labelledby="about-title">
        <div className={styles.heading}>
          <p>از گوجه تا سفره</p>
          <h2 id="about-title">دربارهٔ <em>یام یام</em></h2>
        </div>
        <div className={styles.photo}>
          <picture>
            <source media="(max-width: 600px)" srcSet="/images/tomato-story/kitchen-small.webp" />
            <Image src="/images/tomato-story/kitchen.webp" width={1536} height={1024}
              alt="بشقاب پاستا با سس گوجه و ریحان تازه روی میز آشپزخانه"
              loading="lazy" />
          </picture>
          <Image className={styles.can} src="/images/tomato-story/can.webp" width={724} height={907}
            alt="قوطی رب گوجه‌فرنگی یام یام" loading="lazy" />
        </div>
        <div className={styles.copy}>
          <p>
            یام یام (<bdi lang="en">Yam Yam</bdi>) یک برند ایرانی است. برای ما عطر آشپزخانه از همان لحظه‌ای شروع می‌شود که یک قاشق رب کنار پیازداغ به جلزولز می‌افتد.
            رب گوجه‌فرنگی یام یام را در قوطی‌های ۴۰۰ و ۸۰۰ گرمی عرضه می‌کنیم، برای املت صبح جمعه، خورش جاافتادهٔ ظهر و سس پاستای شب.
          </p>
          <p>
            در مجلهٔ یام یام از تجربه‌های کوچک آشپزی می‌نویسیم. از کجا بفهمیم رب به اندازهٔ کافی تفت خورده؟
            چطور سس گوجه را به رشته‌های پاستا بچسبانیم؟ برای هر سؤال، راهی پیشنهاد می‌کنیم که بتوانید در آشپزخانهٔ خودتان امتحان کنید.
          </p>
          <div className={styles.links}>
            <a href="/products/tomato-paste-800g/">آشنایی با محصول <ArrowLeft size={18} /></a>
            <a href="/about/">بیشتر دربارهٔ یام یام</a>
            <a href="#journal"><BookOpenText size={19} /> مجلهٔ یام یام</a>
          </div>
        </div>
      </section>
      <section className={styles.contact} aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">با ما در تماس باشید</h2>
          <p>راه‌های ارتباط مستقیم با واحد بازرگانی یام یام</p>
        </div>
        <ContactLinks lang="fa" />
      </section>
    </div>
  );
}

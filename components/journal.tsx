import Image from "next/image";
import { ArrowLeft, ArrowUpLeft, ArrowUp, Mail, Phone } from "lucide-react";
import { posts, photoPath, postPath, type Post } from "@/lib/journal";
import { phone, email } from "@/lib/contact";
import { JournalMotion } from "./journal-motion";
import styles from "./journal.module.css";

export function PostCards({ items }: { items: Post[] }) {
  return (
    <div className={styles.cards}>
      {items.map((post) => (
        <article className={styles.card} key={post.slug} data-reveal>
          <a href={postPath(post)}>
            <Image src={photoPath(post, 720)} width={720} height={480} alt={post.alt} />
            <div className={styles.text}>
              <span>{post.category}</span>
              <h3>{post.cardTitle}</h3>
            </div>
            <span className={styles.arrow}><ArrowUpLeft aria-hidden="true" /></span>
          </a>
        </article>
      ))}
    </div>
  );
}

export function Journal() {
  return (
    <section className={styles.journal} id="journal" aria-labelledby="journal-title">
      <JournalMotion>
        <div className={styles.ingredients} aria-hidden="true" data-reveal>
          <Image src="/images/tomato-story/tomato-hero.webp" width={230} height={200} alt="" />
          <Image src="/images/tomato-story/basil.webp" width={95} height={95} alt="" />
          <i /><i /><i /><i /><i />
        </div>
        <div className="container">
          <div className={styles.heading} data-reveal>
            <div className={styles.sparks} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} style={{ rotate: (i * 20 + 9) + "deg", animationDelay: (i % 4) * .075 + "s" }} />
              ))}
            </div>
            <p>مجلهٔ یام‌یام</p>
            <h2 id="journal-title">امروز <em>چی بپزیم؟</em></h2>
          </div>
          <PostCards items={posts.slice(0, 3)} />
          <a className={styles.more} href="/blog/">همهٔ مطالب مجله <ArrowLeft size={20} /></a>
        </div>
      </JournalMotion>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <a href="/" aria-label="صفحهٔ اصلی یام‌یام">
          <Image width={76} height={76} alt="" src="/images/yamyam-logo.png" />
        </a>
        <nav aria-label="پیوندهای پایین صفحه">
          <a href="/blog/">مجلهٔ یام‌یام</a>
          <a href="/#company">دربارهٔ ما</a>
        </nav>
        <address>
          <a href={`tel:${phone}`}><Phone size={17} /><bdi dir="ltr">{phone}</bdi></a>
          <a href={`mailto:${email}`}><Mail size={18} /><bdi dir="ltr">{email}</bdi></a>
        </address>
        <a href="#main-content" aria-label="بازگشت به بالا"><ArrowUp size={22} /></a>
      </div>
    </footer>
  );
}

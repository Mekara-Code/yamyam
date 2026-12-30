import { Languages } from "@/components/site-shell";
import { guidePosts } from "@/lib/guides";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { StructuredData } from "@/components/structured-data";
import { posts, kitchenPosts, postPath, photoPath } from "@/lib/journal";
import { pageMetadata, site, publisher } from "@/lib/seo";
import styles from "./blog.module.css";

const title = "مجلهٔ یام یام | دستور غذا، نگهداری و راهنمای خرید رب گوجه";
export const metadata = pageMetadata("/blog/", title,
  "از پخت املت و پاستا تا نگهداری رب، خواندن بریکس و محاسبهٔ قیمت هر کیلو رب گوجه‌فرنگی. راهنماهای یام یام برای آشپزخانه و خریداران عمده.",
  photoPath(posts[0]));

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <StructuredData data={{
        "@type": "Blog", name: title, url: site + "/blog/", inLanguage: "fa-IR", publisher,
        blogPost: posts.map(post => ({
          "@type": "BlogPosting", headline: post.title, url: site + postPath(post), datePublished: post.published,
          description: post.summary, image: site + photoPath(post), author: publisher,
        })),
      }} />
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <Languages lang="fa" page="blog" />
          <h1>مجلهٔ <em>یام یام</em></h1>
          <nav className={styles.jump}><a href="#kitchen">آشپزی</a><a href="#guides">راهنماهای خرید و نگهداری</a></nav>
        </div>
        <h2 id="kitchen">از آشپزخانهٔ یام یام</h2>
        {kitchenPosts.map((post, index) => (
          <article key={post.slug}>
            <a className={styles.entry} href={postPath(post)}>
              <Image width={720} height={480} alt={post.alt} src={photoPath(post, 720)}
                loading={index === 0 ? "eager" : "lazy"} />
              <div>
                <span className={styles.category}>{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <span className={styles.read}>خواندن مطلب <ArrowLeft size={18} /></span>
              </div>
            </a>
          </article>
        ))}
        <section id="guides" className={styles.guideList}>
          <h2>خرید و نگهداری رب گوجه‌فرنگی</h2>
          {guidePosts.map(post => (
            <article key={post.slug}>
              <a href={postPath(post)}>
                <span className={styles.category}>{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <ArrowLeft size={22} />
              </a>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

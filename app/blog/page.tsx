import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { StructuredData } from "@/components/structured-data";
import { posts, postPath, photoPath } from "@/lib/journal";
import { pageMetadata, site, publisher } from "@/lib/seo";
import styles from "./blog.module.css";

const title = "مجلهٔ یام‌یام | دستور غذا و فوت‌وفن آشپزی با رب گوجه";
export const metadata = pageMetadata("/blog/", title,
  "طرز تهیه غذا با رب گوجه‌فرنگی را در مجلهٔ یام‌یام بخوانید. آموزش املت قهوه‌خانه‌ای، پاستا با سس گوجه و نکات تفت دادن رب برای آشپزی خانگی.",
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
          <p>دستور غذا و فوت‌وفن آشپزی</p>
          <h1>مجلهٔ <em>یام‌یام</em></h1>
        </div>
        {posts.map((post, index) => (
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
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { StructuredData } from "@/components/structured-data";
import { PostCards } from "@/components/journal";
import { labels, routes } from "@/lib/routes";
import { posts, kitchenPosts, postPath, photoPath } from "@/lib/journal";
import { pageMetadata, publisher, site } from "@/lib/seo";
import styles from "../blog.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function findPost(params: PageProps["params"]) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PageProps) {
  const post = await findPost(params);
  return pageMetadata(postPath(post), post.title + " | مجلهٔ یام‌یام", post.summary, photoPath(post), post.published);
}

export default async function ArticlePage({ params }: PageProps) {
  const post = await findPost(params);
  const url = site + postPath(post);
  const related = posts.filter(item => item !== post && !kitchenPosts.includes(item))
    .sort((a,b) => Number(b.category === post.category) - Number(a.category === post.category));
  const product = post.link ?? "product";
  const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(new Date(post.published));
  return (
    <div className={styles.page}>
      <StructuredData data={{
        "@graph": [
          publisher,
          {
            "@type": "BlogPosting", "@id": url + "#post", url, mainEntityOfPage: url,
            headline: post.title, description: post.summary, inLanguage: "fa-IR", image: site + photoPath(post),
            articleSection: post.category, datePublished: post.published, dateModified: post.published,
            publisher: { "@id": publisher["@id"] }, author: { "@id": publisher["@id"] },
          },
          ...(post.ingredients ? [{
            "@type": "Recipe", "@id": url + "#recipe", name: post.title,
            image: [site + photoPath(post)], description: post.summary,
            author: { "@id": publisher["@id"] }, datePublished: post.published,
            recipeYield: "2", recipeIngredient: post.ingredients,
            ...(post.slug === "tomato-basil-pasta" && { totalTime: "PT25M" }),
            recipeInstructions: post.sections.map(({title, text}, i) => ({
              "@type": "HowToStep", name: title, text, url: url + "#step-" + (i + 1),
            })),
          }] : []),
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "یام‌یام", item: site + "/" },
              { "@type": "ListItem", position: 2, name: "مجلهٔ یام‌یام", item: site + "/blog/" },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
      <div className={styles.wrap}>
        <article>
          <nav className={styles.crumbs} aria-label="مسیر صفحه">
            <a href="/">یام‌یام</a><ChevronLeft size={15} />
            <a href="/blog/">مجلهٔ یام‌یام</a><ChevronLeft size={15} />
            <span aria-current="page">{post.category}</span>
          </nav>
          <header className={styles.head}>
            <h1>{post.title}</h1>
            <p>یام‌یام <span aria-hidden="true">·</span> <time dateTime={post.published}>{date}</time></p>
          </header>
          <picture>
            <source media="(max-width: 600px)" srcSet={photoPath(post, 720)} />
            <Image src={photoPath(post)} width={1440} height={960} className={styles.hero} data-guide={post.photo.startsWith("/") || undefined} alt={post.alt}
              loading="eager" fetchPriority="high" />
          </picture>
          <div className={styles.body}>
            <p>{post.intro}</p>
            {post.ingredients && (
              <div className={styles.ingredients}>
                <h2>مواد لازم برای دو نفر</h2>
                <ul>{post.ingredients.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            )}
            {post.sections.map((section, i) => (
              <section key={section.title} id={"step-" + (i + 1)}><h2>{section.title}</h2><p>{section.text}</p></section>
            ))}
            {post.source && <p className={styles.source}>منبع <a href={post.source.url}>{post.source.name}</a></p>}
            <a className={styles.product} href={routes[product]}>
              <Image src="/images/tomato-story/can.webp" width={92} height={115} alt="" />
              <span>{labels.fa[product]} <strong>مشاهدهٔ جزئیات <ChevronLeft size={17} /></strong></span>
            </a>
          </div>
        </article>
        <aside className={styles.related}>
          <h2>از همین آشپزخانه</h2>
          <PostCards items={kitchenPosts.filter(item => item.slug !== post.slug).slice(0, 2)} />
          <nav className={styles.jump} aria-label="راهنماهای مرتبط">
            {related.slice(0,3).map(guide => <a key={guide.slug} href={postPath(guide)}>{guide.title}</a>)}
          </nav>
        </aside>
      </div>
    </div>
  );
}

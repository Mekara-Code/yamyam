"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowDownLeft, ArrowUp, ArrowUpLeft, ChevronDown, Clock3,
  Mail, Menu, Phone, Play, UsersRound, X,
} from "lucide-react";
import { email, phone } from "@/lib/contact";
import { TomatoSeal } from "./tomato-seal";
import styles from "./tomato-paste.module.css";

const navigation = [
  { href: "#product", title: "معرفی محصول" },
  { href: "#tips", title: "فوت‌وفن آشپزی" },
  { href: "#recipe", title: "دستور پخت" },
  { href: "/", title: "داستان یام‌یام" },
];

function ProductHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  const [atEnd, setAtEnd] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (progress) => setAtEnd(progress >= .99));

  function advance() {
    if (atEnd) {
      window.scrollTo({ top: 0 });
      return;
    }
    const next = Array.from(document.querySelectorAll("#product, #tips, #recipe, #contact"))
      .find((section) => section.getBoundingClientRect().top > 120);
    next?.scrollIntoView();
  }

  return (
    <>
      <aside className={styles.rail} aria-label="پیمایش صفحه">
        <button type="button" aria-label="باز کردن منو" aria-haspopup="dialog"
          aria-controls="product-menu" onClick={() => menu.current?.showModal()}>
          <Menu size={23} />
        </button>
        <div className={styles.meter} aria-hidden="true">
          <motion.span style={{ scaleY: scrollYProgress }} />
        </div>
        <button type="button" aria-label={atEnd ? "ابتدای صفحه" : "بخش بعدی"} onClick={advance}>
          {atEnd ? <ArrowUp size={22} /> : <ArrowDown size={22} />}
        </button>
      </aside>
      <header className={styles.masthead}>
        <a className={styles.brand} href="/" aria-label="صفحهٔ اصلی یام‌یام">
          <Image src="/images/yamyam-logo.png" alt="" width={84} height={84} loading="eager" />
        </a>
        <nav aria-label="منوی محصول">
          {navigation.map(({ href, title }) => <a key={href} href={href}>{title}</a>)}
        </nav>
        <a className={styles.sales} href="#contact">تماس با فروش <ArrowDownLeft size={17} /></a>
      </header>
      <dialog id="product-menu" ref={menu} className={styles.menu} aria-label="منوی یام‌یام"
        onClick={(event) => { if (event.target === event.currentTarget) menu.current?.close(); }}>
        <div>
          <button type="button" aria-label="بستن منو" onClick={() => menu.current?.close()}><X /></button>
          <nav aria-label="بخش‌های صفحه">
            {navigation.map(({ href, title }) => (
              <a href={href} key={href} onClick={() => menu.current?.close()}>{title}<ArrowUpLeft size={21} /></a>
            ))}
          </nav>
          <address>
            <a href={`tel:${phone}`}><Phone size={18} /><bdi>{phone}</bdi></a>
            <a href={`mailto:${email}`}><Mail size={18} /><bdi>{email}</bdi></a>
          </address>
        </div>
      </dialog>
    </>
  );
}

function Recipe() {
  return (
    <section id="recipe" aria-labelledby="recipe-title" className={styles.recipe}>
      <div className={styles.photo}>
        <Image src="/images/tomato-story/kitchen.webp" alt="پاستا با سس گوجه و برگ‌های ریحان" width={1536} height={1024} />
        <Image className={styles.tableCan} src="/images/tomato-story/can.webp" alt="" width={724} height={907} />
      </div>
      <div className={styles.recipeText}>
        <p className={styles.kicker}>آشپزخانهٔ یام‌یام</p>
        <h2 id="recipe-title">پاستا با سس<br /><em>گوجه و ریحان</em></h2>
        <div className={styles.timing}>
          <span><Clock3 size={18} />۲۵ دقیقه</span>
          <span><UsersRound size={18} />۲ نفر</span>
        </div>
        <details className={styles.method}>
          <summary><span>دستور پخت</span><ChevronDown size={19} /></summary>
          <h3>مواد لازم</h3>
          <p>۲۰۰ گرم اسپاگتی، ۲ قاشق غذاخوری رب یام‌یام، ۲ حبه سیر، ۲ قاشق غذاخوری روغن زیتون، چند برگ ریحان، نمک و فلفل سیاه</p>
          <ol>
            <li>اسپاگتی را طبق زمان روی بسته در آب‌نمک بپزید. پیش از آبکش کردن، یک پیمانه از آب پاستا را کنار بگذارید.</li>
            <li>سیر خردشده را با روغن زیتون کمی تفت دهید. رب را اضافه کنید و روی حرارت ملایم دو دقیقه هم بزنید.</li>
            <li>نصف پیمانه آب پاستا را به سس اضافه کنید. اسپاگتی را در سس بچرخانید و در صورت نیاز کمی دیگر آب بریزید. با نمک، فلفل و ریحان تازه سرو کنید.</li>
          </ol>
        </details>
      </div>
    </section>
  );
}

export function TomatoPaste() {
  const stage = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end end"] });
  const angle = useTransform(scrollYProgress, [0, .3, .5, .78, 1], [13, 0, 0, -9, 4]);
  const scale = useTransform(scrollYProgress, [0, .34, .65, 1], [1, .86, .86, .72]);
  const sealSpin = useTransform(scrollYProgress, [0, .45], [-17, 32]);
  const fruitDrift = useTransform(scrollYProgress, [.25, 1], [95, -65]);
  const leafDrift = useTransform(scrollYProgress, [.25, 1], [-60, 90]);

  return (
    <div className={styles.page} id="top">
      <ProductHeader />
      <div className={styles.journey} ref={stage}>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.sticky}>
            <motion.div className={styles.pack} style={reducedMotion ? undefined : { rotate: angle, scale }}>
              <Image src="/images/tomato-story/can.webp" width={724} height={907}
                alt="" loading="eager" fetchPriority="high" />
            </motion.div>
          </div>
        </div>
        <div className={styles.cover} aria-hidden="true">
          <div className={styles.wordmark} dir="ltr" lang="en">
            <span>YAM</span><span>YAM</span>
          </div>
          <motion.div className={styles.seal} style={{ rotate: reducedMotion ? -17 : sealSpin }}>
            <TomatoSeal />
          </motion.div>
        </div>

        <section id="product" aria-labelledby="product-name" className={styles.intro}>
          <div className={styles.description}>
            <p className={styles.kicker}>از گوجه تا قوطی</p>
            <h1 id="product-name">رب گوجه‌فرنگی<br /><em>یام‌یام</em></h1>
            <p>برای یک خورش جاافتاده، یک تابه املت یا سس پاستای امشب. یک قاشق رب را با کمی روغن تفت بدهید تا رنگ و عطر گوجه در غذا باز شود.</p>
            <a href="/" className={styles.film}><Play size={13} fill="currentColor" /> تماشای داستان یام‌یام</a>
          </div>
          <dl className={styles.specs}>
            <div><dt>وزن خالص</dt><dd><strong>۸۰۰</strong> گرم</dd></div>
            <div><dt>بسته‌بندی</dt><dd>قوطی فلزی</dd></div>
            <div><dt>مناسب برای</dt><dd>خورش، املت و سس</dd></div>
          </dl>
        </section>

        <section id="tips" aria-labelledby="tips-title" className={styles.tips}>
          <h2 id="tips-title">فوت‌وفن آشپزی</h2>
          <motion.div className={styles.tomato} style={reducedMotion ? undefined : { y: fruitDrift }}>
            <Image src="/images/tomato-story/tomato-hero.webp" width={1150} height={999} alt="" />
          </motion.div>
          <motion.div className={styles.leaf} style={reducedMotion ? undefined : { y: leafDrift }}>
            <Image src="/images/tomato-story/basil.webp" width={285} height={292} alt="" />
          </motion.div>
          <div className={styles.tip}>
            <h3>برای خورش</h3>
            <p>رب را کنار پیاز داغ کمی تفت بدهید. وقتی روغن قرمز شد، آب خورش را اضافه کنید.</p>
          </div>
          <div className={styles.tip}>
            <h3>برای سس پاستا</h3>
            <p>کمی از آب پاستا را با رب تفت‌خورده هم بزنید تا سس بهتر به رشته‌ها بچسبد.</p>
          </div>
        </section>
      </div>
      <Recipe />
      <footer className={styles.footer} id="contact">
        <h2>تماس با فروش</h2>
        <address>
          <a href={`tel:${phone}`}><Phone size={19} /><bdi dir="ltr">{phone}</bdi></a>
          <a href={`mailto:${email}`}><Mail size={19} /><bdi dir="ltr">{email}</bdi></a>
        </address>
        <a href="#top" className={styles.back} aria-label="بازگشت به بالای صفحه"><ArrowUp /></a>
      </footer>
    </div>
  );
}

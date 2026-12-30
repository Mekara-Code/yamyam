import "@/app/globals.css";
import Image from "next/image";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { SiteHeader } from "./site-header";
import { phone, email } from "@/lib/contact";
import { labels, localPath, languages, languageNames, type Lang, type PageKey } from "@/lib/routes";
import styles from "./journal.module.css";

export function Languages({ lang, page }: { lang: Lang; page: PageKey }) {
  return (
    <nav className="languages" dir="ltr" aria-label="Languages">
      {languages.map(code => <a key={code} href={localPath(code, page)} lang={code} hrefLang={code}
        aria-current={lang === code ? "page" : undefined}>{languageNames[code]}</a>)}
    </nav>
  );
}

export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const ui = labels[lang];
  const pages: PageKey[] = ["products", "wholesale", "export", "blog", "about", "contact"];
  return (
    <html lang={lang} dir={lang === "fa" || lang === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">{ui.skip}</a>
        <SiteHeader lang={lang} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className={styles.footer}>
          <div className="container">
            <a href={localPath(lang, "home")} aria-label={ui.home}>
              <Image width={76} height={76} alt={ui.brand} src="/images/yamyam-logo.png" />
            </a>
            <nav aria-label={ui.links}>
              {pages.map(page => <a key={page} href={localPath(lang, page)}>{ui[page]}</a>)}
            </nav>
            <address>
              <a href={`tel:${phone}`}><Phone size={17} /><bdi dir="ltr">{phone}</bdi></a>
              <a href={`mailto:${email}`}><Mail size={18} /><bdi dir="ltr">{email}</bdi></a>
            </address>
            <a href="#main-content" aria-label={ui.top}><ArrowUp size={22} /></a>
          </div>
          <Languages lang={lang} page="home" />
        </footer>
      </body>
    </html>
  );
}

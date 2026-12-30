"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { labels, localPath, type Lang } from "@/lib/routes";
import { Mail } from "lucide-react";
import { phone, email } from "@/lib/contact";
import { DockIcon, DockIndicator, type Section } from "./dock-indicator";

function HeaderGlass() {
  return (
    <svg className="header-glass" viewBox="0 0 360 114" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="header-pearl" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff8f1" stopOpacity=".93" />
          <stop offset=".38" stopColor="#ffe8db" stopOpacity=".73" />
          <stop offset=".72" stopColor="#fff3e9" stopOpacity=".82" />
          <stop offset="1" stopColor="#ffe7d6" stopOpacity=".93" />
        </linearGradient>
      </defs>
      <path d="M36 17H324a35 35 0 0 1 0 70H236c-25 0-27 25-56 25s-31-25-56-25H36a35 35 0 0 1 0-70Z"
        fill="url(#header-pearl)" stroke="white" />
      <path d="M36 19H324a33 33 0 0 1 0 66H236c-26 0-28 25-56 25s-30-25-56-25H36a33 33 0 0 1 0-66Z"
        fill="none" stroke="white" strokeOpacity=".78" strokeWidth=".65" />
    </svg>
  );
}

export function SiteHeader({ lang }: { lang: Lang }) {
  const ui = labels[lang];
  const pathname = usePathname();
  const home = pathname === "/";
  const [section, setSection] = useState<Section>("story");
  const [destination, setDestination] = useState<Section | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const active = home ? destination ?? section
    : pathname === localPath(lang, "home") ? "story"
    : pathname.includes("/blog") ? "journal"
    : /\/(about|contact)/.test(pathname) ? "company" : "product";

  // Keep the tapped tab selected while native smooth scrolling passes other sections.
  useEffect(() => {
    if (!destination) return;
    let timer: number;
    const release = () => setDestination(null);
    const scheduleRelease = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(release, 180);
    };
    scheduleRelease();
    window.addEventListener("scroll", scheduleRelease, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", scheduleRelease);
      window.removeEventListener("touchstart", release);
      window.removeEventListener("wheel", release);
    };
  }, [destination]);

  useEffect(() => {
    if (!home) return;
    const product = document.getElementById("about");
    const journal = document.getElementById("journal");
    const company = document.getElementById("company");
    if (!product || !journal || !company) return;
    const update = () => {
      const line = window.innerHeight * .45;
      const top = window.scrollY;
      if (top > 48 || top < 24) setScrolled(top > 48);
      setSection(company.getBoundingClientRect().top < line ? "company"
        : journal.getBoundingClientRect().top < line ? "journal"
        : product.getBoundingClientRect().top < line ? "product" : "story");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  const links = [
    { id: "story", label: ui.home, href: home ? "#story" : localPath(lang, "home") },
    { id: "product", label: lang === "fa" ? "محصول" : ui.products, href: home ? "#about" : localPath(lang, "product") },
    { id: "journal", label: ui.blog, href: home ? "#journal" : localPath(lang, "blog") },
    { id: "company", label: ui.about, href: home ? "#company" : localPath(lang, "about") },
  ] as const;
  return (
    <header className="site-header" dir="rtl" data-compact={!home || scrolled || undefined}>
      <div className="header-row">
        <div className="header-bar">
          <HeaderGlass />
          <a className="brand-link" href={home ? "#home" : localPath(lang, "home")} aria-label={`${ui.brand} · ${ui.home}`}>
            <Image className="brand-logo" src="/images/yamyam-logo.png" width={120} height={120} alt={ui.brand} loading="eager" />
          </a>
          <address className="header-contact">
            <a href={`tel:${phone}`} aria-label={phone}>
              <span className="contact-tomato">
                <svg className="handset" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M6.5 1.6C8.6.4 10.1 1 11.1 3l2.4 4.8c.8 1.7.5 2.8-1 4l-2.1 1.6a21 21 0 0 0 8.2 8.2l1.6-2.1c1.2-1.5 2.3-1.8 4-1l4.8 2.4c2 1 2.6 2.5 1.4 4.6l-1.2 2.1c-1.4 2.5-4 3.8-6.9 3C12.2 28 4 19.8 1.4 9.7c-.8-2.9.5-5.5 3-6.9Z" />
                </svg>
              </span>
              <bdi dir="ltr">{phone}</bdi>
            </a>
            <a href={`mailto:${email}`} aria-label={email}>
              <span className="contact-tomato"><Mail size={18} aria-hidden="true" /></span>
              <bdi dir="ltr">{email}</bdi>
            </a>
          </address>
        </div>
        <nav className="navigation" aria-label={ui.links}>
          <DockIndicator section={active} index={links.findIndex(link => link.id === active)} />
          {links.map(({ id, label, href }) => (
            <a key={id} href={href} aria-current={active === id ? (home || pathname !== href ? "location" : "page") : undefined}
              onClick={event => {
                if (home && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) setDestination(id);
              }}>
              <span className="nav-icon"><DockIcon section={id} /></span>
              <span className="nav-title">{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

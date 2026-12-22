"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpenText, House, Mail, Phone, UsersRound } from "lucide-react";
import { phone, email } from "@/lib/contact";

function ProductIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="4.5" rx="8" ry="2.5" />
      <path d="M4 4.5v15C4 21 7.6 22 12 22s8-1 8-2.5v-15M4 17c4 2 12 2 16 0" />
      <path d="M15.2 10.2c-3.9.1-6.4 1.5-6 5.2 3.1.5 5.8-1.3 6-5.2Z" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [section, setSection] = useState("story");
  const [scrolled, setScrolled] = useState(false);
  const active = home ? section : pathname.startsWith("/about") ? "company" : "journal";

  useEffect(() => {
    if (!home) return;
    const product = document.getElementById("about");
    const journal = document.getElementById("journal");
    const company = document.getElementById("company");
    if (!product || !journal || !company) return;
    const update = () => {
      const line = window.innerHeight * .45;
      setScrolled(window.scrollY > 48);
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
    { id: "story", label: "داستان یام‌یام", short: "خانه", Icon: House, href: home ? "#story" : "/" },
    { id: "product", label: "دربارهٔ محصول", short: "محصول", Icon: ProductIcon, href: home ? "#about" : "/#about" },
    { id: "journal", label: "مجلهٔ یام‌یام", short: "مجله", Icon: BookOpenText, href: home ? "#journal" : "/blog/" },
    { id: "company", label: "دربارهٔ ما", short: "دربارهٔ ما", Icon: UsersRound, href: home ? "#company" : "/#company" },
  ];
  return (
    <header className="site-header" data-compact={!home || scrolled || undefined}>
      <div className="container header-row">
        <a className="brand-link" href={home ? "#home" : "/"} aria-label="صفحهٔ اصلی یام‌یام">
          <Image className="brand-logo" src="/images/yamyam-logo.png" width={120} height={120} alt="" loading="eager" />
        </a>
        <nav className="navigation" aria-label="ناوبری اصلی">
          {links.map(({ id, label, short, href, Icon }) => (
            <a key={id} href={href} aria-current={active === id ? (home ? "location" : "page") : undefined}>
              <span className="nav-icon" aria-hidden="true"><Icon size={23} strokeWidth={1.85} /></span>
              <span className="nav-title">{label}</span>
              <span className="nav-short">{short}</span>
            </a>
          ))}
        </nav>
        <address className="header-contact">
          <a href={`tel:${phone}`} aria-label={`شماره تماس یام‌یام، ${phone}`}>
            <Phone size={17} /><bdi dir="ltr">{phone}</bdi>
          </a>
          <a href={`mailto:${email}`} aria-label={`ایمیل یام‌یام، ${email}`}>
            <Mail size={18} /><bdi dir="ltr">{email}</bdi>
          </a>
        </address>
      </div>
    </header>
  );
}

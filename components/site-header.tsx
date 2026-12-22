"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { phone, email } from "@/lib/contact";
import { DockIcon, DockIndicator, type Section } from "./dock-indicator";

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [section, setSection] = useState<Section>("story");
  const [destination, setDestination] = useState<Section | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const active = home ? destination ?? section : pathname.startsWith("/about") ? "company" : "journal";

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
    { id: "story", label: "داستان یام‌یام", short: "خانه", href: home ? "#story" : "/" },
    { id: "product", label: "دربارهٔ محصول", short: "محصول", href: home ? "#about" : "/#about" },
    { id: "journal", label: "مجلهٔ یام‌یام", short: "مجله", href: home ? "#journal" : "/blog/" },
    { id: "company", label: "دربارهٔ ما", short: "درباره ما", href: home ? "#company" : "/#company" },
  ] as const;
  return (
    <header className="site-header" data-compact={!home || scrolled || undefined}>
      <div className="container header-row">
        <a className="brand-link" href={home ? "#home" : "/"} aria-label="صفحهٔ اصلی یام‌یام">
          <Image className="brand-logo" src="/images/yamyam-logo.png" width={120} height={120} alt="" loading="eager" />
        </a>
        <nav className="navigation" aria-label="ناوبری اصلی">
          <DockIndicator section={active} index={links.findIndex(link => link.id === active)} />
          {links.map(({ id, label, short, href }) => (
            <a key={id} href={href} aria-current={active === id ? (home ? "location" : "page") : undefined}
              onClick={event => {
                if (home && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey &&
                  window.matchMedia("(max-width: 960px)").matches) setDestination(id);
              }}>
              <span className="nav-icon"><DockIcon section={id} /></span>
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

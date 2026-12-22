"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, Mail, Menu, Phone, X } from "lucide-react";
import { phone, email } from "@/lib/contact";

function Contacts() {
  return (
    <address className="header-contact">
      <a href={`tel:${phone}`} aria-label={`شماره تماس یام‌یام، ${phone}`}>
        <Phone size={17} /><bdi dir="ltr">{phone}</bdi>
      </a>
      <a href={`mailto:${email}`} aria-label={`ایمیل یام‌یام، ${email}`}>
        <Mail size={18} /><bdi dir="ltr">{email}</bdi>
      </a>
    </address>
  );
}

export function SiteHeader() {
  const menuRef = useRef<HTMLDialogElement>(null);
  const home = usePathname() === "/";
  const [section, setSection] = useState(home ? "story" : "journal");
  const [compact, setCompact] = useState(!home);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 960px)");
    const closeOnDesktop = () => { if (!mobile.matches) menuRef.current?.close(); };
    const update = () => {
      const about = document.getElementById("about");
      const journal = document.getElementById("journal");
      setCompact(!home || window.scrollY > 48);
      if (home && about && journal) {
        const line = window.innerHeight * .45;
        setSection(journal.getBoundingClientRect().top < line ? "journal"
          : about.getBoundingClientRect().top < line ? "about" : "story");
      }
    };
    update();
    mobile.addEventListener("change", closeOnDesktop);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      mobile.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  const links = [
    { id: "story", label: "داستان یام‌یام", href: home ? "#story" : "/" },
    { id: "about", label: "دربارهٔ محصول", href: home ? "#about" : "/#about" },
    { id: "journal", label: "مجلهٔ یام‌یام", href: home ? "#journal" : "/blog/" },
  ];
  return (
    <header className="site-header" data-compact={compact || undefined}>
      <div className="container header-row">
        <a className="brand-link" href={home ? "#home" : "/"} aria-label="صفحهٔ اصلی یام‌یام">
          <Image className="brand-logo" src="/images/yamyam-logo.png" width={120} height={120} alt="" loading="eager" />
        </a>
        <nav className="navigation" aria-label="ناوبری اصلی">
          {links.map(({ id, label, href }) => (
            <a key={id} href={href} aria-current={section === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <Contacts />
        <a href={`tel:${phone}`} className="header-phone" aria-label="تماس با یام‌یام"><Phone size={23} /></a>
        <button type="button" className="header-menu-button" aria-label="باز کردن منو" aria-haspopup="dialog"
          aria-controls="header-menu" onClick={() => menuRef.current?.showModal()}>
          <Menu size={28} />
        </button>
      </div>
      <dialog id="header-menu" ref={menuRef} className="header-drawer" aria-label="منوی یام‌یام"
        onClick={(event) => { if (event.target === event.currentTarget) menuRef.current?.close(); }}>
        <div className="header-drawer-content">
          <div className="drawer-top">
            <Image src="/images/yamyam-logo.png" width={78} height={78} alt="یام‌یام" />
            <button type="button" aria-label="بستن منو" onClick={() => menuRef.current?.close()}><X size={27} /></button>
          </div>
          <nav aria-label="منوی موبایل">
            {links.map(({ href, label, id }) => (
              <a key={id} href={href} onClick={() => menuRef.current?.close()}
                aria-current={section === id ? "location" : undefined}>
                {label}<ArrowUpLeft size={22} />
              </a>
            ))}
          </nav>
          <Contacts />
        </div>
      </dialog>
    </header>
  );
}

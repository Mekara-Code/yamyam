"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function JournalMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        // The entrance transform can temporarily move the card outside the viewport.
        observer.unobserve(entry.target);
        entry.target.setAttribute("data-arrived", "");
      }
    }, { rootMargin: "0px 0px 32px" });
    container.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div ref={root}>{children}</div>;
}

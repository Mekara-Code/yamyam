"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function JournalMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-arrived", "");
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          entry.target.removeAttribute("data-arrived");
        }
      }
    });
    container.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div ref={root}>{children}</div>;
}

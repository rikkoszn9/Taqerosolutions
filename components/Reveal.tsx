"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Eases content in the first time it is scrolled to. Visible without JavaScript. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.hidden = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also show it when a link has jumped past it.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          delete el.dataset.hidden;
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => {
      delete el.dataset.hidden;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

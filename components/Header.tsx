"use client";

import Link from "next/link";
import { navLinks } from "@/lib/site";
import { useActiveSection } from "./Dock";
import { Logo } from "./Logo";
import { container } from "./Section";

export function Header() {
  const active = useActiveSection(["top", ...navLinks.map((l) => l.href.slice(2)), "enquire"]);

  return (
    <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl">
      <div className={`${container} flex h-16 items-center justify-between gap-4 lg:h-[4.5rem] lg:gap-6`}>
        <Link href="/" aria-label="Taqero Solutions home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active === link.href.slice(2) ? "true" : undefined}
              className="rounded-full px-4 py-2.5 text-[0.95rem] text-mist transition-colors hover:text-white aria-[current]:bg-white/12 aria-[current]:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#enquire"
          className="press inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-white px-4 font-medium sm:px-5 text-black transition-colors hover:bg-[#dfe6ff]"
        >
          Work With Us
        </Link>
      </div>
      <div aria-hidden="true" className="scroll-line h-px bg-sky" />
    </header>
  );
}

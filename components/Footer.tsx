import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";
import { container } from "./Section";

const link = "inline-flex min-h-11 items-center text-mist transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-white/10 pb-32 pt-12 lg:pb-10">
      <div className={container}>
        <div className="flex flex-col gap-x-10 gap-y-6 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className={link}>
                {item.label}
              </Link>
            ))}
            <Link href="/#enquire" className={link}>
              Contact
            </Link>
          </nav>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-7 lg:mt-6">
          {site.contactEmail && (
            <a href={`mailto:${site.contactEmail}`} className={link}>
              {site.contactEmail}
            </a>
          )}
          {site.social.map((profile: { label: string; href: string }) =>
            profile.href ? (
              <a key={profile.label} href={profile.href} className={link} rel="noopener" target="_blank">
                {profile.label}
              </a>
            ) : null,
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 border-t border-white/10 pt-4 text-[0.95rem] text-mist">
          <p className="w-full py-2 sm:mr-auto sm:w-auto">© {new Date().getFullYear()} Taqero Solutions. All rights reserved.</p>
          <Link href="/privacy" className={link}>
            Privacy Policy
          </Link>
          <Link href="/terms" className={link}>
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

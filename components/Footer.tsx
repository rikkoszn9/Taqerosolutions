import Link from "next/link";
import { services } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";
import { container } from "./Section";

const link = "inline-flex min-h-10 items-center text-mist transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-white/10 pb-10 pt-16">
      <div className={container}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[2fr_1fr_1.6fr_1fr]">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo />
            <p className="mt-4 leading-relaxed text-mist">
              Custom AI chatbots and automation for businesses that want to spend their time on
              better things than repetitive work.
            </p>
            {site.contactEmail && (
              <a href={`mailto:${site.contactEmail}`} className={`${link} mt-2`}>
                {site.contactEmail}
              </a>
            )}
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-2 font-medium">Explore</h2>
            <ul>
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#enquire" className={link}>
                  Send an enquiry
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services" className="order-last col-span-2 sm:order-none sm:col-span-1">
            <h2 className="mb-2 font-medium">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.title}>
                  <Link href="/#services" className={link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-2 font-medium">Follow us</h2>
            <ul>
              {site.social.map((profile: { label: string; href: string }) => (
                <li key={profile.label}>
                  {profile.href ? (
                    <a href={profile.href} className={link} rel="noopener" target="_blank">
                      {profile.label}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-10 items-center text-mist">
                      {profile.label} (soon)
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-[0.95rem] text-mist sm:flex-row sm:items-center">
          <p className="sm:mr-auto">© 2026 Taqero Solutions. All rights reserved.</p>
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

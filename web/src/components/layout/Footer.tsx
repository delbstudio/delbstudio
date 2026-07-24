import Link from "next/link";
import { serviceCategories } from "@/data/services";
import { navLinks } from "@/data/nav";

const socials = [
  { label: "Instagram", href: "https://instagram.com", abbr: "IG" },
  { label: "LinkedIn", href: "https://linkedin.com", abbr: "IN" },
  { label: "X", href: "https://x.com", abbr: "X" },
  { label: "YouTube", href: "https://youtube.com", abbr: "YT" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/8 bg-background-elevated">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-logo text-xl font-semibold">
              DELB<span className="text-gradient">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground-muted">
              A founder-led studio for design, development, and marketing —
              creating the next standard, one project at a time.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-medium text-foreground-muted transition-colors hover:text-foreground"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground">Services</h3>
            <ul className="mt-4 space-y-3">
              {serviceCategories.map((service) => (
                <li key={service.slug}>
                  <Link
                    href="/services"
                    className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground">Navigate</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
              <li>
                <a
                  href="mailto:hello@delbstudio.com"
                  className="transition-colors hover:text-foreground"
                >
                  hello@delbstudio.com
                </a>
              </li>
              <li>Founder — Dharsan Thangarasu</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-foreground-subtle sm:flex-row">
          <p>© {year} DELB Studio. All rights reserved.</p>
          <p>Creating the Next Standard.</p>
        </div>
      </div>
    </footer>
  );
}

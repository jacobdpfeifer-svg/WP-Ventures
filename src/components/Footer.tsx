import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-950 border-t border-white/5">
      <div className="container-edge py-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-300">
              Two private alpine residences in Winter Park, Colorado,
              curated stays designed for those who notice the details.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <SocialLink href="mailto:stay@wpventures.com" label="Email">
                <Mail size={14} />
              </SocialLink>
              <SocialLink href="tel:+19705550142" label="Phone">
                <Phone size={14} />
              </SocialLink>
              <SocialLink href="https://instagram.com" label="Instagram">
                <Instagram size={14} />
              </SocialLink>
            </div>
          </div>

          <FooterCol title="Properties">
            <FooterLink href="/properties/overlook-ridge">
              Overlook Ridge
            </FooterLink>
            <FooterLink href="/properties/summit-haus">
              Summit Haus
            </FooterLink>
          </FooterCol>

          <FooterCol title="Reserve">
            <FooterLink href="/#availability">Availability</FooterLink>
            <FooterLink href="/#info">Pricing</FooterLink>
            <FooterLink href="mailto:stay@wpventures.com">
              Concierge
            </FooterLink>
          </FooterCol>

          <FooterCol title="Visit">
            <FooterLink href="/#location">Location</FooterLink>
            <FooterLink href="/#info">Ski access</FooterLink>
            <FooterLink href="/#info">Travel</FooterLink>
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/5 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} WP Ventures · Winter Park, Colorado. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <Link href="#" className="hover:text-bone transition-colors">
                Terms
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-bone transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-bone transition-colors">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-steel-light hover:bg-white/5 hover:text-bone transition-colors"
    >
      {children}
    </Link>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="md:col-span-2 lg:col-span-2 xl:col-span-2">
      <p className="eyebrow">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-slate-300 hover:text-bone transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}

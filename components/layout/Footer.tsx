"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";
import { FiArrowUp, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { siteConfig } from "@/constants/site";
import { categoriesContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  whatsapp: FaWhatsapp,
  tiktok: FaTiktok,
};

export function Footer() {
  const settings = useSiteSettings();
  const year = new Date().getFullYear();

  const socials = [
    ...settings.socials.filter((s) => s.enabled && s.url),
    {
      id: "whatsapp",
      platform: "whatsapp",
      label: "WhatsApp",
      url: settings.whatsappHref,
      enabled: true,
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-primary text-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.12),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(62,124,65,0.18),transparent_45%)]" />

      <Container className="relative section-padding pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="font-heading text-2xl">
              {settings.siteName.split(" ").slice(0, 1).join(" ")}{" "}
              <span className="text-accent">Nursery</span> Farm
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/70">
              {settings.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = iconMap[social.platform] || FaFacebookF;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-background/15 text-background/80 transition-all hover:border-accent hover:bg-accent hover:text-primary"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg text-accent">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg text-accent">Categories</h3>
            <ul className="mt-4 space-y-2.5">
              {categoriesContent.items.slice(0, 8).map((category) => (
                <li key={category.id}>
                  <Link
                    href="/#categories"
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg text-accent">Contact</h3>
            <ul className="mt-4 space-y-4 text-sm text-background/70">
              <li className="flex gap-3">
                <FiMapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{settings.address}</span>
              </li>
              <li>
                <a
                  href={settings.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-accent"
                >
                  <FiPhone className="size-4 shrink-0 text-accent" />
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={settings.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-accent"
                >
                  <FiMail className="size-4 shrink-0 text-accent" />
                  {settings.email}
                </a>
              </li>
              <li className="pt-1 text-background/55">
                {settings.hoursWeekdays}
                <br />
                {settings.hoursSunday}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-background/50 sm:text-left">
            © {year} {settings.siteName}. All rights reserved. Grown with care in
            Pattoki, Punjab.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-background/15 px-4 py-2 text-xs font-medium text-background/80 transition-all hover:border-accent hover:text-accent"
          >
            Back to Top
            <FiArrowUp className="size-3.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { FiMenu, FiX, FiPhone, FiShoppingCart, FiUser, FiLogOut } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/CartProvider";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const { count } = useCart();
  const settings = useSiteSettings();

  // Transparent nav only over the dark home hero; all other pages need a solid bar
  const isHomeHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const solid = !isHomeHero || scrolled || open;
  const accountHref =
    session?.user?.role === "ADMIN"
      ? "/admin"
      : session?.user?.role === "STAFF"
        ? "/staff"
        : "/account";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border bg-background/95 shadow-soft backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <nav
        className="container-premium flex h-16 items-center justify-between md:h-20"
        aria-label="Primary"
      >
        <Link
          href="/"
          className={cn(
            "group relative z-50 font-heading text-xl md:text-2xl",
            solid ? "text-primary" : "text-background",
          )}
          onClick={close}
        >
          <span
            className={cn(
              "transition-colors",
              solid ? "group-hover:text-secondary" : "group-hover:text-accent",
            )}
          >
            Pattoki
          </span>{" "}
          <span className="text-accent">Nursery</span>
        </Link>

        <ul className="hidden items-center gap-6 xl:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  solid
                    ? "text-primary/80 hover:text-accent"
                    : "text-background/90 hover:text-accent",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/cart"
            className={cn(
              "relative inline-flex size-10 items-center justify-center rounded-full border transition",
              solid
                ? "border-primary/15 text-primary hover:border-accent"
                : "border-background/35 text-background hover:border-accent",
            )}
            aria-label="Cart"
          >
            <FiShoppingCart className="size-4" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-primary">
                {count}
              </span>
            ) : null}
          </Link>
          <Link
            href={session ? accountHref : "/login"}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition",
              solid
                ? "border-primary/15 text-primary hover:border-accent"
                : "border-background/35 text-background hover:border-accent",
            )}
            aria-label={session ? "Account" : "Login"}
          >
            <FiUser className="size-4" />
          </Link>
          {session ? (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition",
                solid
                  ? "border-primary/15 text-primary hover:border-accent"
                  : "border-background/35 text-background hover:border-accent",
              )}
            >
              <FiLogOut className="size-3.5" />
              Sign out
            </button>
          ) : null}
          <Button asChild variant="accent" size="sm">
            <a
              href={settings.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "relative z-50 inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
            solid
              ? "border border-primary/15 bg-background text-primary"
              : "border border-background/35 bg-background/10 text-background",
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 bg-primary/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={close}
        aria-hidden={!open}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-40 flex h-dvh w-[min(86vw,360px)] flex-col bg-background px-6 pb-8 pt-24 shadow-lift transition-transform duration-400 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-1">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className="block rounded-xl px-3 py-3 font-heading text-2xl text-primary transition-colors hover:bg-primary/5 hover:text-secondary"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/cart"
              onClick={close}
              className="block rounded-xl px-3 py-3 font-heading text-2xl text-primary"
            >
              Cart ({count})
            </Link>
          </li>
          <li>
            <Link
              href={session ? accountHref : "/login"}
              onClick={close}
              className="block rounded-xl px-3 py-3 font-heading text-2xl text-primary"
            >
              {session ? "Account" : "Login"}
            </Link>
          </li>
          {session ? (
            <li>
              <button
                type="button"
                onClick={() => {
                  close();
                  signOut({ callbackUrl: "/" });
                }}
                className="block w-full rounded-xl px-3 py-3 text-left font-heading text-2xl text-primary"
              >
                Sign out
              </button>
            </li>
          ) : null}
        </ul>
        <div className="mt-auto flex flex-col gap-3">
          <Button asChild variant="outline" size="lg">
            <a href={settings.phoneHref} onClick={close}>
              <FiPhone className="size-4" />
              {settings.phone}
            </a>
          </Button>
          <Button asChild variant="accent" size="lg">
            <a
              href={settings.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              <FaWhatsapp className="size-4" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </aside>
    </header>
  );
}

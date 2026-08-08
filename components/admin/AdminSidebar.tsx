"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Users,
  FileText,
  ImageIcon,
  KeyRound,
  LogOut,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/content", label: "Site Content", icon: FileText },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/security", label: "Change Password", icon: KeyRound },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { data } = useSession();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-primary text-background">
      <div className="border-b border-background/10 px-5 py-6">
        <p className="font-heading text-xl">
          Admin <span className="text-accent">Portal</span>
        </p>
        <p className="mt-1 truncate text-xs text-background/60">
          {data?.user?.email}
        </p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "bg-accent text-primary"
                  : "text-background/80 hover:bg-background/10",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-background/10 p-3">
        <Link
          href="/shop"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-background/80 hover:bg-background/10"
        >
          <Store className="size-4" />
          View shop
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-background/80 hover:bg-background/10"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

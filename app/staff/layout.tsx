import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "@/components/auth/SignOutButton";

export default async function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (
    !session?.user ||
    (session.user.role !== "STAFF" && session.user.role !== "ADMIN")
  ) {
    redirect("/login?callbackUrl=/staff");
  }

  return (
    <div className="min-h-dvh bg-[#f3f4f1]">
      <header className="border-b border-border bg-primary text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="font-heading text-xl">
              Staff <span className="text-accent">Portal</span>
            </p>
            <p className="text-xs text-background/60">{session.user.email}</p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/staff" className="hover:text-accent">
              Overview
            </Link>
            <Link href="/staff/orders" className="hover:text-accent">
              Orders
            </Link>
            <Link href="/staff/products" className="hover:text-accent">
              Stock
            </Link>
            <Link href="/staff/security" className="hover:text-accent">
              Password
            </Link>
            <Link href="/shop" className="hover:text-accent">
              Shop
            </Link>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

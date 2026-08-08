import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function StaffHomePage() {
  const [pending, lowStock] = await Promise.all([
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.product.count({ where: { stock: { lte: 5 } } }),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl text-primary">Staff overview</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/staff/orders"
          className="rounded-2xl border border-border bg-background p-6 shadow-soft"
        >
          <p className="text-xs uppercase tracking-wider text-muted">
            Pending orders
          </p>
          <p className="mt-2 font-heading text-4xl text-primary">{pending}</p>
        </Link>
        <Link
          href="/staff/products"
          className="rounded-2xl border border-border bg-background p-6 shadow-soft"
        >
          <p className="text-xs uppercase tracking-wider text-muted">
            Low stock items
          </p>
          <p className="mt-2 font-heading text-4xl text-primary">{lowStock}</p>
        </Link>
      </div>
      <p className="text-sm text-muted">
        Update order statuses and product stock from the staff tools. Site CMS and
        user management remain admin-only.
      </p>
    </div>
  );
}

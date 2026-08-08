import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPKR } from "@/lib/format";

export default async function AdminHomePage() {
  const [products, orders, customers, revenue] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "CANCELLED" } },
    }),
  ]);

  const recent = await prisma.order.findMany({
    take: 8,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true } } },
  });

  const stats = [
    { label: "Products", value: String(products), href: "/admin/products" },
    { label: "Orders", value: String(orders), href: "/admin/orders" },
    { label: "Customers", value: String(customers), href: "/admin/users" },
    {
      label: "Revenue",
      value: formatPKR(revenue._sum.total || 0),
      href: "/admin/orders",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl border border-border bg-background p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <p className="text-xs uppercase tracking-wider text-muted">{s.label}</p>
            <p className="mt-2 font-heading text-3xl text-primary">{s.value}</p>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-background p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-xl text-primary">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm text-secondary hover:text-accent">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="py-2 pr-3">Order</th>
                <th className="py-2 pr-3">Customer</th>
                <th className="py-2 pr-3">Total</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((o) => (
                <tr key={o.id} className="border-b border-border/60">
                  <td className="py-3 pr-3 font-medium">{o.orderNumber}</td>
                  <td className="py-3 pr-3">{o.user.name}</td>
                  <td className="py-3 pr-3">{formatPKR(o.total)}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-secondary/10 px-2.5 py-1 text-xs text-secondary">
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-muted">
                    No orders yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

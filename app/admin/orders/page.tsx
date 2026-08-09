"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatPKR } from "@/lib/format";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  paymentMethod: string;
  paymentReceiptUrl?: string | null;
  shippingName: string;
  shippingPhone: string;
  shippingCity: string;
  createdAt: string;
  user: { name: string; email: string };
  items: { name: string; quantity: number; price: number }[];
};

const statuses = [
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);

  async function load() {
    const data = await fetch("/api/orders").then((r) => r.json());
    setOrders(data);
  }
  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
    if (selected?.id === id) {
      const refreshed = await fetch(`/api/orders/${id}`).then((r) => r.json());
      setSelected(refreshed);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-2xl border border-border bg-background p-5 shadow-soft">
        <h2 className="font-heading text-xl text-primary">Orders</h2>
        <div className="mt-4 space-y-2">
          {orders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelected(o)}
              className="flex w-full items-center justify-between rounded-xl border border-border px-4 py-3 text-left transition hover:border-secondary"
            >
              <div>
                <p className="font-medium">{o.orderNumber}</p>
                <p className="text-xs text-muted">
                  {o.user.name} · {new Date(o.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{formatPKR(o.total)}</p>
                <p className="text-xs text-secondary">{o.status}</p>
              </div>
            </button>
          ))}
          {orders.length === 0 ? (
            <p className="py-8 text-center text-muted">No orders yet.</p>
          ) : null}
        </div>
      </section>

      <section className="h-fit rounded-2xl border border-border bg-background p-5 shadow-soft">
        {selected ? (
          <>
            <h2 className="font-heading text-xl text-primary">
              {selected.orderNumber}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {selected.shippingName} · {selected.shippingPhone}
              <br />
              {selected.shippingCity}
              <br />
              Payment: {selected.paymentMethod}
            </p>
            {selected.paymentReceiptUrl ? (
              <a
                href={selected.paymentReceiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-secondary hover:underline"
              >
                View payment receipt →
              </a>
            ) : null}
            <ul className="mt-4 space-y-2 text-sm">
              {selected.items.map((item, i) => (
                <li key={i} className="flex justify-between border-b border-border py-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPKR(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-wider">
              Update status
              <select
                value={selected.status}
                onChange={(e) => updateStatus(selected.id, e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() =>
                window.open(
                  `https://wa.me/${selected.shippingPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Update for order ${selected.orderNumber}: status is now ${selected.status}.`,
                  )}`,
                  "_blank",
                )
              }
            >
              WhatsApp customer
            </Button>
          </>
        ) : (
          <p className="text-muted">Select an order to manage.</p>
        )}
      </section>
    </div>
  );
}

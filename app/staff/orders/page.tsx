"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatPKR } from "@/lib/format";
import { siteConfig } from "@/constants/site";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  shippingName: string;
  shippingPhone: string;
  paymentMethod: string;
  user: { name: string };
};

const statuses = [
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export default function StaffOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  async function load() {
    setOrders(await fetch("/api/orders").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl text-primary">Order queue</h1>
      {orders.map((o) => (
        <article
          key={o.id}
          className="rounded-2xl border border-border bg-background p-4 shadow-soft"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">{o.orderNumber}</p>
              <p className="text-xs text-muted">
                {o.shippingName} · {o.paymentMethod} · {formatPKR(o.total)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={o.status}
                onChange={async (e) => {
                  await fetch(`/api/orders/${o.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: e.target.value }),
                  });
                  load();
                }}
                className="h-10 rounded-xl border border-border px-3 text-sm"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <Button asChild size="sm" variant="outline">
                <a
                  href={`https://wa.me/${o.shippingPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Assalamualaikum ${o.shippingName}, your Pattoki Nursery Farm order ${o.orderNumber} is now ${o.status}.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Notify WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </article>
      ))}
      {orders.length === 0 ? (
        <p className="text-muted">No orders in queue.</p>
      ) : null}
      <p className="text-xs text-muted">
        Nursery WhatsApp:{" "}
        <a href={siteConfig.contact.whatsappHref} className="text-secondary">
          {siteConfig.contact.whatsapp}
        </a>
      </p>
    </div>
  );
}

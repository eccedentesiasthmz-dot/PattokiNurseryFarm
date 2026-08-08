"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatPKR } from "@/lib/format";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export default function StaffProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  async function load() {
    setProducts(await fetch("/api/products?all=1").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl text-primary">Stock & pricing</h1>
      {products.map((p) => (
        <div
          key={p.id}
          className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-background p-4 shadow-soft"
        >
          <div className="min-w-[180px] flex-1">
            <p className="font-medium">{p.name}</p>
            <p className="text-xs text-muted">{formatPKR(p.price)}</p>
          </div>
          <label className="text-xs">
            Stock
            <input
              type="number"
              defaultValue={p.stock}
              className="ml-2 h-10 w-24 rounded-xl border border-border px-2"
              id={`stock-${p.id}`}
            />
          </label>
          <label className="text-xs">
            Price
            <input
              type="number"
              defaultValue={p.price}
              className="ml-2 h-10 w-28 rounded-xl border border-border px-2"
              id={`price-${p.id}`}
            />
          </label>
          <Button
            type="button"
            size="sm"
            onClick={async () => {
              const stock = Number(
                (document.getElementById(`stock-${p.id}`) as HTMLInputElement)
                  .value,
              );
              const price = Number(
                (document.getElementById(`price-${p.id}`) as HTMLInputElement)
                  .value,
              );
              await fetch(`/api/products/${p.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ stock, price }),
              });
              load();
            }}
          >
            Save
          </Button>
        </div>
      ))}
    </div>
  );
}

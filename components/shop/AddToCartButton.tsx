"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";

export function AddToCartButton({
  product,
}: {
  product: {
    productId: string;
    name: string;
    price: number;
    image?: string;
    slug: string;
    stock: number;
  };
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function bump(delta: number) {
    setQty((q) => {
      const next = q + delta;
      if (next < 1) return 1;
      if (product.stock > 0 && next > product.stock) return product.stock;
      return next;
    });
  }

  return (
    <div className="flex flex-wrap items-stretch gap-3">
      <div className="flex h-12 overflow-hidden rounded-xl border border-border bg-background">
        <button
          type="button"
          onClick={() => bump(-1)}
          className="w-11 text-lg text-primary transition hover:bg-primary/5"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="flex w-12 items-center justify-center border-x border-border text-sm font-semibold">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => bump(1)}
          className="w-11 text-lg text-primary transition hover:bg-primary/5"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        type="button"
        disabled={product.stock < 1}
        onClick={() => {
          addItem({ ...product, quantity: qty });
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
        className="h-12 min-w-[160px] flex-1 rounded-xl bg-[#6b3e2e] px-6 text-sm font-semibold text-white transition hover:bg-[#5a3326] disabled:opacity-50 sm:flex-none"
      >
        {added ? "Added!" : "Add to cart"}
      </button>
      <Link
        href="/cart"
        className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-primary transition hover:border-secondary hover:text-secondary"
      >
        View cart
      </Link>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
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

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="number"
        min={1}
        max={product.stock}
        value={qty}
        onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
        className="h-12 w-20 rounded-full border border-border px-3 text-center"
      />
      <MagneticButton
        type="button"
        size="lg"
        variant="accent"
        disabled={product.stock < 1}
        onClick={() => {
          addItem({ ...product, quantity: qty });
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
      >
        {added ? "Added!" : "Add to cart"}
      </MagneticButton>
      <Button asChild variant="outline" size="lg">
        <a href="/cart">View cart</a>
      </Button>
    </div>
  );
}

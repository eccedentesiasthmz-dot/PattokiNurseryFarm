"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/CartProvider";
import { formatPKR } from "@/lib/format";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, clear } = useCart();

  return (
    <div className="section-padding pt-28">
      <Container>
        <h1 className="font-heading text-4xl text-primary">Your cart</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4 shadow-soft"
                >
                  <div className="relative size-20 overflow-hidden rounded-xl bg-primary/5">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/shop/${item.slug}`} className="font-heading text-lg text-primary">
                      {item.name}
                    </Link>
                    <p className="text-sm text-muted">{formatPKR(item.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQty(item.productId, Number(e.target.value) || 1)
                        }
                        className="h-9 w-16 rounded-lg border border-border px-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="text-xs text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-medium">
                    {formatPKR(item.price * item.quantity)}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
            {items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted">
                Cart is empty.{" "}
                <Link href="/shop" className="text-secondary hover:text-accent">
                  Browse plants
                </Link>
              </p>
            ) : null}
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-background p-6 shadow-soft">
            <h2 className="font-heading text-xl text-primary">Summary</h2>
            <p className="mt-4 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </p>
            <p className="mt-2 text-xs text-muted">
              Shipping calculated at checkout (COD / bank transfer).
            </p>
            <Button asChild size="lg" className="mt-6 w-full" disabled={items.length === 0}>
              <Link href="/checkout">Proceed to checkout</Link>
            </Button>
            {items.length > 0 ? (
              <button
                type="button"
                onClick={clear}
                className="mt-3 w-full text-center text-xs text-muted hover:text-primary"
              >
                Clear cart
              </button>
            ) : null}
          </aside>
        </div>
      </Container>
    </div>
  );
}

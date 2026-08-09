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
    <div className="bg-background pb-16 pt-24 md:pt-28">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold text-[#1a1f1c] md:text-4xl">Cart</h1>

        <div className="mt-8 space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.productId}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="relative rounded-2xl border border-border bg-background p-5"
              >
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="absolute right-4 top-4 flex size-7 items-center justify-center rounded-full border border-border text-sm text-muted transition hover:border-red-300 hover:text-red-600"
                  aria-label="Remove item"
                >
                  ×
                </button>

                <div className="mx-auto relative mb-5 h-40 w-full max-w-[200px] overflow-hidden rounded-xl bg-[#f3f6f2]">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-2"
                      sizes="200px"
                    />
                  ) : null}
                </div>

                <dl className="divide-y divide-border text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="font-semibold text-secondary">Product:</dt>
                    <dd className="text-right text-[#1a1f1c]">
                      <Link
                        href={`/shop/${item.slug}`}
                        className="hover:text-secondary"
                      >
                        {item.name}
                      </Link>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-semibold text-secondary">Price:</dt>
                    <dd className="font-semibold text-secondary">
                      {formatPKR(item.price)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-semibold text-secondary">Quantity:</dt>
                    <dd>
                      <div className="flex h-10 overflow-hidden rounded-lg border border-border">
                        <button
                          type="button"
                          className="w-9 text-lg hover:bg-primary/5"
                          onClick={() =>
                            updateQty(
                              item.productId,
                              Math.max(1, item.quantity - 1),
                            )
                          }
                        >
                          −
                        </button>
                        <span className="flex w-10 items-center justify-center border-x border-border font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="w-9 text-lg hover:bg-primary/5"
                          onClick={() =>
                            updateQty(item.productId, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-semibold text-secondary">Subtotal:</dt>
                    <dd className="font-semibold text-secondary">
                      {formatPKR(item.price * item.quantity)}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            ))}
          </AnimatePresence>

          {items.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted">
              Cart is empty.{" "}
              <Link href="/shop" className="text-secondary hover:underline">
                Browse plants
              </Link>
            </p>
          ) : (
            <>
              <section className="rounded-2xl border border-border p-5">
                <h2 className="text-xl font-bold text-[#1a1f1c]">Cart totals</h2>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="font-semibold text-secondary">Subtotal:</span>
                  <span className="font-semibold text-secondary">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Shipping calculated at checkout (COD / bank transfer).
                </p>
                <Button
                  asChild
                  size="lg"
                  className="mt-5 w-full"
                  disabled={items.length === 0}
                >
                  <Link href="/checkout">Proceed to checkout</Link>
                </Button>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-3 w-full text-center text-xs text-muted hover:text-primary"
                >
                  Clear cart
                </button>
              </section>
            </>
          )}
        </div>
      </Container>
    </div>
  );
}

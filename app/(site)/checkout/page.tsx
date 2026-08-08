"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/CartProvider";
import { formatPKR } from "@/lib/format";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [shippingFee, setShippingFee] = useState(500);
  const [bankDetails, setBankDetails] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "BANK_TRANSFER">(
    "COD",
  );
  const [form, setForm] = useState({
    shippingName: "",
    shippingPhone: "",
    shippingAddress: "",
    shippingCity: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((s) => {
        setShippingFee(Number(s.shippingFee || 500));
        setBankDetails(s.bankDetails || "");
      });
  }, []);

  useEffect(() => {
    if (session?.user?.name) {
      setForm((f) => ({ ...f, shippingName: session.user.name || "" }));
    }
  }, [session]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    setError("");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentMethod,
        ...form,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Checkout failed");
      return;
    }
    clear();
    router.push(`/account/orders?placed=${data.orderNumber}`);
  }

  if (status === "loading") {
    return <div className="section-padding pt-28 text-center">Loading…</div>;
  }

  return (
    <div className="section-padding pt-28">
      <Container>
        <h1 className="font-heading text-4xl text-primary">Checkout</h1>
        <form
          onSubmit={onSubmit}
          className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-4 rounded-2xl border border-border bg-background p-6 shadow-soft">
            {(
              [
                ["shippingName", "Full name"],
                ["shippingPhone", "Phone"],
                ["shippingAddress", "Address"],
                ["shippingCity", "City"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="block text-xs font-semibold uppercase tracking-wider"
              >
                {label}
                <input
                  required
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
                />
              </label>
            ))}
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Notes
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm"
              />
            </label>

            <fieldset className="mt-4 space-y-2">
              <legend className="text-xs font-semibold uppercase tracking-wider">
                Payment method
              </legend>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                />
                Cash on Delivery
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={paymentMethod === "BANK_TRANSFER"}
                  onChange={() => setPaymentMethod("BANK_TRANSFER")}
                />
                Bank transfer
              </label>
            </fieldset>
            {paymentMethod === "BANK_TRANSFER" ? (
              <pre className="whitespace-pre-wrap rounded-xl bg-primary/5 p-4 text-xs text-muted">
                {bankDetails}
              </pre>
            ) : null}
            {error ? (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            ) : null}
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-background p-6 shadow-soft">
            <h2 className="font-heading text-xl">Order summary</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {items.map((i) => (
                <li key={i.productId} className="flex justify-between">
                  <span>
                    {i.name} × {i.quantity}
                  </span>
                  <span>{formatPKR(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </p>
            <p className="mt-2 flex justify-between text-sm">
              <span>Shipping</span>
              <span>{formatPKR(shippingFee)}</span>
            </p>
            <p className="mt-3 flex justify-between font-heading text-xl text-primary">
              <span>Total</span>
              <span>{formatPKR(subtotal + shippingFee)}</span>
            </p>
            <Button
              type="submit"
              size="lg"
              className="mt-6 w-full"
              disabled={loading || items.length === 0}
            >
              {loading ? "Placing order…" : "Place order"}
            </Button>
          </aside>
        </form>
      </Container>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/CartProvider";
import { formatPKR } from "@/lib/format";
import {
  defaultBanks,
  defaultPaymentMethods,
  defaultWallets,
  parseJsonArray,
  type BankAccount,
  type PaymentMethodId,
  type PaymentMethodSetting,
  type WalletAccount,
} from "@/lib/cms-types";
import { PaymentMethodIcon } from "@/components/shop/PaymentMethodIcon";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [shippingFee, setShippingFee] = useState(500);
  const [banks, setBanks] = useState<BankAccount[]>(defaultBanks());
  const [wallets, setWallets] = useState<WalletAccount[]>(defaultWallets());
  const [methods, setMethods] = useState<PaymentMethodSetting[]>(
    defaultPaymentMethods(),
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("COD");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState("");
  const [form, setForm] = useState({
    shippingName: "",
    shippingPhone: "",
    shippingAddress: "",
    shippingCity: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const enabledMethods = useMemo(
    () => methods.filter((m) => m.enabled),
    [methods],
  );
  const selectedMethod = enabledMethods.find((m) => m.id === paymentMethod);
  const needsReceipt = Boolean(selectedMethod?.requiresReceipt);

  const jazzcashAccounts = wallets.filter(
    (w) => w.enabled && w.provider === "jazzcash",
  );
  const easypaisaAccounts = wallets.filter(
    (w) => w.enabled && w.provider === "easypaisa",
  );
  const enabledBanks = banks.filter((b) => b.enabled);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((s: Record<string, string>) => {
        setShippingFee(Number(s.shippingFee || 500));
        setBanks(parseJsonArray(s.bankAccountsJson, defaultBanks()));
        setWallets(parseJsonArray(s.walletAccountsJson, defaultWallets()));
        const nextMethods = parseJsonArray(
          s.paymentMethodsJson,
          defaultPaymentMethods(),
        );
        setMethods(nextMethods);
        const first = nextMethods.find((m) => m.enabled);
        if (first) setPaymentMethod(first.id);
      });
  }, []);

  useEffect(() => {
    if (session?.user?.name) {
      setForm((f) => ({ ...f, shippingName: session.user.name || "" }));
    }
  }, [session]);

  async function uploadReceipt(): Promise<string | null> {
    if (!receiptFile) return null;
    const body = new FormData();
    body.append("file", receiptFile);
    const res = await fetch("/api/upload/receipt", {
      method: "POST",
      body,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Receipt upload failed");
    return data.url as string;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    if (needsReceipt && !receiptFile) {
      setError("Please upload your payment receipt screenshot.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      let paymentReceiptUrl: string | null = null;
      if (needsReceipt) {
        paymentReceiptUrl = await uploadReceipt();
      }
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethod,
          paymentReceiptUrl,
          ...form,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      clear();
      router.push(`/account/orders?placed=${data.orderNumber}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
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

            <fieldset className="mt-2 space-y-2">
              <legend className="text-xs font-semibold uppercase tracking-wider">
                Payment method
              </legend>
              {enabledMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition hover:border-secondary ${
                    paymentMethod === method.id
                      ? "border-secondary bg-secondary/5"
                      : "border-border"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="sr-only"
                    checked={paymentMethod === method.id}
                    onChange={() => {
                      setPaymentMethod(method.id);
                      setReceiptFile(null);
                      setReceiptPreview("");
                    }}
                  />
                  <PaymentMethodIcon methodId={method.id} size={36} />
                  <span className="font-medium text-primary">{method.label}</span>
                </label>
              ))}
            </fieldset>

            {paymentMethod === "BANK_TRANSFER" ? (
              <div className="space-y-3 rounded-xl bg-primary/5 p-4 text-sm">
                <p className="font-semibold text-primary">
                  Transfer to any bank account below, then upload receipt.
                </p>
                {enabledBanks.length === 0 ? (
                  <p className="text-muted">No bank accounts configured.</p>
                ) : (
                  enabledBanks.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-lg border border-border bg-background p-3 text-xs leading-relaxed"
                    >
                      <p>
                        <span className="font-semibold text-secondary">Bank:</span>{" "}
                        {b.bankName}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">
                          Title:
                        </span>{" "}
                        {b.accountTitle}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">
                          Account:
                        </span>{" "}
                        {b.accountNumber}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">IBAN:</span>{" "}
                        {b.iban}
                      </p>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            {paymentMethod === "JAZZCASH" ? (
              <div className="space-y-3 rounded-xl bg-primary/5 p-4 text-sm">
                <p className="font-semibold text-primary">
                  Send payment on JazzCash, then upload receipt.
                </p>
                {jazzcashAccounts.length === 0 ? (
                  <p className="text-muted">No JazzCash account configured.</p>
                ) : (
                  jazzcashAccounts.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-lg border border-border bg-background p-3 text-xs"
                    >
                      <p>
                        <span className="font-semibold text-secondary">
                          Title:
                        </span>{" "}
                        {w.accountTitle}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">
                          JazzCash #:
                        </span>{" "}
                        {w.accountNumber}
                      </p>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            {paymentMethod === "EASYPAISA" ? (
              <div className="space-y-3 rounded-xl bg-primary/5 p-4 text-sm">
                <p className="font-semibold text-primary">
                  Send payment on Easypaisa, then upload receipt.
                </p>
                {easypaisaAccounts.length === 0 ? (
                  <p className="text-muted">No Easypaisa account configured.</p>
                ) : (
                  easypaisaAccounts.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-lg border border-border bg-background p-3 text-xs"
                    >
                      <p>
                        <span className="font-semibold text-secondary">
                          Title:
                        </span>{" "}
                        {w.accountTitle}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">
                          Easypaisa #:
                        </span>{" "}
                        {w.accountNumber}
                      </p>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            {needsReceipt ? (
              <label className="block text-xs font-semibold uppercase tracking-wider">
                Payment receipt (required)
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  required
                  className="mt-2 block w-full text-sm font-normal normal-case tracking-normal"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setReceiptFile(file);
                    setReceiptPreview(
                      file && file.type.startsWith("image/")
                        ? URL.createObjectURL(file)
                        : "",
                    );
                  }}
                />
                {receiptPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={receiptPreview}
                    alt="Receipt preview"
                    className="mt-3 h-36 rounded-xl border border-border object-cover"
                  />
                ) : null}
              </label>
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

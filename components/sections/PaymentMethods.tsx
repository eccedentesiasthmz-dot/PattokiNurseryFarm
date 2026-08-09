"use client";

import {
  FaMoneyBillWave,
  FaUniversity,
  FaMobileAlt,
  FaWallet,
} from "react-icons/fa";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

const icons = {
  COD: FaMoneyBillWave,
  BANK_TRANSFER: FaUniversity,
  JAZZCASH: FaWallet,
  EASYPAISA: FaMobileAlt,
} as const;

export function PaymentMethods() {
  const settings = useSiteSettings();
  const methods = settings.paymentMethods.filter((m) => m.enabled);

  if (methods.length === 0) return null;

  return (
    <section id="payments" className="section-padding bg-primary/[0.03]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Payments"
            title="We Accept Secure Local Payments"
            subtitle="Pay with JazzCash, Easypaisa, bank transfer, or cash on delivery — managed from our nursery."
          />
        </Reveal>

        <RevealStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method) => {
            const Icon = icons[method.id] || FaWallet;
            return (
              <RevealItem key={method.id}>
                <article className="flex h-full flex-col items-start rounded-2xl border border-border bg-background p-5 shadow-soft">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl text-primary">
                    {method.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {method.id === "COD"
                      ? "Pay when your plants are delivered."
                      : method.requiresReceipt
                        ? "Transfer and upload your receipt at checkout."
                        : "Available at checkout."}
                  </p>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </Container>
    </section>
  );
}

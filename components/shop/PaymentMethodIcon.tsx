import Image from "next/image";
import {
  FaMoneyBillWave,
  FaUniversity,
} from "react-icons/fa";
import type { PaymentMethodId } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

const logoSrc: Partial<Record<PaymentMethodId, string>> = {
  JAZZCASH: "/payments/jazzcash.png",
  EASYPAISA: "/payments/easypaisa.png",
};

export function PaymentMethodIcon({
  methodId,
  className,
  size = 40,
}: {
  methodId: PaymentMethodId;
  className?: string;
  size?: number;
}) {
  const src = logoSrc[methodId];
  if (src) {
    return (
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-white",
          className,
        )}
        style={{ width: size, height: size }}
      >
        <Image
          src={src}
          alt={methodId === "JAZZCASH" ? "JazzCash" : "Easypaisa"}
          fill
          className="object-contain p-1"
          sizes={`${size}px`}
        />
      </span>
    );
  }

  const Icon = methodId === "BANK_TRANSFER" ? FaUniversity : FaMoneyBillWave;
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-secondary/10 text-secondary",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Icon className="size-5" />
    </span>
  );
}

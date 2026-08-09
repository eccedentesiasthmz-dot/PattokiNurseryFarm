"use client";

import { FaBox, FaHome, FaShoppingBag, FaTruck } from "react-icons/fa";

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDay(d: Date) {
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const steps = [
  { key: "placed", label: "Order Placed", Icon: FaShoppingBag, offset: 0 },
  { key: "packed", label: "Packed", Icon: FaBox, offset: 1 },
  { key: "dispatched", label: "Dispatched", Icon: FaTruck, offset: 2 },
  { key: "delivered", label: "Delivered", Icon: FaHome, offset: 4 },
] as const;

export function DeliveryTracker() {
  const start = new Date();

  return (
    <div className="rounded-2xl bg-gradient-to-r from-secondary to-primary px-4 py-5 text-background shadow-[0_10px_30px_rgba(14,59,46,0.18)] sm:px-6 sm:py-6">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <FaTruck className="size-3.5 opacity-90" />
        Guaranteed by
      </p>
      <div className="relative mt-5">
        <div className="absolute left-[12%] right-[12%] top-5 h-0.5 bg-background/35" />
        <ol className="relative grid grid-cols-4 gap-1">
          {steps.map(({ key, label, Icon, offset }) => (
            <li key={key} className="flex flex-col items-center text-center">
              <span className="relative z-[1] flex size-10 items-center justify-center rounded-full bg-background text-secondary shadow-sm sm:size-11">
                <Icon className="size-4" />
              </span>
              <span className="mt-2 text-[10px] font-bold uppercase tracking-wide sm:text-[11px]">
                {label}
              </span>
              <span className="mt-0.5 text-[10px] text-background/80 sm:text-xs">
                {formatDay(addDays(start, offset))}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

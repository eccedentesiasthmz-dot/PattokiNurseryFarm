import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { formatPKR } from "@/lib/format";
import { siteConfig } from "@/constants/site";

export const dynamic = "force-dynamic";

export default async function AccountOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ placed?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/account/orders");
  const { placed } = await searchParams;

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="section-padding pt-28">
      <Container>
        <h1 className="font-heading text-4xl text-primary">Order history</h1>
        {placed ? (
          <p className="mt-4 rounded-2xl border border-secondary/30 bg-secondary/10 px-4 py-3 text-sm text-primary">
            Order <strong>{placed}</strong> placed successfully. We will confirm
            via phone/WhatsApp shortly.{" "}
            <a
              href={siteConfig.contact.whatsappHref}
              className="font-medium text-secondary underline"
              target="_blank"
              rel="noreferrer"
            >
              Message us on WhatsApp
            </a>
          </p>
        ) : null}
        <div className="mt-8 space-y-4">
          {orders.map((o) => (
            <article
              key={o.id}
              className="rounded-2xl border border-border bg-background p-5 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-heading text-xl text-primary">
                    {o.orderNumber}
                  </h2>
                  <p className="text-xs text-muted">
                    {new Date(o.createdAt).toLocaleString()} · {o.paymentMethod} ·{" "}
                    {o.status}
                  </p>
                </div>
                <p className="font-heading text-lg">{formatPKR(o.total)}</p>
              </div>
              <ul className="mt-4 space-y-1 text-sm text-muted">
                {o.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.quantity} — {formatPKR(item.price * item.quantity)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          {orders.length === 0 ? (
            <p className="text-muted">No orders yet.</p>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

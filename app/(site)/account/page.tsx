import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { formatPKR } from "@/lib/format";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { ProfileSettings } from "@/components/account/ProfileSettings";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/account");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    take: 5,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="section-padding pt-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-4xl text-primary">My account</h1>
            <p className="mt-2 text-muted">
              Welcome, {user.name}. Change password and profile details are on
              this page — password form is at the top of the left column.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {user.role === "ADMIN" ? (
              <Link
                href="/admin"
                className="inline-flex h-11 items-center rounded-full border border-primary/20 px-5 text-sm text-primary hover:border-accent"
              >
                Admin portal
              </Link>
            ) : null}
            {user.role === "STAFF" ? (
              <Link
                href="/staff"
                className="inline-flex h-11 items-center rounded-full border border-primary/20 px-5 text-sm text-primary hover:border-accent"
              >
                Staff portal
              </Link>
            ) : null}
            <SignOutButton />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ProfileSettings
            initial={{
              name: user.name,
              email: user.email,
              phone: user.phone,
              address: user.address,
              city: user.city,
            }}
          />

          <section className="h-fit rounded-2xl border border-border bg-background p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl text-primary">Recent orders</h2>
              <Link href="/account/orders" className="text-sm text-secondary">
                View all
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {orders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between rounded-xl border border-border px-3 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium">{o.orderNumber}</p>
                    <p className="text-xs text-muted">{o.status}</p>
                  </div>
                  <p>{formatPKR(o.total)}</p>
                </li>
              ))}
              {orders.length === 0 ? (
                <li className="text-sm text-muted">
                  No orders yet.{" "}
                  <Link href="/shop" className="text-secondary">
                    Start shopping
                  </Link>
                </li>
              ) : null}
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <p className="text-sm text-muted">Need to leave this device?</p>
              <div className="mt-3">
                <SignOutButton />
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}

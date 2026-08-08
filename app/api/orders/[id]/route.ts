import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { z } from "zod";
import type { OrderStatus } from "@prisma/client";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN", "STAFF", "CUSTOMER"]);
  if (gate.error) return gate.error;
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      user: { select: { id: true, name: true, email: true, phone: true } },
    },
  });
  if (!order) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const isStaff =
    gate.session.user.role === "ADMIN" || gate.session.user.role === "STAFF";
  if (!isStaff && order.userId !== gate.session.user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json(order);
}

const statusSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PACKED",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ]),
  paymentNote: z.string().optional(),
});

export async function PATCH(req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;
  const { id } = await params;

  try {
    const body = statusSchema.parse(await req.json());
    const existing = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const order = await prisma.$transaction(async (tx) => {
      if (
        body.status === "CANCELLED" &&
        existing.status !== "CANCELLED" &&
        existing.status !== "DELIVERED"
      ) {
        for (const item of existing.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
      return tx.order.update({
        where: { id },
        data: {
          status: body.status as OrderStatus,
          ...(body.paymentNote !== undefined
            ? { paymentNote: body.paymentNote }
            : {}),
        },
        include: { items: true, user: true },
      });
    });

    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

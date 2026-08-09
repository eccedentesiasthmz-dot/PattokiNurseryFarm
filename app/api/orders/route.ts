import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { generateOrderNumber } from "@/lib/format";
import {
  defaultPaymentMethods,
  parseJsonArray,
  type PaymentMethodSetting,
} from "@/lib/cms-types";
import { z } from "zod";
import type { PaymentMethod } from "@prisma/client";

export async function GET() {
  const gate = await requireSession(["ADMIN", "STAFF", "CUSTOMER"]);
  if (gate.error) return gate.error;

  const isStaff =
    gate.session.user.role === "ADMIN" || gate.session.user.role === "STAFF";

  const orders = await prisma.order.findMany({
    where: isStaff ? undefined : { userId: gate.session.user.id },
    include: {
      items: true,
      user: { select: { id: true, name: true, email: true, phone: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(orders);
}

const orderSchema = z.object({
  paymentMethod: z.enum(["COD", "BANK_TRANSFER", "JAZZCASH", "EASYPAISA"]),
  paymentReceiptUrl: z.string().optional().nullable(),
  shippingName: z.string().min(2),
  shippingPhone: z.string().min(7),
  shippingAddress: z.string().min(5),
  shippingCity: z.string().min(2),
  notes: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
});

export async function POST(req: Request) {
  const gate = await requireSession(["CUSTOMER", "ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  try {
    const body = orderSchema.parse(await req.json());

    const methodsRow = await prisma.siteSetting.findUnique({
      where: { key: "paymentMethodsJson" },
    });
    const methods = parseJsonArray<PaymentMethodSetting>(
      methodsRow?.value,
      defaultPaymentMethods(),
    );
    const method = methods.find((m) => m.id === body.paymentMethod);
    if (!method?.enabled) {
      return NextResponse.json(
        { error: "Selected payment method is not available" },
        { status: 400 },
      );
    }
    if (method.requiresReceipt && !body.paymentReceiptUrl) {
      return NextResponse.json(
        { error: "Please upload a payment receipt image" },
        { status: 400 },
      );
    }

    const productIds = body.items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, published: true },
    });
    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: "One or more products are unavailable" },
        { status: 400 },
      );
    }

    const shippingSetting = await prisma.siteSetting.findUnique({
      where: { key: "shippingFee" },
    });
    const shippingFee = Number(shippingSetting?.value || 500);

    let subtotal = 0;
    const lineItems = body.items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }
      subtotal += product.price * item.quantity;
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    });

    const order = await prisma.$transaction(async (tx) => {
      for (const item of body.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
      return tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId: gate.session.user.id,
          paymentMethod: body.paymentMethod as PaymentMethod,
          paymentReceiptUrl: body.paymentReceiptUrl || null,
          subtotal,
          shippingFee,
          total: subtotal + shippingFee,
          shippingName: body.shippingName,
          shippingPhone: body.shippingPhone,
          shippingAddress: body.shippingAddress,
          shippingCity: body.shippingCity,
          notes: body.notes || null,
          items: { create: lineItems },
        },
        include: { items: true },
      });
    });

    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Order failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

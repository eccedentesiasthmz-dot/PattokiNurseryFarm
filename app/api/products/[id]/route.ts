import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { slugify } from "@/lib/format";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { OR: [{ id }, { slug: id }] },
    include: { category: true },
  });
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().min(10).optional(),
  price: z.number().positive().optional(),
  compareAtPrice: z.number().positive().nullable().optional(),
  stock: z.number().int().min(0).optional(),
  categoryId: z.string().optional(),
  images: z.array(z.string()).optional(),
  attributes: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .optional(),
  ratingAvg: z.number().min(0).max(5).optional(),
  ratingCount: z.number().int().min(0).optional(),
  guaranteeText: z.string().nullable().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export async function PATCH(req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;
  const { id } = await params;

  try {
    const body = updateSchema.parse(await req.json());
    const data: Record<string, unknown> = { ...body };
    if (body.images) data.images = JSON.stringify(body.images);
    if (body.attributes) data.attributes = JSON.stringify(body.attributes);
    if (body.name) data.slug = slugify(body.name);

    const product = await prisma.product.update({
      where: { id },
      data,
    });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const { id } = await params;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

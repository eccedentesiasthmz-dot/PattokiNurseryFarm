import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { slugify } from "@/lib/format";
import { z } from "zod";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q");
  const all = searchParams.get("all") === "1";

  const products = await prisma.product.findMany({
    where: {
      ...(all ? {} : { published: true }),
      ...(category ? { category: { slug: category } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { description: { contains: q } },
            ],
          }
        : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  categoryId: z.string(),
  images: z.array(z.string()).default([]),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export async function POST(req: Request) {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  try {
    const body = productSchema.parse(await req.json());
    const base = slugify(body.name);
    let slug = base;
    let i = 1;
    while (await prisma.product.findUnique({ where: { slug } })) {
      slug = `${base}-${i++}`;
    }
    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug,
        description: body.description,
        price: body.price,
        stock: body.stock,
        categoryId: body.categoryId,
        images: JSON.stringify(body.images),
        featured: body.featured ?? false,
        published: body.published ?? true,
      },
    });
    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { slugify } from "@/lib/format";
import { z } from "zod";

export async function GET() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(categories);
}

const schema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  image: z.string().optional(),
});

export async function POST(req: Request) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  try {
    const body = schema.parse(await req.json());
    const base = slugify(body.name);
    let slug = base;
    let i = 1;
    while (await prisma.category.findUnique({ where: { slug } })) {
      slug = `${base}-${i++}`;
    }
    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug,
        description: body.description || null,
        image: body.image || null,
      },
    });
    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { slugify } from "@/lib/format";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

const schema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
});

export async function PATCH(req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const { id } = await params;
  try {
    const body = schema.parse(await req.json());
    const category = await prisma.category.update({
      where: { id },
      data: {
        ...body,
        ...(body.name ? { slug: slugify(body.name) } : {}),
      },
    });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const { id } = await params;
  await prisma.category.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

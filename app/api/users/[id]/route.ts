import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";

type Params = { params: Promise<{ id: string }> };

const schema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional().nullable(),
  role: z.enum(["ADMIN", "STAFF", "CUSTOMER"]).optional(),
  address: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
});

export async function PATCH(req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const { id } = await params;
  try {
    const body = schema.parse(await req.json());
    const user = await prisma.user.update({
      where: { id },
      data: body,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        city: true,
      },
    });
    return NextResponse.json(user);
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const { id } = await params;
  if (id === gate.session.user.id) {
    return NextResponse.json(
      { error: "You cannot delete your own account" },
      { status: 400 },
    );
  }
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

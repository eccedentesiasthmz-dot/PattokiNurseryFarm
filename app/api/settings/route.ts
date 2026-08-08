import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { defaultSiteSettings } from "@/lib/site-settings";

export async function GET() {
  const rows = await prisma.siteSetting.findMany();
  const map = { ...defaultSiteSettings(), ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
  return NextResponse.json(map);
}

export async function PUT(req: Request) {
  const gate = await requireSession(["ADMIN"]);
  if (gate.error) return gate.error;
  const body = (await req.json()) as Record<string, string>;
  await prisma.$transaction(
    Object.entries(body).map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      }),
    ),
  );
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";

export async function GET() {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(media);
}

export async function POST(req: Request) {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const filename = `${Date.now()}-${safeName}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), bytes);
  const url = `/uploads/${filename}`;

  const media = await prisma.media.create({
    data: {
      url,
      filename,
      alt: form.get("alt")?.toString() || null,
    },
  });
  return NextResponse.json(media, { status: 201 });
}

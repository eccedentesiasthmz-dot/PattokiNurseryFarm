import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { requireSession } from "@/lib/auth-guards";

export async function POST(req: Request) {
  const gate = await requireSession(["CUSTOMER", "ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }

  if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
    return NextResponse.json(
      { error: "Upload an image or PDF receipt" },
      { status: 400 },
    );
  }

  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json(
      { error: "Receipt must be under 8MB" },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const filename = `${Date.now()}-${safeName}`;
  const dir = path.join(process.cwd(), "public", "uploads", "receipts");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), bytes);
  const url = `/uploads/receipts/${filename}`;

  return NextResponse.json({ url }, { status: 201 });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth-guards";
import { storeUploadedImage } from "@/lib/store-upload";

export async function GET() {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(media);
}

export async function POST(req: Request) {
  const gate = await requireSession(["ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file selected" }, { status: 400 });
    }

    const stored = await storeUploadedImage(file);
    const media = await prisma.media.create({
      data: {
        url: stored.url,
        filename: stored.filename,
        alt: form.get("alt")?.toString() || null,
      },
    });
    return NextResponse.json(
      { ...media, storage: stored.storage },
      { status: 201 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Upload failed. Try a smaller image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

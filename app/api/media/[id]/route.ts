import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (media.url.startsWith("data:")) {
    const comma = media.url.indexOf(",");
    if (comma === -1) {
      return NextResponse.json({ error: "Invalid image data" }, { status: 500 });
    }
    const meta = media.url.slice(0, comma);
    const b64 = media.url.slice(comma + 1);
    const mime = meta.match(/data:([^;]+)/)?.[1] || "image/jpeg";
    const bytes = Buffer.from(b64, "base64");
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Length": String(bytes.length),
      },
    });
  }

  if (media.url.startsWith("http://") || media.url.startsWith("https://")) {
    return NextResponse.redirect(media.url, 302);
  }

  // Relative path (/uploads/...) — redirect within site
  return NextResponse.redirect(new URL(media.url, _req.url), 302);
}

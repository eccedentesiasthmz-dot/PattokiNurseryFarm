import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth-guards";
import { storeUploadedImage } from "@/lib/store-upload";

export async function POST(req: Request) {
  const gate = await requireSession(["CUSTOMER", "ADMIN", "STAFF"]);
  if (gate.error) return gate.error;

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file" }, { status: 400 });
    }

    const stored = await storeUploadedImage(file, { subdir: "receipts" });
    return NextResponse.json(
      { url: stored.url, storage: stored.storage },
      { status: 201 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Receipt upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

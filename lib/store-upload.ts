import { writeFile, mkdir } from "fs/promises";
import path from "path";

const MAX_BYTES = 4 * 1024 * 1024; // 4MB

export type StoredUpload = {
  url: string;
  filename: string;
  storage: "cloudinary" | "database" | "local";
};

function isServerlessHost() {
  return Boolean(
    process.env.NETLIFY ||
      process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME,
  );
}

function toDataUrl(mime: string, buffer: Buffer) {
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

async function uploadToCloudinary(
  buffer: Buffer,
  filename: string,
  mime: string,
): Promise<string | null> {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const preset = process.env.CLOUDINARY_UPLOAD_PRESET;
  if (!cloud || !preset) return null;

  const body = new FormData();
  body.append(
    "file",
    new Blob([new Uint8Array(buffer)], { type: mime }),
    filename,
  );
  body.append("upload_preset", preset);
  body.append("folder", "pattoki-nursery");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
    { method: "POST", body },
  );
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Cloudinary upload failed: ${err.slice(0, 200)}`);
  }
  const data = (await res.json()) as { secure_url?: string };
  if (!data.secure_url) throw new Error("Cloudinary returned no URL");
  return data.secure_url;
}

async function tryLocalWrite(
  buffer: Buffer,
  filename: string,
  subdir = "",
): Promise<string | null> {
  // Never use local disk on Netlify/Vercel — writes look successful then 404 later
  if (isServerlessHost()) return null;

  try {
    const dir = path.join(process.cwd(), "public", "uploads", subdir);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), buffer);
    return subdir ? `/uploads/${subdir}/${filename}` : `/uploads/${filename}`;
  } catch {
    return null;
  }
}

/**
 * Production-safe upload:
 * 1) Cloudinary (if env set)
 * 2) Local disk (local/dev only)
 * 3) Base64 data URL for DB (+ served via /api/media/[id])
 */
export async function storeUploadedImage(
  file: File,
  options?: { subdir?: string },
): Promise<StoredUpload> {
  if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
    throw new Error("Only image or PDF files are allowed");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("File too large. Please use an image under 4MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const filename = `${Date.now()}-${safeName}`;

  try {
    const cloudUrl = await uploadToCloudinary(buffer, filename, file.type);
    if (cloudUrl) {
      return { url: cloudUrl, filename, storage: "cloudinary" };
    }
  } catch (err) {
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      throw err instanceof Error ? err : new Error("Cloudinary upload failed");
    }
  }

  const localUrl = await tryLocalWrite(buffer, filename, options?.subdir || "");
  if (localUrl) {
    return { url: localUrl, filename, storage: "local" };
  }

  if (file.type === "application/pdf") {
    throw new Error(
      "PDF upload needs Cloudinary on live hosting. Use a JPG/PNG screenshot instead.",
    );
  }

  return {
    url: toDataUrl(file.type || "image/jpeg", buffer),
    filename,
    storage: "database",
  };
}

export function publicMediaUrl(id: string, storedUrl: string, storage: string) {
  if (storage === "database" || storedUrl.startsWith("data:")) {
    return `/api/media/${id}`;
  }
  return storedUrl;
}

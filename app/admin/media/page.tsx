"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { compressImageForUpload } from "@/lib/compress-image";
import { SmartImage } from "@/components/ui/SmartImage";

type Media = { id: string; url: string; filename: string; alt: string | null };

export default function AdminMediaPage() {
  const [items, setItems] = useState<Media[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch("/api/upload");
    if (!res.ok) {
      setMessage("Could not load media library.");
      return;
    }
    setItems(await res.json());
  }
  useEffect(() => {
    load();
  }, []);

  async function onUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage("Pehle image file choose karein — phir Upload active ho jayega.");
      return;
    }
    setUploading(true);
    setMessage("Uploading…");
    try {
      const compressed = await compressImageForUpload(file);
      const body = new FormData();
      body.append("file", compressed);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(
          data.error || "Upload failed. Use an image under 4MB and try again.",
        );
        return;
      }
      setFile(null);
      setMessage(
        `Uploaded: ${data.url}. Copy URL → Site Content slide → Save all changes.`,
      );
      load();
    } catch {
      setMessage("Upload failed. Try a smaller JPG/PNG.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={onUpload}
        className="rounded-2xl border border-border bg-background p-5 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">Upload media</h2>
        <p className="mt-1 text-sm text-muted">
          File choose karne ke baad hi Upload button enable hota hai. Phir URL
          copy karke Site Content → Top home slider mein paste karein.
        </p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setFile(e.target.files?.[0] || null);
            setMessage("");
          }}
          className="mt-4 block w-full text-sm"
        />
        {file ? (
          <p className="mt-2 text-xs text-secondary">Selected: {file.name}</p>
        ) : (
          <p className="mt-2 text-xs text-muted">No file chosen yet.</p>
        )}
        <Button type="submit" className="mt-4" disabled={!file || uploading}>
          {uploading ? "Uploading…" : file ? "Upload" : "Choose a file first"}
        </Button>
        {message ? <p className="mt-3 text-sm text-muted">{message}</p> : null}
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((m) => (
          <article
            key={m.id}
            className="overflow-hidden rounded-2xl border border-border bg-background shadow-soft"
          >
            <div className="relative aspect-[4/3]">
              <SmartImage
                src={m.url}
                alt={m.alt || m.filename}
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
            <div className="p-3">
              <p className="truncate text-xs text-muted">{m.filename}</p>
              <button
                type="button"
                className="mt-2 text-xs text-secondary hover:text-accent"
                onClick={() => navigator.clipboard.writeText(m.url)}
              >
                Copy URL
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

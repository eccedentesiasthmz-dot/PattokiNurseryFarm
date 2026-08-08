"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

type Media = { id: string; url: string; filename: string; alt: string | null };

export default function AdminMediaPage() {
  const [items, setItems] = useState<Media[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  async function load() {
    setItems(await fetch("/api/upload").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  async function onUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    await fetch("/api/upload", { method: "POST", body });
    setFile(null);
    setUploading(false);
    load();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={onUpload}
        className="rounded-2xl border border-border bg-background p-5 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">Upload media</h2>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mt-4 block w-full text-sm"
        />
        <Button type="submit" className="mt-4" disabled={!file || uploading}>
          {uploading ? "Uploading…" : "Upload"}
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((m) => (
          <article
            key={m.id}
            className="overflow-hidden rounded-2xl border border-border bg-background shadow-soft"
          >
            <div className="relative aspect-[4/3]">
              <Image src={m.url} alt={m.alt || m.filename} fill className="object-cover" sizes="300px" />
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

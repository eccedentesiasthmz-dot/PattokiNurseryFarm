"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { formatPKR, parseAttributes, parseImages } from "@/lib/format";

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  stock: number;
  images: string;
  attributes?: string;
  ratingAvg?: number;
  ratingCount?: number;
  guaranteeText?: string | null;
  featured: boolean;
  published: boolean;
  categoryId: string;
  category?: Category;
};

const empty = {
  name: "",
  description: "",
  price: 0,
  compareAtPrice: "",
  stock: 0,
  categoryId: "",
  imageUrl: "",
  attributesText: "",
  ratingAvg: 0,
  ratingCount: 0,
  guaranteeText: "",
  featured: false,
  published: true,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const [p, c] = await Promise.all([
      fetch("/api/products?all=1").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]);
    setProducts(p);
    setCategories(c);
    if (!form.categoryId && c[0]) {
      setForm((f) => ({ ...f, categoryId: c[0].id }));
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function parseAttributesText(text: string) {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(":");
        return {
          label: (label || "").trim(),
          value: rest.join(":").trim(),
        };
      })
      .filter((row) => row.label && row.value);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const compare =
      form.compareAtPrice === "" ? null : Number(form.compareAtPrice);
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      compareAtPrice: Number.isFinite(compare as number) ? compare : null,
      stock: Number(form.stock),
      categoryId: form.categoryId,
      images: form.imageUrl ? [form.imageUrl] : [],
      attributes: parseAttributesText(form.attributesText),
      ratingAvg: Number(form.ratingAvg) || 0,
      ratingCount: Number(form.ratingCount) || 0,
      guaranteeText: form.guaranteeText.trim() || null,
      featured: form.featured,
      published: form.published,
    };
    const res = await fetch(
      editingId ? `/api/products/${editingId}` : "/api/products",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    setLoading(false);
    if (!res.ok) {
      setMessage("Save failed. Check fields and try again.");
      return;
    }
    setForm({ ...empty, categoryId: categories[0]?.id || "" });
    setEditingId(null);
    setMessage(editingId ? "Product updated." : "Product created.");
    load();
  }

  function edit(p: Product) {
    setEditingId(p.id);
    const attrs = parseAttributes(p.attributes);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      compareAtPrice:
        p.compareAtPrice != null ? String(p.compareAtPrice) : "",
      stock: p.stock,
      categoryId: p.categoryId,
      imageUrl: parseImages(p.images)[0] || "",
      attributesText: attrs.map((a) => `${a.label}: ${a.value}`).join("\n"),
      ratingAvg: p.ratingAvg ?? 0,
      ratingCount: p.ratingCount ?? 0,
      guaranteeText: p.guaranteeText || "",
      featured: p.featured,
      published: p.published,
    });
  }

  async function remove(id: string) {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-2xl border border-border bg-background p-5 shadow-soft">
        <h2 className="font-heading text-xl text-primary">All products</h2>
        <div className="mt-4 space-y-3">
          {products.map((p) => {
            const img = parseImages(p.images)[0];
            return (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-xl border border-border p-3"
              >
                <div className="relative size-14 overflow-hidden rounded-lg bg-primary/5">
                  {img ? (
                    <Image
                      src={img}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-primary">{p.name}</p>
                  <p className="text-xs text-muted">
                    {formatPKR(p.price)}
                    {p.compareAtPrice
                      ? ` · was ${formatPKR(p.compareAtPrice)}`
                      : ""}{" "}
                    · Stock {p.stock} ·{" "}
                    {p.published ? "Published" : "Draft"}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => edit(p)}
                >
                  Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => remove(p.id)}
                >
                  Delete
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <form
        onSubmit={onSubmit}
        className="h-fit rounded-2xl border border-border bg-background p-5 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">
          {editingId ? "Edit product" : "Add product"}
        </h2>
        {message ? (
          <p className="mt-2 text-sm text-secondary">{message}</p>
        ) : null}
        <label className="mt-4 block text-xs font-semibold uppercase tracking-wider">
          Name
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Description
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm"
          />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="block text-xs font-semibold uppercase tracking-wider">
            Sale price (PKR)
            <input
              type="number"
              required
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: Number(e.target.value) })
              }
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wider">
            Compare-at price
            <input
              type="number"
              value={form.compareAtPrice}
              onChange={(e) =>
                setForm({ ...form, compareAtPrice: e.target.value })
              }
              placeholder="Optional MRP"
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wider">
            Stock
            <input
              type="number"
              required
              value={form.stock}
              onChange={(e) =>
                setForm({ ...form, stock: Number(e.target.value) })
              }
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wider">
            Rating avg
            <input
              type="number"
              min={0}
              max={5}
              step={0.1}
              value={form.ratingAvg}
              onChange={(e) =>
                setForm({ ...form, ratingAvg: Number(e.target.value) })
              }
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wider">
            Rating count
            <input
              type="number"
              min={0}
              value={form.ratingCount}
              onChange={(e) =>
                setForm({ ...form, ratingCount: Number(e.target.value) })
              }
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
        </div>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Category
          <select
            required
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Image URL
          <input
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="https://... or /uploads/..."
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Attributes (one per line: Label: Value)
          <textarea
            rows={5}
            value={form.attributesText}
            onChange={(e) =>
              setForm({ ...form, attributesText: e.target.value })
            }
            placeholder={"Delivery Time: 1–4 Days\nPlant Size: 1–3 ft"}
            className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm font-normal normal-case tracking-normal"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Guarantee text
          <input
            value={form.guaranteeText}
            onChange={(e) =>
              setForm({ ...form, guaranteeText: e.target.value })
            }
            placeholder="6-Day Damage Replacement Guarantee — …"
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <div className="mt-3 flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) =>
                setForm({ ...form, featured: e.target.checked })
              }
            />
            Featured
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) =>
                setForm({ ...form, published: e.target.checked })
              }
            />
            Published
          </label>
        </div>
        <div className="mt-5 flex gap-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Saving…" : editingId ? "Update" : "Create"}
          </Button>
          {editingId ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setEditingId(null);
                setForm({ ...empty, categoryId: categories[0]?.id || "" });
              }}
            >
              Cancel
            </Button>
          ) : null}
        </div>
      </form>
    </div>
  );
}

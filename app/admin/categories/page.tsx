"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

type Category = {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  _count?: { products: number };
};

export default function AdminCategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [form, setForm] = useState({ name: "", description: "", image: "" });
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    setItems(await fetch("/api/categories").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch(editingId ? `/api/categories/${editingId}` : "/api/categories", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", description: "", image: "" });
    setEditingId(null);
    load();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-border bg-background p-5 shadow-soft">
        <h2 className="font-heading text-xl text-primary">Categories</h2>
        <ul className="mt-4 space-y-2">
          {items.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-xl border border-border px-3 py-3"
            >
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-muted">
                  {c._count?.products ?? 0} products
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  type="button"
                  onClick={() => {
                    setEditingId(c.id);
                    setForm({
                      name: c.name,
                      description: c.description || "",
                      image: c.image || "",
                    });
                  }}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  type="button"
                  onClick={async () => {
                    if (!confirm("Delete category and its products?")) return;
                    await fetch(`/api/categories/${c.id}`, { method: "DELETE" });
                    load();
                  }}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <form
        onSubmit={onSubmit}
        className="h-fit rounded-2xl border border-border bg-background p-5 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">
          {editingId ? "Edit category" : "Add category"}
        </h2>
        {(["name", "description", "image"] as const).map((key) => (
          <label
            key={key}
            className="mt-3 block text-xs font-semibold uppercase tracking-wider"
          >
            {key}
            {key === "description" ? (
              <textarea
                rows={3}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm"
              />
            ) : (
              <input
                required={key === "name"}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
              />
            )}
          </label>
        ))}
        <Button type="submit" className="mt-5">
          {editingId ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
}

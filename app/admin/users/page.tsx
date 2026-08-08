"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "ADMIN" | "STAFF" | "CUSTOMER";
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "STAFF" as User["role"],
  });

  async function load() {
    setUsers(await fetch("/api/users").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  async function createUser(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      alert((await res.json()).error || "Failed");
      return;
    }
    setForm({ name: "", email: "", phone: "", password: "", role: "STAFF" });
    load();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-border bg-background p-5 shadow-soft">
        <h2 className="font-heading text-xl text-primary">Users</h2>
        <ul className="mt-4 space-y-2">
          {users.map((u) => (
            <li
              key={u.id}
              className="flex items-center justify-between rounded-xl border border-border px-3 py-3"
            >
              <div>
                <p className="font-medium">
                  {u.name}{" "}
                  <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-[10px] uppercase text-secondary">
                    {u.role}
                  </span>
                </p>
                <p className="text-xs text-muted">{u.email}</p>
              </div>
              <div className="flex gap-2">
                <select
                  value={u.role}
                  onChange={async (e) => {
                    await fetch(`/api/users/${u.id}`, {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ role: e.target.value }),
                    });
                    load();
                  }}
                  className="h-9 rounded-lg border border-border px-2 text-xs"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="STAFF">STAFF</option>
                  <option value="CUSTOMER">CUSTOMER</option>
                </select>
                <Button
                  size="sm"
                  variant="ghost"
                  type="button"
                  onClick={async () => {
                    if (!confirm("Delete user?")) return;
                    await fetch(`/api/users/${u.id}`, { method: "DELETE" });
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
        onSubmit={createUser}
        className="h-fit rounded-2xl border border-border bg-background p-5 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">Create staff / user</h2>
        {(["name", "email", "phone", "password"] as const).map((key) => (
          <label
            key={key}
            className="mt-3 block text-xs font-semibold uppercase tracking-wider"
          >
            {key}
            <input
              required={key !== "phone"}
              type={key === "password" ? "password" : key === "email" ? "email" : "text"}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
            />
          </label>
        ))}
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Role
          <select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value as User["role"] })
            }
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          >
            <option value="STAFF">STAFF</option>
            <option value="ADMIN">ADMIN</option>
            <option value="CUSTOMER">CUSTOMER</option>
          </select>
        </label>
        <Button type="submit" className="mt-5">
          Create user
        </Button>
      </form>
    </div>
  );
}

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Registration failed");
      setLoading(false);
      return;
    }
    await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    setLoading(false);
    router.push("/account");
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-background/10 bg-background p-7 shadow-lift"
    >
      <h1 className="font-heading text-3xl text-primary">Create account</h1>
      <p className="mt-2 text-sm text-muted">
        Order plants online and track deliveries from your account.
      </p>
      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {(
        [
          ["name", "Full name", "text"],
          ["email", "Email", "email"],
          ["phone", "Phone", "tel"],
          ["password", "Password (min 6)", "password"],
        ] as const
      ).map(([key, label, type]) => (
        <label
          key={key}
          className="mt-4 block text-xs font-semibold uppercase tracking-wider text-primary"
        >
          {label}
          <input
            type={type}
            required={key !== "phone"}
            minLength={key === "password" ? 6 : undefined}
            value={form[key]}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          />
        </label>
      ))}
      <Button type="submit" className="mt-6 w-full" size="lg" disabled={loading}>
        {loading ? "Creating…" : "Register"}
      </Button>
      <p className="mt-4 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-secondary hover:text-accent">
          Sign in
        </Link>
      </p>
    </form>
  );
}

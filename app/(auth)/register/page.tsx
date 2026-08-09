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
      className="relative overflow-hidden rounded-[28px] border border-white/40 bg-background px-7 py-8 shadow-[0_25px_60px_rgba(0,0,0,0.28)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 -top-12 size-36 rounded-full bg-secondary/20 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-14 -right-10 size-40 rounded-full bg-accent/25 blur-2xl"
      />

      <div className="relative">
        <h1 className="text-center text-[1.65rem] font-bold leading-tight text-[#1a1f1c]">
          Create an account in seconds
        </h1>
        <p className="mt-2 text-center text-sm text-muted">
          Name, email and password — then start shopping plants online.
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
            ["phone", "Mobile number", "tel"],
            ["password", "Password (min 6)", "password"],
          ] as const
        ).map(([key, label, type]) => (
          <label
            key={key}
            className="mt-4 block text-sm font-semibold text-[#1a1f1c]"
          >
            {label}
            <input
              type={type}
              required={key !== "phone"}
              minLength={key === "password" ? 6 : undefined}
              value={form[key]}
              onChange={(e) =>
                setForm((f) => ({ ...f, [key]: e.target.value }))
              }
              className="mt-2 h-14 w-full rounded-2xl border border-border bg-background px-4 text-base outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </label>
        ))}

        <Button
          type="submit"
          className="mt-6 h-14 w-full rounded-2xl text-base"
          size="lg"
          disabled={loading}
        >
          {loading ? "Creating…" : "Continue"}
        </Button>

        <p className="mt-5 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-secondary hover:text-primary"
          >
            Sign in
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          By continuing you agree to our Terms & Privacy Policy.
        </p>
      </div>
    </form>
  );
}

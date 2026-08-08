"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }
    const me = await fetch("/api/auth/session").then((r) => r.json());
    const role = me?.user?.role;
    if (role === "ADMIN") router.push("/admin");
    else if (role === "STAFF") router.push("/staff");
    else
      router.push(
        callbackUrl.startsWith("/login") ? "/account" : callbackUrl,
      );
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-background/10 bg-background p-7 shadow-lift"
    >
      <h1 className="font-heading text-3xl text-primary">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to shop, track orders, or open your dashboard.
      </p>
      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      <label className="mt-5 block text-xs font-semibold uppercase tracking-wider text-primary">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
        />
      </label>
      <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-primary">
        Password
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
        />
      </label>
      <Button type="submit" className="mt-6 w-full" size="lg" disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </Button>
      <p className="mt-4 text-center text-sm text-muted">
        New customer?{" "}
        <Link
          href="/register"
          className="font-medium text-secondary hover:text-accent"
        >
          Create account
        </Link>
      </p>
      <p className="mt-3 text-center text-[11px] text-muted">
        Demo: admin@pattokinurseryfarm.com / Password123!
      </p>
    </form>
  );
}

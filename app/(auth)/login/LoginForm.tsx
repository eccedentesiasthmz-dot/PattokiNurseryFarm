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
          Sign in to your account
        </h1>
        <p className="mt-2 text-center text-sm text-muted">
          Email and password — shop, track orders, or open your dashboard.
        </p>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <label className="mt-7 block text-sm font-semibold text-[#1a1f1c]">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 h-14 w-full rounded-2xl border border-border bg-background px-4 text-base outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          />
        </label>
        <label className="mt-4 block text-sm font-semibold text-[#1a1f1c]">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 h-14 w-full rounded-2xl border border-border bg-background px-4 text-base outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          />
        </label>

        <Button
          type="submit"
          className="mt-6 h-14 w-full rounded-2xl text-base"
          size="lg"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Continue"}
        </Button>

        <p className="mt-5 text-center text-sm text-muted">
          New customer?{" "}
          <Link
            href="/register"
            className="font-semibold text-secondary hover:text-primary"
          >
            Create account
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          By continuing you agree to our Terms & Privacy Policy.
        </p>
      </div>
    </form>
  );
}

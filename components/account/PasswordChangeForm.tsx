"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type PasswordChangeFormProps = {
  className?: string;
  title?: string;
};

export function PasswordChangeForm({
  className,
  title = "Change password",
}: PasswordChangeFormProps) {
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (passwords.newPassword.length < 6) {
      setErr("New password must be at least 6 characters.");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setErr("New passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/account/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
        }),
      });

      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        setErr(data.error || `Could not change password (${res.status})`);
        return;
      }

      setMsg("Password changed successfully. Use the new password next time you sign in.");
      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch {
      setErr("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        className ||
        "rounded-2xl border border-border bg-background p-6 shadow-soft"
      }
    >
      <h2 className="font-heading text-xl text-primary">{title}</h2>
      <p className="mt-1 text-sm text-muted">
        Enter your current password, then choose a new one (min. 6 characters).
      </p>
      {msg ? (
        <p className="mt-3 rounded-xl bg-secondary/10 px-3 py-2 text-sm text-secondary">
          {msg}
        </p>
      ) : null}
      {err ? (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {err}
        </p>
      ) : null}

      {(
        [
          ["currentPassword", "Current password"],
          ["newPassword", "New password"],
          ["confirmPassword", "Confirm new password"],
        ] as const
      ).map(([key, label]) => (
        <label
          key={key}
          className="mt-3 block text-xs font-semibold uppercase tracking-wider text-primary"
        >
          {label}
          <input
            required
            type="password"
            autoComplete={
              key === "currentPassword" ? "current-password" : "new-password"
            }
            minLength={key === "currentPassword" ? 1 : 6}
            value={passwords[key]}
            onChange={(e) =>
              setPasswords({ ...passwords, [key]: e.target.value })
            }
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm font-normal normal-case tracking-normal text-foreground"
          />
        </label>
      ))}

      <Button type="submit" className="mt-5" disabled={saving}>
        {saving ? "Updating…" : "Update password"}
      </Button>
    </form>
  );
}

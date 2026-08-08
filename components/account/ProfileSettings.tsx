"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PasswordChangeForm } from "@/components/account/PasswordChangeForm";

type Profile = {
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  city: string | null;
};

export function ProfileSettings({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [profile, setProfile] = useState({
    name: initial.name,
    phone: initial.phone || "",
    address: initial.address || "",
    city: initial.city || "",
  });
  const [profileMsg, setProfileMsg] = useState("");
  const [profileErr, setProfileErr] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg("");
    setProfileErr("");
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    const data = await res.json().catch(() => ({}));
    setSavingProfile(false);
    if (!res.ok) {
      setProfileErr(data.error || "Could not update profile");
      return;
    }
    setProfileMsg("Profile updated.");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <PasswordChangeForm />

      <form
        onSubmit={saveProfile}
        className="rounded-2xl border border-border bg-background p-6 shadow-soft"
      >
        <h2 className="font-heading text-xl text-primary">Profile details</h2>
        <p className="mt-1 text-sm text-muted">
          Update your name, phone, and delivery address.
        </p>
        {profileMsg ? (
          <p className="mt-3 text-sm text-secondary">{profileMsg}</p>
        ) : null}
        {profileErr ? (
          <p className="mt-3 text-sm text-red-600">{profileErr}</p>
        ) : null}

        <label className="mt-4 block text-xs font-semibold uppercase tracking-wider">
          Full name
          <input
            required
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Email (read-only)
          <input
            disabled
            value={initial.email}
            className="mt-2 h-11 w-full rounded-xl border border-border bg-primary/5 px-3 text-sm text-muted"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Phone
          <input
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          Address
          <input
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <label className="mt-3 block text-xs font-semibold uppercase tracking-wider">
          City
          <input
            value={profile.city}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
            className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm"
          />
        </label>
        <Button type="submit" className="mt-5" disabled={savingProfile}>
          {savingProfile ? "Saving…" : "Save profile"}
        </Button>
      </form>
    </div>
  );
}

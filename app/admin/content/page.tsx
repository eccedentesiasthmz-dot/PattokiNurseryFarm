"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  banksToText,
  defaultBanks,
  defaultSocials,
  parseJsonArray,
  type BankAccount,
  type SocialLink,
} from "@/lib/cms-types";

const textFields: { key: string; label: string; multiline?: boolean }[] = [
  { key: "siteName", label: "Site name" },
  { key: "tagline", label: "Tagline" },
  { key: "description", label: "SEO / site description", multiline: true },
  { key: "phone", label: "Phone" },
  { key: "whatsapp", label: "WhatsApp number" },
  { key: "whatsappHref", label: "WhatsApp link (wa.me)" },
  { key: "email", label: "Email" },
  { key: "address", label: "Address", multiline: true },
  { key: "mapEmbedUrl", label: "Google Maps embed URL", multiline: true },
  { key: "hoursWeekdays", label: "Weekday hours" },
  { key: "hoursSunday", label: "Sunday hours" },
  { key: "heroHeading", label: "Hero heading" },
  { key: "heroSubheading", label: "Hero subheading", multiline: true },
  { key: "heroImage", label: "Hero image URL" },
  { key: "aboutTitle", label: "About title" },
  { key: "aboutBody", label: "About body", multiline: true },
  { key: "shippingFee", label: "Shipping fee (PKR)" },
];

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function AdminContentPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [socials, setSocials] = useState<SocialLink[]>(defaultSocials());
  const [banks, setBanks] = useState<BankAccount[]>(defaultBanks());
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        setForm(data);
        setSocials(parseJsonArray(data.socialsJson, defaultSocials()));
        setBanks(parseJsonArray(data.bankAccountsJson, defaultBanks()));
        setLoading(false);
      });
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      socialsJson: JSON.stringify(socials),
      bankAccountsJson: JSON.stringify(banks),
      bankDetails: banksToText(banks),
      phoneHref: form.phoneHref || `tel:${form.phone?.replace(/\s/g, "")}`,
      emailHref: form.emailHref || `mailto:${form.email}`,
      whatsappHref:
        form.whatsappHref ||
        `https://wa.me/${(form.whatsapp || "").replace(/\D/g, "")}`,
    };
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading) {
    return <p className="text-muted">Loading site settings…</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl text-primary">
            Website content & settings
          </h2>
          <p className="mt-1 text-sm text-muted">
            Edit contact info, hero, about text, social links, and bank accounts
            from this UI — no code changes needed.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {saved ? <p className="text-sm text-secondary">Saved</p> : null}
          <Button type="submit" size="lg">
            Save all changes
          </Button>
        </div>
      </div>

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <h3 className="font-heading text-xl text-primary">
          Business & contact info
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {textFields.map((field) => (
            <label
              key={field.key}
              className={`block text-xs font-semibold uppercase tracking-wider text-primary ${
                field.multiline ? "md:col-span-2" : ""
              }`}
            >
              {field.label}
              {field.multiline ? (
                <textarea
                  rows={field.key === "aboutBody" ? 6 : 3}
                  value={form[field.key] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [field.key]: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm font-normal normal-case tracking-normal"
                />
              ) : (
                <input
                  value={form[field.key] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [field.key]: e.target.value })
                  }
                  className="mt-2 h-11 w-full rounded-xl border border-border px-3 text-sm font-normal normal-case tracking-normal"
                />
              )}
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-primary">
              Social media accounts
            </h3>
            <p className="text-sm text-muted">
              Add, edit, disable, or remove links shown in the footer.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setSocials((prev) => [
                ...prev,
                {
                  id: newId(),
                  platform: "custom",
                  label: "New social",
                  url: "",
                  enabled: true,
                },
              ])
            }
          >
            Add social
          </Button>
        </div>
        <div className="mt-4 space-y-3">
          {socials.map((social, index) => (
            <div
              key={social.id}
              className="grid gap-3 rounded-xl border border-border p-4 md:grid-cols-[1fr_1fr_1.4fr_auto_auto]"
            >
              <input
                value={social.label}
                onChange={(e) => {
                  const next = [...socials];
                  next[index] = { ...social, label: e.target.value };
                  setSocials(next);
                }}
                placeholder="Label"
                className="h-10 rounded-lg border border-border px-3 text-sm"
              />
              <select
                value={social.platform}
                onChange={(e) => {
                  const next = [...socials];
                  next[index] = { ...social, platform: e.target.value };
                  setSocials(next);
                }}
                className="h-10 rounded-lg border border-border px-3 text-sm"
              >
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="youtube">YouTube</option>
                <option value="tiktok">TikTok</option>
                <option value="custom">Custom</option>
              </select>
              <input
                value={social.url}
                onChange={(e) => {
                  const next = [...socials];
                  next[index] = { ...social, url: e.target.value };
                  setSocials(next);
                }}
                placeholder="https://"
                className="h-10 rounded-lg border border-border px-3 text-sm"
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={social.enabled}
                  onChange={(e) => {
                    const next = [...socials];
                    next[index] = { ...social, enabled: e.target.checked };
                    setSocials(next);
                  }}
                />
                Enabled
              </label>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() =>
                  setSocials((prev) => prev.filter((s) => s.id !== social.id))
                }
              >
                Delete
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-primary">Bank accounts</h3>
            <p className="text-sm text-muted">
              Enabled accounts appear at checkout for bank-transfer payments.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setBanks((prev) => [
                ...prev,
                {
                  id: newId(),
                  bankName: "",
                  accountTitle: "",
                  accountNumber: "",
                  iban: "",
                  enabled: true,
                },
              ])
            }
          >
            Add bank account
          </Button>
        </div>
        <div className="mt-4 space-y-4">
          {banks.map((bank, index) => (
            <div
              key={bank.id}
              className="space-y-3 rounded-xl border border-border p-4"
            >
              <div className="grid gap-3 md:grid-cols-2">
                {(
                  [
                    ["bankName", "Bank name"],
                    ["accountTitle", "Account title"],
                    ["accountNumber", "Account number"],
                    ["iban", "IBAN"],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="block text-xs font-semibold uppercase tracking-wider"
                  >
                    {label}
                    <input
                      value={bank[key]}
                      onChange={(e) => {
                        const next = [...banks];
                        next[index] = { ...bank, [key]: e.target.value };
                        setBanks(next);
                      }}
                      className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                    />
                  </label>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={bank.enabled}
                    onChange={(e) => {
                      const next = [...banks];
                      next[index] = { ...bank, enabled: e.target.checked };
                      setBanks(next);
                    }}
                  />
                  Enabled for checkout
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setBanks((prev) => prev.filter((b) => b.id !== bank.id))
                  }
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="submit" size="lg">
          Save all changes
        </Button>
      </div>
    </form>
  );
}

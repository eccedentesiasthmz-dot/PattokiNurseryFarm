"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  banksToText,
  defaultBanks,
  defaultHeroSlides,
  defaultHomeSlides,
  defaultPaymentMethods,
  defaultSocials,
  defaultWallets,
  parseJsonArray,
  type BankAccount,
  type HeroSlide,
  type HomeSlide,
  type PaymentMethodSetting,
  type SocialLink,
  type WalletAccount,
} from "@/lib/cms-types";
import { normalizeMapEmbedUrl } from "@/lib/format";
import { compressImageForUpload } from "@/lib/compress-image";

const textFields: { key: string; label: string; multiline?: boolean }[] = [
  { key: "siteName", label: "Site name" },
  { key: "tagline", label: "Tagline" },
  { key: "description", label: "SEO / site description", multiline: true },
  { key: "phone", label: "Phone" },
  { key: "whatsapp", label: "WhatsApp number" },
  { key: "whatsappHref", label: "WhatsApp link (wa.me)" },
  { key: "email", label: "Email" },
  { key: "address", label: "Address", multiline: true },
  {
    key: "mapEmbedUrl",
    label: "Google Maps embed URL (src only, or paste full iframe)",
    multiline: true,
  },
  { key: "hoursWeekdays", label: "Weekday hours" },
  { key: "hoursSunday", label: "Sunday hours" },
  { key: "heroHeading", label: "Default hero heading" },
  { key: "heroSubheading", label: "Default hero subheading", multiline: true },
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
  const [wallets, setWallets] = useState<WalletAccount[]>(defaultWallets());
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodSetting[]>(
    defaultPaymentMethods(),
  );
  const [slides, setSlides] = useState<HeroSlide[]>(defaultHeroSlides());
  const [homeSlides, setHomeSlides] = useState<HomeSlide[]>(defaultHomeSlides());
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [uploadMessage, setUploadMessage] = useState("");
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        setForm(data);
        setSocials(parseJsonArray(data.socialsJson, defaultSocials()));
        setBanks(parseJsonArray(data.bankAccountsJson, defaultBanks()));
        setWallets(parseJsonArray(data.walletAccountsJson, defaultWallets()));
        setPaymentMethods(
          parseJsonArray(data.paymentMethodsJson, defaultPaymentMethods()),
        );
        const parsed = parseJsonArray<HeroSlide>(data.heroSlidesJson, []);
        setSlides(
          parsed.length > 0
            ? parsed
            : defaultHeroSlides(
                data.heroImage,
                data.heroHeading,
                data.heroSubheading,
              ),
        );
        const parsedHome = parseJsonArray<HomeSlide>(data.homeSlidesJson, []);
        setHomeSlides(
          parsedHome.length > 0 || data.homeSlidesJson === "[]"
            ? parsedHome
            : defaultHomeSlides(),
        );
        setLoading(false);
      });
  }, []);

  async function uploadSlideImage(
    slideId: string,
    file: File,
    target: "hero" | "home" = "hero",
  ) {
    setUploadingId(slideId);
    setUploadMessage("Uploading… please wait");
    try {
      const compressed = await compressImageForUpload(file);
      const body = new FormData();
      body.append("file", compressed);
      body.append("alt", "Homepage banner");
      const res = await fetch("/api/upload", { method: "POST", body });
      const media = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !media.url) {
        setUploadMessage(
          media.error ||
            "Upload failed. Use a JPG/PNG under 4MB, then Save all changes.",
        );
        return;
      }
      if (target === "home") {
        setHomeSlides((prev) =>
          prev.map((s) => (s.id === slideId ? { ...s, image: media.url! } : s)),
        );
      } else {
        setSlides((prev) =>
          prev.map((s) => (s.id === slideId ? { ...s, image: media.url! } : s)),
        );
      }
      setUploadMessage(
        `Uploaded OK (${media.url}). Ab zaroor "Save all changes" dabayein — warna homepage pe nahi aayegi.`,
      );
    } catch {
      setUploadMessage("Upload failed. Check your connection and try again.");
    } finally {
      setUploadingId(null);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const slidesToSave =
      slides.length > 0
        ? slides
        : [
            {
              id: newId(),
              image: "",
              heading: "",
              subheading: "",
              enabled: true,
            },
          ];
    const firstEnabled = slidesToSave.find((s) => s.enabled && s.image.trim());
    const mapEmbedUrl = normalizeMapEmbedUrl(form.mapEmbedUrl);
    const payload = {
      ...form,
      mapEmbedUrl,
      heroSlidesJson: JSON.stringify(slidesToSave),
      homeSlidesJson: JSON.stringify(homeSlides),
      heroImage: firstEnabled?.image || "",
      socialsJson: JSON.stringify(socials),
      bankAccountsJson: JSON.stringify(banks),
      bankDetails: banksToText(banks),
      walletAccountsJson: JSON.stringify(wallets),
      paymentMethodsJson: JSON.stringify(paymentMethods),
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
    setForm((prev) => ({
      ...prev,
      heroImage: payload.heroImage,
      mapEmbedUrl,
    }));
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
            Edit banners, contact info, about text, social links, and bank
            accounts from this UI — no code changes needed.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {saved ? <p className="text-sm text-secondary">Saved</p> : null}
          <Button type="submit" size="lg">
            Save all changes
          </Button>
        </div>
      </div>

      {uploadMessage ? (
        <p className="rounded-xl border border-secondary/30 bg-secondary/10 px-4 py-3 text-sm text-primary">
          {uploadMessage}
        </p>
      ) : null}

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-primary">
              Top home slider
            </h3>
            <p className="mt-1 text-sm text-muted">
              Pehla section homepage pe — rounded corners, side margins, right→left
              auto slide. Public image URL use karein (ya Media se upload + Copy
              URL).
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setHomeSlides((prev) => [
                ...prev,
                {
                  id: newId(),
                  image: "",
                  link: "/shop",
                  enabled: true,
                },
              ])
            }
          >
            Add slide
          </Button>
        </div>
        <div className="mt-4 space-y-4">
          {homeSlides.map((slide, index) => (
            <div
              key={slide.id}
              className="space-y-3 rounded-xl border border-border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-primary">
                  Slide {index + 1}
                </p>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={slide.enabled}
                      onChange={(e) => {
                        const next = [...homeSlides];
                        next[index] = { ...slide, enabled: e.target.checked };
                        setHomeSlides(next);
                      }}
                    />
                    Enabled
                  </label>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setHomeSlides((prev) =>
                        prev.filter((s) => s.id !== slide.id),
                      )
                    }
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <label className="block text-xs font-semibold uppercase tracking-wider">
                Image URL
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    value={slide.image}
                    onChange={(e) => {
                      const next = [...homeSlides];
                      next[index] = { ...slide, image: e.target.value };
                      setHomeSlides(next);
                    }}
                    placeholder="https://… or /uploads/…"
                    className="h-10 min-w-[220px] flex-1 rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  />
                  <input
                    ref={(el) => {
                      fileRefs.current[`home-${slide.id}`] = el;
                    }}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadSlideImage(slide.id, file, "home");
                      e.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={uploadingId === slide.id}
                    onClick={() =>
                      fileRefs.current[`home-${slide.id}`]?.click()
                    }
                  >
                    {uploadingId === slide.id ? "Uploading…" : "Upload"}
                  </Button>
                </div>
              </label>
              {slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.image}
                  alt=""
                  className="h-28 w-full max-w-md rounded-lg object-cover"
                />
              ) : null}
              <label className="block text-xs font-semibold uppercase tracking-wider">
                Click link (optional)
                <input
                  value={slide.link}
                  onChange={(e) => {
                    const next = [...homeSlides];
                    next[index] = { ...slide, link: e.target.value };
                    setHomeSlides(next);
                  }}
                  placeholder="/shop"
                  className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                />
              </label>
            </div>
          ))}
          {homeSlides.length === 0 ? (
            <p className="text-sm text-muted">
              No top slides — homepage slider will stay hidden until you add one.
            </p>
          ) : null}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-primary">
              Full-screen hero banners
            </h3>
            <p className="mt-1 text-sm text-muted">
              Auto-sliding full-bleed hero behind the brand text. Upload an
              image (under 4MB), wait for the URL to fill, then click{" "}
              <strong>Save all changes</strong> — upload alone does not publish.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setSlides((prev) => [
                ...prev,
                {
                  id: newId(),
                  image: "",
                  heading: "",
                  subheading: "",
                  enabled: true,
                },
              ])
            }
          >
            Add slide
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="space-y-3 rounded-xl border border-border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-primary">
                  Slide {index + 1}
                </p>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={slide.enabled}
                      onChange={(e) => {
                        const next = [...slides];
                        next[index] = { ...slide, enabled: e.target.checked };
                        setSlides(next);
                      }}
                    />
                    Enabled
                  </label>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setSlides((prev) => prev.filter((s) => s.id !== slide.id))
                    }
                  >
                    Delete
                  </Button>
                </div>
              </div>

              <label className="block text-xs font-semibold uppercase tracking-wider">
                Image URL
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    value={slide.image}
                    onChange={(e) => {
                      const next = [...slides];
                      next[index] = { ...slide, image: e.target.value };
                      setSlides(next);
                    }}
                    placeholder="https://… or /uploads/…"
                    className="h-10 min-w-[220px] flex-1 rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  />
                  <input
                    ref={(el) => {
                      fileRefs.current[slide.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadSlideImage(slide.id, file);
                      e.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={uploadingId === slide.id}
                    onClick={() => fileRefs.current[slide.id]?.click()}
                  >
                    {uploadingId === slide.id ? "Uploading…" : "Upload"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      const next = [...slides];
                      next[index] = { ...slide, image: "" };
                      setSlides(next);
                    }}
                  >
                    Remove image
                  </Button>
                </div>
              </label>

              {slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.image}
                  alt=""
                  className="h-28 w-full max-w-md rounded-lg object-cover"
                />
              ) : (
                <p className="text-xs text-muted">
                  No image — this slide will show a green gradient background.
                </p>
              )}

              <div className="grid gap-3 md:grid-cols-2">
                <label className="block text-xs font-semibold uppercase tracking-wider">
                  Heading (optional)
                  <input
                    value={slide.heading}
                    onChange={(e) => {
                      const next = [...slides];
                      next[index] = { ...slide, heading: e.target.value };
                      setSlides(next);
                    }}
                    placeholder="Uses default hero heading if empty"
                    className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-wider md:col-span-2">
                  Subheading (optional)
                  <textarea
                    rows={2}
                    value={slide.subheading}
                    onChange={(e) => {
                      const next = [...slides];
                      next[index] = { ...slide, subheading: e.target.value };
                      setSlides(next);
                    }}
                    placeholder="Uses default hero subheading if empty"
                    className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm font-normal normal-case tracking-normal"
                  />
                </label>
              </div>
            </div>
          ))}
          {slides.length === 0 ? (
            <p className="text-sm text-muted">
              No slides yet. Add a slide or save with defaults after reloading.
            </p>
          ) : null}
        </div>
      </section>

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
        <h3 className="font-heading text-xl text-primary">Payment methods</h3>
        <p className="mt-1 text-sm text-muted">
          Enable or disable methods shown on checkout and the homepage.
        </p>
        <div className="mt-4 space-y-3">
          {paymentMethods.map((method, index) => (
            <div
              key={method.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border px-4 py-3"
            >
              <div>
                <p className="font-medium text-primary">{method.label}</p>
                <p className="text-xs text-muted">
                  {method.requiresReceipt
                    ? "Requires receipt upload at checkout"
                    : "No receipt required"}
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={method.enabled}
                  onChange={(e) => {
                    const next = [...paymentMethods];
                    next[index] = { ...method, enabled: e.target.checked };
                    setPaymentMethods(next);
                  }}
                />
                Enabled
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-background p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-primary">
              JazzCash & Easypaisa
            </h3>
            <p className="text-sm text-muted">
              Wallet numbers shown when customers select JazzCash / Easypaisa.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setWallets((prev) => [
                ...prev,
                {
                  id: newId(),
                  provider: "jazzcash",
                  accountTitle: "",
                  accountNumber: "",
                  enabled: true,
                },
              ])
            }
          >
            Add wallet account
          </Button>
        </div>
        <div className="mt-4 space-y-4">
          {wallets.map((wallet, index) => (
            <div
              key={wallet.id}
              className="space-y-3 rounded-xl border border-border p-4"
            >
              <div className="grid gap-3 md:grid-cols-3">
                <label className="block text-xs font-semibold uppercase tracking-wider">
                  Provider
                  <select
                    value={wallet.provider}
                    onChange={(e) => {
                      const next = [...wallets];
                      next[index] = {
                        ...wallet,
                        provider: e.target.value as WalletAccount["provider"],
                      };
                      setWallets(next);
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  >
                    <option value="jazzcash">JazzCash</option>
                    <option value="easypaisa">Easypaisa</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold uppercase tracking-wider">
                  Account title
                  <input
                    value={wallet.accountTitle}
                    onChange={(e) => {
                      const next = [...wallets];
                      next[index] = {
                        ...wallet,
                        accountTitle: e.target.value,
                      };
                      setWallets(next);
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-wider">
                  Mobile / account #
                  <input
                    value={wallet.accountNumber}
                    onChange={(e) => {
                      const next = [...wallets];
                      next[index] = {
                        ...wallet,
                        accountNumber: e.target.value,
                      };
                      setWallets(next);
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-border px-3 text-sm font-normal normal-case tracking-normal"
                  />
                </label>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={wallet.enabled}
                    onChange={(e) => {
                      const next = [...wallets];
                      next[index] = { ...wallet, enabled: e.target.checked };
                      setWallets(next);
                    }}
                  />
                  Enabled for checkout
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setWallets((prev) =>
                      prev.filter((w) => w.id !== wallet.id),
                    )
                  }
                >
                  Delete
                </Button>
              </div>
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

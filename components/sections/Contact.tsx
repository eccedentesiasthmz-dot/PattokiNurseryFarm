"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { contactContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

export function Contact() {
  const settings = useSiteSettings();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend-only: opens mailto. Wire to Formspree later if needed.
    const subject = encodeURIComponent(
      `Enquiry from ${form.name || "Website Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
    );
    window.location.href = `${settings.emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding bg-white/40">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={contactContent.eyebrow}
            title={contactContent.title}
            subtitle={contactContent.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-6">
              <div className="glass rounded-3xl p-6 md:p-8">
                <ul className="space-y-5 text-sm text-muted">
                  <li className="flex gap-3">
                    <FiMapPin className="mt-0.5 size-5 shrink-0 text-secondary" />
                    <span>{settings.address}</span>
                  </li>
                  <li>
                    <a
                      href={settings.phoneHref}
                      className="flex items-center gap-3 transition-colors hover:text-primary"
                    >
                      <FiPhone className="size-5 shrink-0 text-secondary" />
                      {settings.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={settings.emailHref}
                      className="flex items-center gap-3 transition-colors hover:text-primary"
                    >
                      <FiMail className="size-5 shrink-0 text-secondary" />
                      {settings.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <FiClock className="mt-0.5 size-5 shrink-0 text-secondary" />
                    <span>
                      {settings.hoursWeekdays}
                      <br />
                      {settings.hoursSunday}
                    </span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <MagneticButton asChild variant="accent" size="md">
                    <a
                      href={settings.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaWhatsapp className="size-4" />
                      WhatsApp Us
                    </a>
                  </MagneticButton>
                  <Button asChild variant="outline" size="md">
                    <a href={settings.phoneHref}>Call Now</a>
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
                {settings.mapEmbedUrl.startsWith("http") ? (
                  <iframe
                    title={`${settings.siteName} location map`}
                    src={settings.mapEmbedUrl}
                    className="h-72 w-full border-0 md:h-80"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-72 items-center justify-center bg-primary/5 px-6 text-center text-sm text-muted md:h-80">
                    Map URL missing or invalid. Update it in Admin → Website
                    content (Google Maps embed URL).
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="glass rounded-3xl p-6 md:p-8"
              noValidate
            >
              <div className="grid gap-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-primary">
                    {contactContent.form.nameLabel}
                  </span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    className="h-12 w-full rounded-2xl border border-border bg-background/80 px-4 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-primary">
                    {contactContent.form.emailLabel}
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    className="h-12 w-full rounded-2xl border border-border bg-background/80 px-4 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    autoComplete="email"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-primary">
                    {contactContent.form.phoneLabel}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="h-12 w-full rounded-2xl border border-border bg-background/80 px-4 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    autoComplete="tel"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-primary">
                    {contactContent.form.messageLabel}
                  </span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    required
                    rows={5}
                    className="w-full resize-y rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                  />
                </label>
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  {contactContent.form.submitLabel}
                </Button>
                <p className="text-xs text-muted">{contactContent.form.note}</p>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

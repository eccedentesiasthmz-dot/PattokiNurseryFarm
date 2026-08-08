"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

export function WhatsAppFloat() {
  const settings = useSiteSettings();
  return (
    <a
      href={settings.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${settings.siteName} on WhatsApp`}
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:bottom-8 md:right-8"
    >
      <FaWhatsapp className="size-7" />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}

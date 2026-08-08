"use client";

import { createContext, useContext } from "react";
import type { ResolvedSiteSettings } from "@/lib/site-settings";

const SiteSettingsContext = createContext<ResolvedSiteSettings | null>(null);

export function SiteSettingsProvider({
  value,
  children,
}: {
  value: ResolvedSiteSettings;
  children: React.ReactNode;
}) {
  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) {
    throw new Error("useSiteSettings must be used within SiteSettingsProvider");
  }
  return ctx;
}

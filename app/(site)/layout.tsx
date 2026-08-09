import { SiteShell } from "@/components/layout/SiteShell";
import { SiteSettingsProvider } from "@/components/providers/SiteSettingsProvider";
import { getResolvedSiteSettings } from "@/lib/site-settings";

// Always read latest CMS settings (hero slides, contact, etc.) — never serve a stale cache
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getResolvedSiteSettings();

  return (
    <SiteSettingsProvider value={settings}>
      <SiteShell>{children}</SiteShell>
    </SiteSettingsProvider>
  );
}

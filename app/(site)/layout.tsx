import { SiteShell } from "@/components/layout/SiteShell";
import { SiteSettingsProvider } from "@/components/providers/SiteSettingsProvider";
import { getResolvedSiteSettings } from "@/lib/site-settings";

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

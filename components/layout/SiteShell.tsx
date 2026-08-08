import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { PageLoader } from "@/components/shared/PageLoader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <PageLoader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </SmoothScroll>
  );
}

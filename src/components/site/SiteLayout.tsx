import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MobileActionBar } from "./MobileActionBar";

export function SiteLayout({ children, transparentHeader = false }: { children: ReactNode; transparentHeader?: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader transparent={transparentHeader} />
      <main className={transparentHeader ? "" : "pt-24 md:pt-28"}>{children}</main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}

import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/seo";

export const metadata = { metadataBase: new URL(site), applicationName: "یام‌یام" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="fa">{children}</SiteShell>;
}

import { SiteShell } from "@/components/site-shell";
import { labels } from "@/lib/routes";
import { site } from "@/lib/seo";

export const metadata = { metadataBase: new URL(site), applicationName: labels.fa.brand };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="fa">{children}</SiteShell>;
}

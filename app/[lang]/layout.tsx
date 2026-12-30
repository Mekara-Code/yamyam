import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { languages } from "@/lib/routes";
import { site } from "@/lib/seo";

export const metadata = { metadataBase: new URL(site), applicationName: "Yam Yam" };
export const dynamicParams = false;
export function generateStaticParams() {
  return languages.filter(lang => lang !== "fa").map(lang => ({ lang }));
}

export default async function InternationalLayout({ children, params }: {
  children: React.ReactNode; params: Promise<{lang: string}>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "ar" && lang !== "ru") notFound();
  return <SiteShell lang={lang}>{children}</SiteShell>;
}

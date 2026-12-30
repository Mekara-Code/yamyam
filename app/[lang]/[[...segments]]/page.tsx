import { notFound } from "next/navigation";
import { MarketPage, marketMetadata } from "@/components/market-page";
import { keys, routes, type Lang } from "@/lib/routes";

export const dynamicParams = false;
export function generateStaticParams() {
  return keys.map(key => ({ segments: routes[key].split("/").filter(Boolean) }));
}

type Props = { params: Promise<{lang: Lang; segments?: string[]}> };
async function resolvePage(params: Props["params"]) {
  const { lang, segments = [] } = await params;
  const page = keys.find(key => routes[key] === (segments.length ? "/" + segments.join("/") + "/" : "/"));
  if (!page) notFound();
  return { page, lang };
}

export async function generateMetadata({ params }: Props) {
  const { page, lang } = await resolvePage(params);
  return marketMetadata(page, lang);
}

export default async function LocalPage({ params }: Props) {
  return <MarketPage {...await resolvePage(params)} />;
}

import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("export");

export default function Page() {
  return <MarketPage page="export" />;
}

import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("small");

export default function Page() {
  return <MarketPage page="small" />;
}

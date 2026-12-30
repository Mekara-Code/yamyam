import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("products");

export default function Page() {
  return <MarketPage page="products" />;
}

import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("product");

export default function Page() {
  return <MarketPage page="product" />;
}

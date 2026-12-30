import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("about");

export default function Page() {
  return <MarketPage page="about" />;
}

import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("contact");

export default function Page() {
  return <MarketPage page="contact" />;
}

import { MarketPage, marketMetadata } from "@/components/market-page";

export const metadata = marketMetadata("wholesale");

export default function Page() {
  return <MarketPage page="wholesale" />;
}

import type { Metadata } from "next";
import { TomatoPaste } from "./tomato-paste";

export const metadata: Metadata = {
  title: "رب گوجه‌فرنگی یام‌یام | قوطی ۸۰۰ گرمی",
  description: "رب گوجه‌فرنگی یام‌یام، نکاتی برای تفت دادن رب و دستور پخت پاستا با سس گوجه و ریحان.",
};

export default function ProductPage() {
  return <TomatoPaste />;
}

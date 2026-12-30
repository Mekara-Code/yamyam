"use client";

import { useState } from "react";
import { email } from "@/lib/contact";
import type { Lang } from "@/lib/routes";
import styles from "./market.module.css";

const terms = {
  fa: ["محاسبهٔ وزن سفارش", "کارتن ۱۲ عددی", "قوطی", "کیلوگرم خالص", "استعلام این سفارش", "مقصد و زمان تحویل"],
  en: ["Calculate your order", "Cases of 12", "cans", "kg net", "Request a quote", "Destination and date"],
  ar: ["حساب وزن الطلب", "عدد الكراتين من ١٢ علبة", "علبة", "كغ صافي", "اطلب عرض سعر", "الوجهة وتاريخ التسليم"],
  ru: ["Расчёт партии", "Коробки по 12 банок", "шт.", "кг нетто", "Запросить цену", "Место и дата поставки"],
};

export function PackCalculator({ lang }: { lang: Lang }) {
  const [a, setA] = useState("1");
  const [b, setB] = useState("1");
  const [title, cases, cans, kg, ask, destination] = terms[lang];
  const format = new Intl.NumberFormat(lang);
  const count = (Number(a) + Number(b)) * 12;
  const weight = (Number(a) + Number(b) * 2) * 4.8;
  const result = format.format(count) + " " + cans + " · " + format.format(weight) + " " + kg;
  function normalize(value: string) {
    return value.replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) % 16)).replace(/[^0-9]/g, "").slice(0, 6);
  }
  const body = [cases, "400 g × " + (a || 0), "800 g × " + (b || 0), result, destination + " …"].join("\n");
  return (
    <section className={styles.calc} id="calculate">
      <h2>{title}</h2>
      <div>
        {[a,b].map((value, i) => (
          <label key={i}>{cases} · <bdi dir="ltr">{i ? 800 : 400} g</bdi>
            <input inputMode="numeric" value={value} onChange={event => (i ? setB : setA)(normalize(event.target.value))} />
          </label>
        ))}
      </div>
      <output aria-live="polite">{result}</output>
      {count > 0 && <a className={styles.primary} href={`mailto:${email}?subject=${encodeURIComponent(ask + " | Yam Yam")}&body=${encodeURIComponent(body)}`}>{ask}</a>}
    </section>
  );
}

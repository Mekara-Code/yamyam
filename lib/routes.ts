export const languages = ["fa", "en", "ar", "ru"] as const;
export type Lang = typeof languages[number];
export const languageNames = { fa: "فارسی", en: "English", ar: "العربية", ru: "Русский" };
export const routes = {
  home: "/", products: "/products/", product: "/products/tomato-paste-800g/", small: "/products/tomato-paste-400g/",
  wholesale: "/wholesale/", export: "/export/", contact: "/contact/", about: "/about/", blog: "/blog/",
} as const;
export type PageKey = keyof typeof routes;
export const keys = Object.keys(routes) as PageKey[];
export function localPath(lang: Lang, page: PageKey) {
  return (lang === "fa" ? "" : "/" + lang) + routes[page];
}

export const labels = {
  fa: { small: "رب گوجه‌فرنگی یام یام ۴۰۰ گرمی", home: "خانه", products: "محصولات", product: "رب گوجه‌فرنگی یام یام ۸۰۰ گرمی", wholesale: "خرید عمده", export: "صادرات", contact: "تماس با ما", about: "درباره ما", blog: "مجله", skip: "رفتن به محتوای اصلی", top: "بازگشت به بالا", links: "پیوندها", brand: "یام یام" },
  en: { small: "Yam Yam tomato paste, 400 g", home: "Home", products: "Products", product: "Yam Yam tomato paste, 800 g", wholesale: "Wholesale", export: "Export", contact: "Contact", about: "About", blog: "Recipes", skip: "Skip to content", top: "Back to top", links: "Explore", brand: "Yam Yam" },
  ar: { small: "معجون طماطم يام يام ٤٠٠ غ", home: "الرئيسية", products: "المنتجات", product: "معجون طماطم يام يام ٨٠٠ غ", wholesale: "البيع بالجملة", export: "التصدير", contact: "اتصل بنا", about: "من نحن", blog: "وصفات", skip: "انتقل إلى المحتوى", top: "العودة للأعلى", links: "روابط", brand: "يام يام" },
  ru: { small: "Томатная паста Yam Yam, 400 г", home: "Главная", products: "Продукты", product: "Томатная паста Yam Yam, 800 г", wholesale: "Оптовые закупки", export: "Экспорт", contact: "Контакты", about: "О нас", blog: "Рецепты", skip: "К содержанию", top: "Наверх", links: "Разделы", brand: "Yam Yam" },
};

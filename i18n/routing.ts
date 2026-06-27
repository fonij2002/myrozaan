import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fa", "en"],
  defaultLocale: "fa",
  localePrefix: "always",

  // مهم:
  // دیگر بر اساس زبان مرورگر یا کوکی قبلی به /en ریدایرکت نمی‌کند
  localeDetection: false,
});

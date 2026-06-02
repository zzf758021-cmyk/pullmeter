import { translations, type TranslationKey } from "./translations";
export type { TranslationKey };

export type Locale = "en" | "zh";

/**
 * 获取翻译文本。zh 值缺失时自动 fallback 到 en。
 */
export function t(locale: Locale | undefined, key: TranslationKey): string {
  const l: Locale = locale || "en";
  const entry = translations[key];
  if (!entry) return key;
  return entry[l] || entry.en || key;
}

/**
 * 返回绑定到指定 locale 的翻译函数，在 .astro 模板中使用。
 *
 * Usage:
 *   const __ = useTranslations(Astro.currentLocale);
 *   <span>{__('nav.home')}</span>
 */
export function useTranslations(locale: string | undefined) {
  const l = (locale || "en") as Locale;
  return (key: TranslationKey) => t(l, key);
}

/**
 * 根据 locale 为路径添加前缀。
 * en → "/about/" 不变
 * zh → "/zh/about/"
 *
 * Usage:
 *   <a href={localizePath(locale, '/products/')}>
 */
export function localizePath(locale: string | undefined, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!locale || locale === "en") return normalized;
  return `/${locale}${normalized}`;
}

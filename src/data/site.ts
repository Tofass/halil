/** Main contact channel: WhatsApp. Digits only for wa.me links. */
export const WA_NUMBER = "905510865298";
export const WA_DISPLAY = "+90 551 086 52 98";
export const WA_LINK = `https://wa.me/${WA_NUMBER}`;

/** Personal Telegram chat for requests (the channel below is read-only for visitors). */
export const TG_USERNAME = "lanperor";
export const TG_LINK = `https://t.me/${TG_USERNAME}`;

/** Telegram channel, kept as a secondary social link. */
export const TG_CHANNEL = "https://t.me/fahriyosedu";

/**
 * Google Analytics 4 Measurement ID, for example "G-ABC123XYZ9".
 * While empty, no analytics script is loaded and the cookie banner is not shown.
 */
export const GA_ID = "G-JLMSNYBMRT";

export const socials = [
  { name: "WhatsApp", href: WA_LINK, icon: "whatsapp" },
  { name: "Telegram-канал", href: TG_CHANNEL, icon: "telegram" },
  { name: "Instagram", href: "https://www.instagram.com/fahriyosedu", icon: "instagram" },
  { name: "TikTok", href: "https://www.tiktok.com/@fahriyosedu", icon: "tiktok" },
  { name: "YouTube", href: "https://www.youtube.com/@fahriyosedu", icon: "youtube" },
];

export const nav = [
  { label: "Результаты", href: "#results" },
  { label: "О нас", href: "#team" },
  { label: "TR-YÖS", href: "#tryos" },
  { label: "Путь", href: "#path" },
  { label: "Пакеты", href: "#packages" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

/** Russian plural: plural(23, ["отзыв", "отзыва", "отзывов"]) → "отзыва". */
export function plural(n: number, [one, few, many]: [string, string, string]) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
}

/** Joins a site path with the configured base (works for "/halil" and "/halil/"). */
export function url(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

/**
 * One public address per page: the home page ends with "/", every other page ends with ".html".
 * The sitemap in astro.config.mjs applies the same rule, keep the two in step.
 */
export function canonicalPath(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "");
  if (path === base) return `${base}/`;
  return path.endsWith(".html") ? path : `${path}.html`;
}

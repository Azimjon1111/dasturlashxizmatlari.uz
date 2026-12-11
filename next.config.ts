import type { NextConfig } from "next";

/**
 * Domen to'liq innosoft-systems.uz ga ko'chirilgan (308). Har bir eski sahifa
 * asosiy saytdagi eng mos sahifaga, qolgan hamma manzil DEFAULT_TARGET ga boradi.
 * Google Search Console tasdiqlash fayli (google*.html) yo'naltirilmaydi.
 */
const MOVED_TO = "https://innosoft-systems.uz";
const DEFAULT_TARGET = "/uz/xizmatlar/dasturiy-taminot";
const MOVED: [string, string][] = [
  ["/aloqa", "/uz/aloqa"],
  ["/blog", "/uz/blog"],
  ["/web-sayt-yaratish", "/uz/xizmatlar/sayt-buyurtma"],
  ["/telegram-bot-yaratish", "/uz/xizmatlar/telegram-botlar"],
  ["/crm-tizimi", "/uz/xizmatlar/crm-tizimlar"],
  ["/erp-tizimi", "/uz/xizmatlar/erp-tizimlar"],
  ["/mobil-ilova-yaratish", "/uz/xizmatlar/mobile-ilovlar"],
  ["/seo-xizmatlari", "/uz/xizmatlar/seo-xizmatlar"],
  ["/ui-ux-dizayn", "/uz/xizmatlar/ux-ui-dizayn"],
  ["/api-integratsiya", "/uz/xizmatlar/biznes-avtomatlashtirish"],
  ["/suniy-intellekt", "/uz/xizmatlar/ai-chatbotlar"],
  ["/texnik-qollab-quvvatlash", "/uz/xizmatlar/sayt-texnik-xizmat"],
  ["/cloud-xizmatlari", "/uz/xizmatlar/it-autsorsing"],
  ["/devops-xizmatlari", "/uz/xizmatlar/it-autsorsing"],
  ["/blog/dasturlash-xizmatlari-nima", "/uz/xizmatlar/dasturiy-taminot"],
  ["/blog/web-sayt-yoki-telegram-bot", "/uz/blog/telegram-bot-qanday-ochiladi"],
  ["/blog/crm-tizimi-nima", "/uz/blog/crm-nima"],
  ["/blog/2026-yilda-eng-kerakli-it-yechimlar", "/uz/blog/biznesni-avtomatlashtirish-afzalliklari"],
  ["/blog/telegram-bot-orqali-avtomatlashtirish", "/uz/blog/telegram-bot-bilan-sotuvni-avtomatlashtirish"],
  ["/blog/mobil-ilova-yaratish-narxi", "/uz/blog/mobil-ilova-yaratish-narxi"],
  ["/blog/ai-biznesni-qanday-ozgartiradi", "/uz/blog/ai-chatbot-biznes-foydasi"],
  ["/blog/seo-va-web-dasturlash", "/uz/blog/seo-nima"],
  ["/blog/erp-va-crm-farqi", "/uz/blog/erp-nima"],
  ["/blog/biznesni-avtomatlashtirish-dasturiy-yechimlar", "/uz/blog/biznesni-avtomatlashtirish-afzalliklari"],
  ["/blog/:rest*", "/uz/blog"],
];
const movedRedirects = [
  ...MOVED.map(([source, to]) => ({ source, destination: MOVED_TO + to, permanent: true })),
  { source: "/robots.txt", destination: MOVED_TO + "/robots.txt", permanent: true },
  { source: "/sitemap.xml", destination: MOVED_TO + "/sitemap.xml", permanent: true },
  { source: "/", destination: MOVED_TO + DEFAULT_TARGET, permanent: true },
  {
    source: "/:path((?!google[0-9a-f]+\\.html$).*)",
    destination: MOVED_TO + DEFAULT_TARGET,
    permanent: true,
  },
];


const nextConfig: NextConfig = {
  async redirects() {
    return movedRedirects;
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

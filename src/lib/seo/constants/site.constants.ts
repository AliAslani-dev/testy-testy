export const SITE = {
  name: 'ZarHub',
  url: 'https://zarhub.net',
  title: {
    default: 'ZarHub | بازار آنلاین خرید و فروش طلا و جواهرات',
    template: '%s | ZarHub',
  },
  description:
    'بزرگترین بازار آنلاین خرید و فروش طلا و جواهرات ایران | اتصال مستقیم گالری‌داران و بنکداری‌های معتبر طلا',
  locale: 'fa_IR',
  dir: 'rtl' as const,
  themeColor: '#D4AF37',
  keywords: [
    'خرید طلا',
    'فروش طلا',
    'گالری طلا',
    'بنکداری طلا',
    'جواهرات',
    'خرید آنلاین طلا',
    'قیمت طلا',
    'سرمایه‌گذاری طلا',
    'خرید سکه',
    'خرید مصنوعات طلا',
  ],
  author: {
    name: 'ZarHub',
    email: 'info@zarhub.com',
    url: 'https://zarhub.net',
  },
} as const;

export type SiteConfig = typeof SITE;

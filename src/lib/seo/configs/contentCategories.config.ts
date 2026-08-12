export const CONTENT_CATEGORIES = {
  gold: {
    name: 'طلا',
    slug: 'gold',
    description: 'خرید و فروش انواع طلا شامل طلای آبشده، شمش، سکه و مصنوعات',
    keywords: [
      'خرید طلا',
      'فروش طلا',
      'قیمت طلا',
      'طلای آبشده',
      'شمش طلا',
      'سکه طلا',
      'مصنوعات طلا',
      'گالری طلا',
      'بنکداری طلا',
    ],
    icon: '',
  },
  jewelry: {
    name: 'جواهرات',
    slug: 'jewelry',
    description: 'خرید و فروش جواهرات با کیفیت شامل انگشتر، گردنبند، گوشواره و...',
    keywords: [
      'خرید جواهرات',
      'فروش جواهرات',
      'جواهرات اصل',
      'انگشتر طلا',
      'گردنبند طلا',
      'دستبند طلا',
      'گوشواره طلا',
    ],
    icon: '',
  },
  coins: {
    name: 'سکه و شمش',
    slug: 'coins',
    description: 'خرید و فروش سکه طلا، شمش طلا و سرمایه‌گذاری در طلا',
    keywords: [
      'خرید سکه',
      'فروش سکه',
      'سکه امامی',
      'سکه بهار آزادی',
      'شمش طلا',
      'سرمایه‌گذاری طلا',
      'قیمت سکه',
    ],
    icon: '',
  },
  gallery: {
    name: 'گالری‌ها',
    slug: 'gallery',
    description: 'لیست گالری‌های معتبر طلا و جواهرات در سراسر ایران',
    keywords: ['گالری طلا', 'فروشگاه طلا', 'خرید از گالری', 'گالری جواهرات', 'گالری‌داران طلا'],
    icon: '',
  },
  bankdari: {
    name: 'بنکداری‌ها',
    slug: 'bankdari',
    description: 'لیست بنکداری‌های معتبر طلا و مراکز خرید عمده طلا',
    keywords: ['بنکداری طلا', 'خرید عمده طلا', 'فروش عمده طلا', 'بازار طلا', 'توزیع طلا'],
    icon: '',
  },
  investment: {
    name: 'سرمایه‌گذاری',
    slug: 'investment',
    description: 'آموزش و مشاوره سرمایه‌گذاری در طلا و جواهرات',
    keywords: [
      'سرمایه‌گذاری در طلا',
      'بازار طلا',
      'تحلیل قیمت طلا',
      'خرید طلا برای سرمایه‌گذاری',
      'سود طلا',
    ],
    icon: '',
  },
} as const;

export type ContentCategory = keyof typeof CONTENT_CATEGORIES;
export type ContentCategoryData = (typeof CONTENT_CATEGORIES)[ContentCategory];

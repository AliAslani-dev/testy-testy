export const PATH_CONFIG = {
  // اولویت‌بندی صفحات اصلی
  categories: {
    '/': { priority: '1.0', changefreq: 'daily' as const },
    '/galleries': { priority: '0.9', changefreq: 'daily' as const },
    '/how': { priority: '0.8', changefreq: 'daily' as const },
    '/stores': { priority: '0.9', changefreq: 'daily' as const },
    '/wholesalers': { priority: '0.9', changefreq: 'daily' as const },
  },

  // اولویت‌های پیش‌فرض بر اساس نوع محتوا
  defaultPriority: {
    homepage: { priority: '1.0', changefreq: 'daily' as const },
    webpage: { priority: '0.9', changefreq: 'monthly' as const },
    // category: { priority: '0.9', changefreq: 'daily' as const },
    // product: { priority: '0.8', changefreq: 'weekly' as const },
    // shop: { priority: '0.8', changefreq: 'weekly' as const },
    // article: { priority: '0.7', changefreq: 'weekly' as const },
    // static: { priority: '0.5', changefreq: 'monthly' as const },
    // legal: { priority: '0.3', changefreq: 'yearly' as const },
  },
} as const;

export type PathConfig = typeof PATH_CONFIG;

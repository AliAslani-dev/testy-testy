export const IMAGES = {
  default: {
    url: '',
    alt: 'ZarHub - بزرگترین بازار آنلاین طلا و جواهرات ایران',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
  },
  logo: {
    url: '',
    alt: 'لوگوی ZarHub - بازار طلا',
    width: 512,
    height: 512,
  },
  favicon: {
    url: '',
    sizes: '32x32',
  },
  appleTouchIcon: {
    url: '',
    sizes: '180x180',
  },
  // تصاویر تخصصی برای طلا
  goldCategory: {
    url: '',
    alt: 'خرید و فروش طلا',
  },
  jewelryCategory: {
    url: '',
    alt: 'خرید و فروش جواهرات',
  },
  coinCategory: {
    url: '',
    alt: 'خرید و فروش سکه',
  },
} as const;

export type Images = typeof IMAGES;

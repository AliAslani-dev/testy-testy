import { SeoPagePreset } from './types';

export const storesPreset: SeoPagePreset = {
  title: 'بنکداری‌های طلا | زرهاب',
  description:'لیست بنکداری‌های طلا عضو زرهاب', 
  path: '/stores',
  type: 'webpage',
  category: 'bankdari',
  image: '/images/ZarHubShowcase.jpg',
  imageAlt: 'پلتفرم اختصاصی بنکدارهای طلا و جواهرات',
  keywords: [
    'بنکدار طلا',
    'خرید عمده طلا',
    'فروش عمده طلا',
    'بازار طلا',
    'توزیع طلا',
    'ویژه بنکدارها',
    'معاملات عمده طلا',
    'قیمت عمده طلا',
  ],
  canonicalUrl: 'https://zarhub.com/stores',
  breadcrumb: [
    { name: 'خانه', url: '/' },
    { name: 'ویژه بنکدارها', url: '/stores' },
  ],
};

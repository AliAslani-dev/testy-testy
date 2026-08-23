export type FooterAccessItem = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  link: string;
  external?: boolean;
};

export const footerAccessItems: FooterAccessItem[] = [
  {
    title: {
      fa: 'صفحه اصلی',
      en: 'Home',
      tu: 'Ana Sayfa',
    },
    link: '/',
  },
  {
    title: {
      fa: 'بنکداری‌ها',
      en: 'Wholesalers',
      tu: 'Toptancılar',
    },
    link: '/stores',
  },
  {
    title: {
      fa: 'کالکشن‌ها',
      en: 'Collections',
      tu: 'Koleksiyonlar',
    },
    link: '/tags',
  },
  {
    title: {
      fa: 'ویژه بنکدارها',
      en: 'For Wholesalers',
      tu: 'Toptancılara Özel',
    },
    link: '/wholesalers',
  },
  {
    title: {
      fa: 'ویژه ویترین‌دارها',
      en: 'For Gallery Owners',
      tu: 'Galeri Sahiplerine Özel',
    },
    link: '/galleries',
  },
  {
    title: {
      fa: 'نحوه کار زرهاب',
      en: 'How Jewel AI Works',
      tu: 'Jewel AI Nasıl Çalışır',
    },
    link: '/how',
  },
];

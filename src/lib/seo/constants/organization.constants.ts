export const ORGANIZATION = {
  name: 'ZarHub',
  legalName: 'زرهاب | پلتفرم خرید و فروش طلا و جواهرات',
  founder: '',
  foundingYear: 1403,
  description:
    'پلتفرم جامع خرید و فروش طلا و جواهرات با اتصال مستقیم گالری‌داران و بنکداری‌های معتبر طلا',
  // محدوده فعالیت
  industry: 'خرید و فروش طلا و جواهرات',
  businessType: 'marketplace' as const,
  // آدرس دفتر مرکزی
  address: {
    country: 'IR',
    locality: 'Tehran',
    streetAddress: 'تهران، ...',
    postalCode: '',
  },
  // اطلاعات تماس
  contact: {
    phone: '',
    email: '',
    whatsapp: '',
    emergencyPhone: '',
  },

  // گواهی‌نامه‌ها و مجوزها
  certifications: [
    {
      name: 'نماد اعتماد الکترونیکی',
      code: 'enamad',
      url: '',
      image: '/images/certificates/enamad.png',
      description: 'نماد اعتماد الکترونیکی از وزارت صنعت، معدن و تجارت',
      issuer: 'مرکز توسعه تجارت الکترونیکی',
      issueDate: '1402-01-01',
      expiryDate: '1403-01-01',
    },
  ],
} as const;

export type Organization = typeof ORGANIZATION;

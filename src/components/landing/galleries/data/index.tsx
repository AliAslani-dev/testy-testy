import Storefront from '@mui/icons-material/Storefront';
import CompareArrows from '@mui/icons-material/CompareArrows';
import ShoppingCartCheckout from '@mui/icons-material/ShoppingCartCheckout';
import Inventory2 from '@mui/icons-material/Inventory2';

export type GalleriesFeature = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  description: {
    fa: string;
    en: string;
    tu: string;
  };
  icon: any;
  bgColor: string;
  iconColor: string;
};

export type StatisticKey = 'activeWholesalers' | 'wageAverage' | 'productsCount';

export type GalleriesStatisticItem = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  value: string;
  value_p: {
    fa: string;
    en: string;
    tu: string;
  };
  image: string;
  dynamicKey?: StatisticKey;
  topLabel?: {
    fa: string;
    en: string;
    tu: string;
  };
};

export interface FAQItem {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  description: {
    fa: string;
    en: string;
    tu: string;
  };
}

export const galleriesIntroList: { fa: string; en: string; tu: string }[] = [
  {
    fa: 'دسترسی هم‌زمان به چندین بنکدار',
    en: 'Simultaneous access to multiple wholesalers',
    tu: 'Birden fazla toptancıya aynı anda erişim',
  },
  {
    fa: 'شرایط خرید متنوع: نقدی، اعتباری یا تسویه‌ای',
    en: 'Diverse purchasing terms: Cash, Credit, or Settlement',
    tu: 'Çeşitli satın alma koşulları: Nakit, Kredi veya Takas',
  },
  {
    fa: 'بسته‌های آماده سودده: ته‌بار، ترکیبی، مناسبتی و آنلاین',
    en: 'Profitable ready-made packages: Stock-clearance, Mixed, Seasonal, and Online',
    tu: 'Kârlı hazır paketler: Stok fazlası, Karma, Özel gün ve Çevrimiçi',
  },
  {
    fa: 'مقایسه بهتر قیمت و اجرت، و خریدی سریع، ساده و آگاهانه‌تر',
    en: 'Better comparison of prices and labor fees for a faster, simpler, and smarter purchase',
    tu: 'Daha hızlı, basit ve bilinçli bir satın alma için daha iyi fiyat ve işçilik karşılaştırması',
  },
];

export const galleriesSignupFeatures: { fa: string; en: string; tu: string }[] = [
  {
    fa: 'دسترسی هم‌زمان به چندین بنکدار',
    en: 'Simultaneous access to multiple wholesalers',
    tu: 'Birden fazla toptancıya aynı anda erişim',
  },
  {
    fa: 'شرایط خرید متنوع: نقدی، اعتباری یا تسویه‌ای',
    en: 'Diverse purchasing terms: Cash, Credit, or Settlement',
    tu: 'Çeşitli satın alma koşulları: Nakit, Kredi veya Takas',
  },
  {
    fa: 'بسته‌های آماده سودده: ته‌بار، ترکیبی، مناسبتی و آنلاین',
    en: 'Profitable ready-made packages: Stock-clearance, Mixed, Seasonal, and Online',
    tu: 'Kârlı hazır paketler: Stok fazlası, Karma, Özel gün ve Çevrimiçi',
  },
  {
    fa: 'پشتیبانی قدم‌به‌قدم تا رسیدن به اولین خرید',
    en: 'Step-by-step support until your first purchase',
    tu: 'İlk satın alma işleminize kadar adım adım destek',
  },
];

export const galleriesFeaturesList1: GalleriesFeature[] = [
  {
    title: {
      fa: 'دسترسی گسترده‌تر',
      en: 'Broader Access',
      tu: 'Daha Geniş Erişim',
    },
    description: {
      fa: 'هم‌زمان به چندین بنکدار معتبر دسترسی دارید؛\nبدون نیاز به تماس‌های متعدد، کالاها و شرایط مختلف را در یکجا ببینید و از بین چندین تأمین‌کننده انتخاب کنید.',
      en: 'Access multiple reputable wholesalers simultaneously; view various goods and terms in one place and choose from several suppliers without the need for numerous calls.',
      tu: 'Birden fazla saygın toptancıya aynı anda erişin; çok sayıda aramaya gerek kalmadan ürünleri ve farklı koşulları tek bir yerden görüp tedarikçiler arasından seçiminizi yapın.',
    },
    icon: Storefront,
    bgColor: 'rgb(208, 216, 239)',
    iconColor: 'rgb(19, 54, 162)',
  },
  {
    title: {
      fa: 'مقایسه شفاف قیمت و اجرت',
      en: 'Transparent Price & Labor Fee Comparison',
      tu: 'Şeffaf Fiyat ve İşçilik Karşılaştırması',
    },
    description: {
      fa: 'به‌راحتی بهترین معامله را پیدا کنید؛\nبا دیدن قیمت و اجرت در کنار هم، تصمیم آگاهانه‌تری بگیرید و خریدی به‌صرفه‌تر انجام دهید.',
      en: 'Easily find the best deal; make informed decisions and enjoy a more cost-effective purchase by seeing prices and labor fees side-by-side.',
      tu: 'En iyi teklifi kolayca bulun; fiyat ve işçilik ücretlerini yan yana görerek daha bilinçli kararlar verin ve daha tasarruflu bir satın alma gerçekleştirin.',
    },
    icon: CompareArrows,
    bgColor: 'rgb(225, 241, 221)',
    iconColor: 'rgb(21, 96, 4)',
  },
];

export const galleriesFeaturesList2: GalleriesFeature[] = [
  {
    title: {
      fa: 'خرید سریع، ساده و متنوع',
      en: 'Fast, Simple, and Diverse Purchasing',
      tu: 'Hızlı, Basit ve Çeşitli Satın Alma',
    },
    description: {
      fa: 'روال خرید خود را ساده‌تر کنید؛\nاز انتخاب تا پرداخت، همه‌چیز در یک مسیر یکپارچه است؛ با امکان پرداخت نقدی، اعتباری یا تسویه‌ای.',
      en: 'Simplify your buying routine; everything from selection to payment is in one integrated path, with options for cash, credit, or settlement payments.',
      tu: 'Satın alma rutininizi basitleştirin; seçimden ödemeye kadar her şey tek bir entegre süreçtedir; nakit, kredi veya takas ödeme seçenekleriyle.',
    },
    icon: ShoppingCartCheckout,
    bgColor: 'rgb(237, 224, 246)',
    iconColor: 'rgb(83, 10, 129)',
  },
  {
    title: {
      fa: 'بسته‌های آماده سودده',
      en: 'Profitable Ready-Made Packages',
      tu: 'Kârlı Hazır Paketler',
    },
    description: {
      fa: 'پیشنهادهای ویژه برای رشد کسب‌و‌کارتان؛\nبسته‌های «ته‌بار»، «ترکیبی»، «مناسبتی» و «آنلاین» طوری طراحی شده‌اند که با ترکیب چند کالا، حاشیه سود بیشتری برای شما بسازند.',
      en: 'Special offers to grow your business; "Stock-clearance," "Mixed," "Seasonal," and "Online" packages are designed to create higher profit margins by combining multiple items.',
      tu: 'İşinizi büyütmek için özel teklifler; "Stok fazlası", "Karma", "Özel gün" ve "Çevrimiçi" paketleri, birkaç ürünü birleştirerek size daha yüksek kâr marjı sağlamak üzere tasarlanmıştır.',
    },
    icon: Inventory2,
    bgColor: 'rgb(241, 227, 199)',
    iconColor: 'rgb(145, 98, 6)',
  },
];

export const faqList: FAQItem[] = [
  {
    title: {
      fa: 'زرهاب چه مشکلی را برای ویترین‌دار حل می‌کند؟',
      en: 'What problem does Jewel AI solve for Gallery Owners?',
      tu: 'Jewel AI, Galeri Sahipleri için hangi sorunu çözüyor?',
    },
    description: {
      fa: 'زرهاب کمک می‌کند کالا را سریع‌تر، از بین چندین بنکدار، با قیمت و اجرت مناسب‌تر پیدا کنید.',
      en: 'Jewel AI helps you find goods faster from multiple wholesalers with better prices and labor fees.',
      tu: 'Jewel AI, ürünleri birden fazla toptancıdan daha iyi fiyat ve işçilikle daha hızlı bulmanıza yardımcı olur.',
    },
  },
  {
    title: {
      fa: 'آیا باید همچنان با بنکداران تماس بگیرم؟',
      en: 'Do I still need to contact wholesalers?',
      tu: 'Hâlâ toptancılarla iletişime geçmem gerekiyor mu?',
    },
    description: {
      fa: 'در بسیاری از موارد نیاز به تماس‌های متعدد کمتر می‌شود، چون می‌توانید گزینه‌های مختلف را یکجا ببینید و مقایسه کنید.',
      en: 'In many cases, the need for numerous calls is reduced because you can see and compare various options in one place.',
      tu: 'Birçok durumda, farklı seçenekleri tek bir yerde görüp karşılaştırabildiğiniz için çok sayıda arama yapma ihtiyacı azalır.',
    },
  },
  {
    title: {
      fa: 'آیا قیمت‌ها در زرهاب واقعی و قابل اعتماد هستند؟',
      en: 'Are the prices on Jewel AI real and reliable?',
      tu: "Jewel AI'daki fiyatlar gerçek ve güvenilir mi?",
    },
    description: {
      fa: 'قیمت‌ها توسط بنکداران تعیین می‌شود و شما می‌توانید بین گزینه‌های مختلف مقایسه انجام دهید و بهترین انتخاب را داشته باشید.',
      en: 'Prices are set by wholesalers, and you can compare different options to make the best choice.',
      tu: 'Fiyatlar toptancılar tarafından belirlenir ve en iyi seçimi yapmak için farklı seçenekler arasında karşılaştırma yapabilirsiniz.',
    },
  },
  {
    title: {
      fa: 'آیا امکان خرید اعتباری یا مدت‌دار وجود دارد؟',
      en: 'Is credit or installment purchasing available?',
      tu: 'Kredili veya vadeli satın alma imkanı var mı?',
    },
    description: {
      fa: 'بله، بسته به شرایط همکاری، امکان خرید با مدل‌های مختلف (نقدی، اعتباری یا تسویه‌ای) فراهم است.',
      en: 'Yes, depending on the partnership terms, various purchasing models (Cash, Credit, or Settlement) are available.',
      tu: 'Evet, iş birliği koşullarına bağlı olarak farklı satın alma modelleri (Nakit, Kredi veya Takas) mevcuttur.',
    },
  },
  {
    title: {
      fa: 'اگر یک کالا را از چند بنکدار ببینم، چطور انتخاب کنم؟',
      en: 'How do I choose if I see the same item from multiple wholesalers?',
      tu: 'Aynı ürünü birden fazla toptancıda görürsem nasıl seçim yaparım?',
    },
    description: {
      fa: 'می‌توانید بر اساس قیمت، اجرت، شرایط فروش و نوع کالا، بهترین گزینه را انتخاب کنید.',
      en: 'You can choose the best option based on price, labor fee, sales terms, and item type.',
      tu: 'Fiyat, işçilik ücreti, satış koşulları ve ürün tipine göre en iyi seçeneği belirleyebilirsiniz.',
    },
  },
  {
    title: {
      fa: 'بسته‌های آماده (مثل ته‌بار یا مناسبتی) چه مزیتی دارند؟',
      en: 'What are the advantages of ready-made packages (like stock-clearance or seasonal)?',
      tu: 'Hazır paketlerin (stok fazlası veya özel gün gibi) avantajları nelerdir?',
    },
    description: {
      fa: 'این بسته‌ها طوری طراحی شده‌اند که با ترکیب کالا از چند بنکدار، حاشیه سود بهتری برای شما ایجاد کنند.',
      en: 'These packages are designed to create a better profit margin for you by combining goods from multiple wholesalers.',
      tu: 'Bu paketler, birden fazla toptancıdan gelen ürünleri birleştirerek size daha iyi bir kâr marjı sağlamak için tasarlanmıştır.',
    },
  },
  {
    title: {
      fa: 'آیا همه بنکداران بازار در زرهاب حضور دارند؟',
      en: 'Are all market wholesalers present on Jewel AI?',
      tu: "Piyasadaki tüm toptancılar Jewel AI'da var mı?",
    },
    description: {
      fa: 'خیر، اما هدف زرهاب این است که شبکه‌ای از بنکداران فعال و قابل اعتماد را در اختیار شما قرار دهد.',
      en: 'No, but Jewel AI aims to provide you with a network of active and reliable wholesalers.',
      tu: "Hayır, ancak Jewel AI'nın amacı size aktif ve güvenilir toptancılardan oluşan bir ağ sunmaktır.",
    },
  },
  {
    title: {
      fa: 'آیا خرید از زرهاب ریسک دارد؟',
      en: 'Is there any risk in buying from Jewel AI?',
      tu: "Jewel AI'dan satın alma yapmanın bir riski var mı?",
    },
    description: {
      fa: 'زرهاب تلاش می‌کند با شفاف‌تر کردن اطلاعات و ساختار همکاری، ریسک تصمیم‌گیری را کاهش دهد.',
      en: 'Jewel AI strives to reduce decision-making risk by making information and partnership structures more transparent.',
      tu: 'Jewel AI, bilgileri ve iş birliği yapılarını daha şeffaf hale getirerek karar verme riskini azaltmaya çalışır.',
    },
  },
  {
    title: {
      fa: 'چطور می‌توانم وارد زرهاب شوم؟',
      en: 'How can I join Jewel AI?',
      tu: "Jewel AI'ya nasıl katılabilirim?",
    },
    description: {
      fa: 'با ثبت درخواست، اطلاعات شما بررسی می‌شود و در صورت تأیید، دسترسی به شبکه تأمین برای شما فعال می‌شود.',
      en: 'Upon submitting a request, your information will be reviewed, and if approved, access to the supply network will be activated for you.',
      tu: 'Talep gönderdikten sonra bilgileriniz incelenir ve onaylanması durumunda tedarik ağına erişiminiz aktif hale getirilir.',
    },
  },
  {
    title: {
      fa: 'تفاوت زرهاب با روش فعلی خرید من چیست؟',
      en: 'What is the difference between Jewel AI and my current buying method?',
      tu: 'Jewel AI ile mevcut satın alma yöntemim arasındaki fark nedir?',
    },
    description: {
      fa: 'کاهش زمان جست‌وجو، دسترسی به گزینه‌های بیشتر، و امکان انتخاب بهتر بر اساس داده، نه صرفاً رابطه.',
      en: 'Reduced search time, access to more options, and the ability to make better choices based on data rather than just personal relationships.',
      tu: 'Arama süresinin kısalması, daha fazla seçeneğe erişim ve sadece ilişkilere değil, verilere dayalı daha iyi seçim yapma imkanı.',
    },
  },
];

export const galleriesStatisticItems: GalleriesStatisticItem[] = [
  {
    title: {
      fa: 'تعداد بنکدار',
      en: 'Wholesaler Count',
      tu: 'Toptancı Sayısı',
    },
    value: '۱۰',
    value_p: {
      fa: 'عدد',
      en: 'units',
      tu: 'adet',
    },
    image: '/images/Statistics_active_shops_.jpg',
    dynamicKey: 'activeWholesalers',
  },
  {
    title: {
      fa: 'تعداد کالا',
      en: 'Product Count',
      tu: 'Ürün Sayısı',
    },
    value: '۳۰۰',
    value_p: {
      fa: 'عدد',
      en: 'items',
      tu: 'adet',
    },
    image: '/images/Statistics_successful_purchases_.jpg',
    topLabel: {
      fa: 'بیشتر از',
      en: 'More than',
      tu: 'Daha fazla',
    },
    dynamicKey: 'productsCount',
  },
  {
    title: {
      fa: 'میانگین اجرت',
      en: 'Average Labor Fee',
      tu: 'Ortalama İşçilik',
    },
    value: '۹',
    value_p: {
      fa: 'درصد',
      en: '%',
      tu: '%',
    },
    image: '/images/Statistics_successful_purchases_.jpg',
    dynamicKey: 'wageAverage',
  },
  {
    title: {
      fa: 'میانگین زمان تایید گالری',
      en: 'Average Gallery Verification Time',
      tu: 'Ortalama Galeri Onay Süresi',
    },
    value: '۱',
    value_p: {
      fa: 'ساعت',
      en: 'hours',
      tu: 'saat',
    },
    image: '/images/Statistics_average_activation_time_.jpg',
    topLabel: {
      fa: 'کمتر از',
      en: 'Less than',
      tu: 'Daha az',
    },
  },
];

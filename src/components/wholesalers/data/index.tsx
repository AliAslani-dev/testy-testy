import { ReactElement } from 'react';
import PublicIcon from '@mui/icons-material/Public';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import CollectionsBookmarkIcon from '@mui/icons-material/CollectionsBookmark';

export type WholesalersFeature = {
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

export type StatisticKey = 'activeShops' | 'wageAverage';

export type WholesalersStatisticItem = {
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

export const wholesalersIntroList: { fa: string; en: string; tu: string }[] = [
  {
    fa: 'ایجاد فروشگاه اینترنتی اختصاصی',
    en: 'Creation of an exclusive online store',
    tu: 'Özel çevrimiçi mağaza oluşturma',
  },
  {
    fa: 'معرفی محصولات شما به صدها ویترین‌دار طلا در سراسر کشور',
    en: 'Showcasing your products to hundreds of gold Gallery Owners nationwide',
    tu: 'Ürünlerinizin ülke çapındaki yüzlerce altın Galeri Sahibine tanıtılması',
  },
  {
    fa: 'ترکیب کالاهای شما در بسته‌های پرفروش، ته‌بار، مناسبتی و آنلاین',
    en: 'Combining your goods into best-selling, stock-clearance, seasonal, and online packages',
    tu: 'Ürünlerinizin en çok satan, stok fazlası, özel gün ve çevrimiçi paketlerde birleştirilmesi',
  },
  {
    fa: 'کنترل کامل بر نمایش محصولات و اجرت؛ دسترسی ویترین‌دارها منوط به تایید شما',
    en: 'Full control over product display and labor fees; Gallery Owner access is subject to your approval',
    tu: 'Ürün gösterimi ve işçilik ücretleri üzerinde tam kontrol; Galeri Sahibi erişimi sizin onayınıza tabidir',
  },
];

export const wholesalersSignupFeatures: { fa: string; en: string; tu: string }[] = [
  {
    fa: 'فرآیند ساده برای شروع همکاری و فعال‌سازی سریع',
    en: 'Simple process for starting partnership and quick activation',
    tu: 'İş birliğine başlamak için basit süreç ve hızlı aktivasyon',
  },
  {
    fa: 'پیگیری و گزارش‌گیری واضح برای سفارش‌ها',
    en: 'Clear tracking and reporting for orders',
    tu: 'Siparişler için net takip ve raporlama',
  },
  {
    fa: 'پشتیبانی قدم‌به‌قدم تا رسیدن به اولین فروش',
    en: 'Step-by-step support until your first sale',
    tu: 'İlk satışınıza kadar adım adım destek',
  },
];

export const wholesalersFeaturesList1: WholesalersFeature[] = [
  {
    title: {
      fa: 'گسترش بازار به سراسر ایران',
      en: 'Nationwide Market Expansion',
      tu: 'Ülke Çapında Pazar Genişlemesi',
    },
    description: {
      fa: 'با زرهاب به شبکه گسترده صدها ویترین‌دار در سراسر ایران متصل شوید. ما زیرساخت فروش آنلاین طلا را برای شما فراهم کرده‌ایم تا مشتریان خود را در هر نقطه از کشور بیابید.',
      en: 'Connect to a vast network of hundreds of Gallery Owners nationwide via Jewel AI. We provide the gold sales infrastructure to help you find customers anywhere in the country.',
      tu: 'Jewel AI ile ülke çapındaki yüzlerce Galeri Sahibinden oluşan geniş bir ağa bağlanın. Müşterilerinizi ülkenin her yerinde bulabilmeniz için çevrimiçi altın satış altyapısı sağlıyoruz.',
    },
    icon: PublicIcon,
    bgColor: 'rgb(208, 216, 239)',
    iconColor: 'rgb(19, 54, 162)',
  },
  {
    title: {
      fa: 'مدیریت هوشمند سفارشات و پشتیبانی کامل',
      en: 'Smart Order Management & Full Support',
      tu: 'Akıllı Sipariş Yönetimi ve Tam Destek',
    },
    description: {
      fa: 'تمام سفارشات خود را به سادگی مدیریت کنید. با اطمینان با مشتریان مذاکره کرده و از خدمات تسویه و ارسال یکپارچه ما بهره‌مند شوید. لیست کالاها به راحتی قابل انتقال به سیستم حسابداری شماست تا دغدغه هیچ مرحله‌ای را نداشته باشید.',
      en: 'Manage all orders with ease. Negotiate with customers confidently and benefit from our integrated settlement and shipping services. Product lists are easily exportable to your accounting system.',
      tu: 'Tüm siparişlerinizi kolayca yönetin. Müşterilerle güvenle pazarlık yapın ve entegre takas ve sevkiyat hizmetlerimizden yararlanın. Ürün listeleri muhasebe sisteminize kolayca aktarılabilir.',
    },
    icon: ReceiptLongIcon,
    bgColor: 'rgb(225, 241, 221)',
    iconColor: 'rgb(21, 96, 4)',
  },
];

export const wholesalersFeaturesList2: WholesalersFeature[] = [
  {
    title: {
      fa: 'افزایش فروش با راهکارهای مالی نوین',
      en: 'Increase Sales with Modern Financial Solutions',
      tu: 'Modern Finansal Çözümlerle Satışları Artırın',
    },
    description: {
      fa: 'با بهره‌گیری از خدمات مالی و اعتباری اختصاصی زرهاب، قدرت خرید مشتریان خود را تقویت کنید. ما با ایجاد بستری امن برای تأمین مالی، به شما کمک می‌کنیم بدون درگیر شدن با پیچیدگی‌های معمول، فروش خود را تا ۲۰ درصد افزایش دهید و سهم بیشتری از بازار را در اختیار بگیرید.',
      en: "Boost your customers' purchasing power with Jewel AI's exclusive financial and credit services. Increase your sales by up to 20% by utilizing our secure financing platform without traditional complexities.",
      tu: "Jewel AI'nın özel finansal ve kredi hizmetleriyle müşterilerinizin satın alma gücünü artırın. Geleneksel karmaşıklıklar olmadan güvenli finansman platformumuzu kullanarak satışlarınızı %20'ye kadar artırın.",
    },
    icon: TrendingUpIcon,
    bgColor: 'rgb(237, 224, 246)',
    iconColor: 'rgb(83, 10, 129)',
  },
  {
    title: {
      fa: 'کاتالوگ آنلاین',
      en: 'Online Catalog',
      tu: 'Çevrimiçi Katalog',
    },
    description: {
      fa: 'یک فروشگاه و کاتالوگ آنلاین اختصاصی برای برند خود داشته باشید. محصولات جدیدتان را به سادگی به تمام مشتریان معرفی کنید و تنها با تایید شما، امکان بازدید از ویترین اختصاصی‌تان فراهم می‌شود.',
      en: 'Have an exclusive online shop and catalog for your brand. Introduce new products to all customers easily; access to your exclusive showcase is granted only upon your approval.',
      tu: 'Markanız için özel bir çevrimiçi mağaza ve kataloğa sahip olun. Yeni ürünleri tüm müşterilere kolayca tanıtın; özel vitrininize erişim yalnızca sizin onayınızla sağlanır.',
    },
    icon: CollectionsBookmarkIcon,
    bgColor: 'rgb(241, 227, 199)',
    iconColor: 'rgb(145, 98, 6)',
  },
];

export const faqList: FAQItem[] = [
  {
    title: {
      fa: 'زرهاب دقیقاً چه کمکی به بنکدار می‌کند؟',
      en: 'What exactly does Jewel AI do for wholesalers?',
      tu: 'Jewel AI tam olarak toptancılara nasıl yardımcı olur?',
    },
    description: {
      fa: 'زرهاب کمک می‌کند کالاهای شما توسط ویترین‌دارهای بیشتری دیده شود و سریع‌تر به فروش برسد، بدون اینکه نیاز به تماس‌های متعدد یا معرفی سنتی داشته باشید.',
      en: 'Jewel AI helps your products be seen by more gallery owners and sell faster, without the need for numerous calls or traditional introductions.',
      tu: 'Jewel AI, ürünlerinizin daha fazla galeri sahibi tarafından görülmesine ve çok sayıda aramaya veya geleneksel tanıtımlara gerek kalmadan daha hızlı satılmasına yardımcı olur.',
    },
  },
  {
    title: {
      fa: 'آیا زرهاب جایگزین ارتباطات فعلی من می‌شود؟',
      en: 'Will Jewel AI replace my current connections?',
      tu: 'Jewel AI mevcut bağlantılarımın yerini mi alacak?',
    },
    description: {
      fa: 'خیر؛ زرهاب ارتباطات فعلی شما را حذف نمی‌کند، بلکه کمک می‌کند مشتریان جدید پیدا کنید و فروش خود را توسعه دهید.',
      en: 'No; Jewel AI does not eliminate your current connections, but rather helps you find new customers and expand your sales.',
      tu: 'Hayır; Jewel AI mevcut bağlantılarınızı ortadan kaldırmaz, aksine yeni müşteriler bulmanıza ve satışlarınızı geliştirmenize yardımcı olur.',
    },
  },
  {
    title: {
      fa: 'آیا مجبورم همه کالاهایم را در زرهاب عرضه کنم؟',
      en: 'Do I have to offer all my products on Jewel AI?',
      tu: "Tüm ürünlerimi Jewel AI'da sunmak zorunda mıyım?",
    },
    description: {
      fa: 'خیر؛ شما می‌توانید بخشی از موجودی خود را که مناسب فروش سریع‌تر یا بازار گسترده‌تر است در زرهاب ارائه کنید.',
      en: 'No; you can offer parts of your inventory on Jewel AI that are suitable for faster sales or a broader market.',
      tu: 'Hayır; stoklarınızın daha hızlı satışa veya daha geniş bir pazara uygun olan kısımlarını Jewel AI üzerinden sunabilirsiniz.',
    },
  },
  {
    title: {
      fa: 'آیا امکان مشاهده اجرت تمام بنکداران برای گالری‌داران وجود دارد؟',
      en: "Can gallery owners see all wholesalers' labor fees?",
      tu: 'Galeri sahipleri tüm toptancıların işçilik ücretlerini görebilir mi?',
    },
    description: {
      fa: 'با دریافت تأییدیه از سوی شما، دسترسی به مشاهده کالاها و اجرتشان برای گالری درخواست‌دهنده امکان‌پذیر خواهد شد.',
      en: 'Upon receiving your approval, the requesting gallery will be granted access to view products and their labor fees.',
      tu: 'Onayınız alındıktan sonra, talepte bulunan galerinin ürünleri ve işçilik ücretlerini görmesine izin verilecektir.',
    },
  },
  {
    title: {
      fa: 'قیمت و اجرت را چه کسی تعیین می‌کند؟',
      en: 'Who determines the price and labor fee?',
      tu: 'Fiyat ve işçilik ücretini kim belirler?',
    },
    description: {
      fa: 'تعیین قیمت و اجرت بر عهده شماست. زرهاب فقط امکان مقایسه و دیده شدن بهتر را فراهم می‌کند.',
      en: 'Pricing and determining labor fees are your responsibility. Jewel AI only provides the opportunity for comparison and better visibility.',
      tu: 'Fiyatlandırma ve işçilik ücretlerini belirlemek sizin sorumluluğunuzdadir. Jewel AI sadece karşılaştırma ve daha iyi görünürlük imkanı sağlar.',
    },
  },
  {
    title: {
      fa: 'آیا امکان فروش اعتباری هم وجود دارد؟',
      en: 'Are credit sales available?',
      tu: 'Kredili satış imkanı var mı?',
    },
    description: {
      fa: 'بسته به مدل همکاری، امکان تعریف شرایط فروش متنوع (از جمله اعتباری یا تسویه‌ای) وجود دارد.',
      en: 'Depending on the partnership model, it is possible to define various sales terms (including credit or settlement).',
      tu: 'İş birliği modeline bağlı olarak, çeşitli satış koşulları (kredili veya takas dahil) tanımlamak mümkündür.',
    },
  },
  {
    title: {
      fa: 'بسته‌های ترکیبی (مثل ته‌بار یا مناسبتی) چگونه کار می‌کنند؟',
      en: 'How do mixed packages (like stock-clearance or seasonal) work?',
      tu: 'Karma paketler (stok fazlası veya özel gün gibi) nasıl çalışır?',
    },
    description: {
      fa: 'در زرهاب می‌توان کالاهای شما را در کنار کالاهای سایر بنکداران در قالب بسته‌های هدفمند (مثل ته‌بار یا مناسبتی) ارائه کرد تا فروش سریع‌تر و سودده‌تری ایجاد شود.',
      en: 'On Jewel AI, your products can be offered alongside goods from other wholesalers in targeted packages (like stock-clearance or seasonal) to generate faster and more profitable sales.',
      tu: "Jewel AI'da ürünleriniz, daha hızlı ve kârlı satışlar oluşturmak için diğer toptancıların ürünleriyle birlikte hedeflenmiş paketler (stok fazlası veya özel gün gibi) halinde sunulabilir.",
    },
  },
  {
    title: {
      fa: 'چه نوع بنکدارانی می‌توانند در زرهاب فعالیت کنند؟',
      en: 'What kind of wholesalers can operate on Jewel AI?',
      tu: "Hangi tür toptancılar Jewel AI'da faaliyet gösterebilir?",
    },
    description: {
      fa: 'بنکدارانی که به‌صورت حرفه‌ای در بازار طلا فعال هستند و امکان تأمین کالا با کیفیت و شرایط مشخص دارند.',
      en: 'Wholesalers who are professionally active in the gold market and have the capacity to supply goods with specified quality and terms.',
      tu: 'Altın piyasasında profesyonel olarak aktif olan ve belirli kalite ve şartlarda ürün tedarik etme kapasitesine sahip toptancılar.',
    },
  },
  {
    title: {
      fa: 'آیا زرهاب تضمینی برای فروش می‌دهد؟',
      en: 'Does Jewel AI guarantee sales?',
      tu: 'Jewel AI satış garantisi veriyor mu?',
    },
    description: {
      fa: 'زرهاب فروش را تضمین نمی‌کند، اما با افزایش دسترسی بازار و بهبود دیده شدن کالا، احتمال فروش را به‌صورت معناداری افزایش می‌دهد.',
      en: 'Jewel AI does not guarantee sales, but it significantly increases the probability of sales by expanding market access and improving product visibility.',
      tu: 'Jewel AI satış garantisi vermez, ancak pazar erişimini genişleterek ve ürün görünürlüğünü iyileştirerek satış olasılığını anlamlı ölçüde artırır.',
    },
  },
  {
    title: {
      fa: 'چطور می‌توانم همکاری را شروع کنم؟',
      en: 'How can I start a partnership?',
      tu: 'İş birliğine nasıl başlayabilirim?',
    },
    description: {
      fa: 'کافی است فرم ثبت‌نام را تکمیل کنید. پس از بررسی اولیه، شرایط همکاری با شما هماهنگ می‌شود.',
      en: 'Simply complete the registration form. After an initial review, the partnership terms will be coordinated with you.',
      tu: 'Kayıt formunu doldurmanız yeterlidir. Ön incelemeden sonra iş birliği koşulları sizinle koordine edilecektir.',
    },
  },
  {
    title: {
      fa: 'مزیت اصلی زرهاب نسبت به روش‌های سنتی چیست؟',
      en: 'What is the main advantage of Jewel AI over traditional methods?',
      tu: "Jewel AI'nın geleneksel yöntemlere göre temel avantajı nedir?",
    },
    description: {
      fa: 'دسترسی بیشتر به مشتری، کاهش زمان فروش، و حرکت از بازار رابطه‌محور به بازار شفاف‌تر و ساخت‌یافته‌تر.',
      en: 'Greater customer access, reduced sales time, and moving from a relationship-driven market to a more transparent and structured one.',
      tu: 'Daha fazla müşteri erişimi, kısalan satış süresi ve ilişkiden beslenen bir pazardan daha şeffaf ve yapılandırılmış bir pazara geçiş.',
    },
  },
];

export const wholesalersStatisticItems: WholesalersStatisticItem[] = [
  {
    title: {
      fa: 'تعداد ویترین‌دار',
      en: 'Gallery Owner Count',
      tu: 'Galeri Sahibi Sayısı',
    },
    value: '۱۸۰',
    value_p: {
      fa: 'عدد',
      en: 'units',
      tu: 'adet',
    },
    image: '/images/Statistics_active_shops_.jpg',
    dynamicKey: 'activeShops',
  },
  {
    title: {
      fa: 'میانگین زمان فعال‌سازی',
      en: 'Average Activation Time',
      tu: 'Ortalama Aktivasyon Süresi',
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
      fa: 'درصد رشد فروش',
      en: 'Sales Growth Percentage',
      tu: 'Satış Artış Oranı',
    },
    value: '۲۰+',
    value_p: {
      fa: 'درصد',
      en: '%',
      tu: '%',
    },
    image: '/images/Statistics_weeklyـsalesـgrowthـpercentage_.jpg',
  },
];

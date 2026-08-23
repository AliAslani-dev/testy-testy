import BusinessIcon from '@mui/icons-material/Business';
import StorefrontIcon from '@mui/icons-material/Storefront';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { LandingItem } from '../types/landing.types';

export const landingIntroList: LandingItem[] = [
  {
    id: 'wholesaler',
    title: {
      fa: 'بنکداران: دسترسی به مشتریان بیشتر، فروش بیشتر',
      en: 'Wholesalers: More Customers, More Sales',
      tu: 'Toptancılar: Daha Fazla Müşteri, Daha Fazla Satış',
    },
    description: {
      fa: 'به صدها ویترین‌دار دسترسی پیدا کنید و فروش خود را با اجرت دلخواه و بدون دردسر گسترش دهید. ما زیرساختی امن و مقیاس‌پذیر برای رشد کسب‌وکار شما فراهم می‌کنیم.',
      en: 'Access hundreds of Gallery Owners and expand your sales with your desired labor fees, hassle-free. We provide a secure and scalable infrastructure for your business growth.',
      tu: 'Yüzlerce Galeri Sahibine erişin ve satışlarınızı istediğiniz işçilik ücretleriyle zahmetsizce genişletin. İşinizin büyümesi için güvenli ve ölçeklenebilir bir altyapı sağlıyoruz.',
    },
    icon: BusinessIcon,
    buttonText: {
      fa: 'جزئیات بیشتر',
      en: 'More Details',
      tu: 'Daha Fazla Detay',
    },
    buttonLink: '/wholesalers',
  },
  {
    id: 'gallery',
    title: {
      fa: 'ویترین‌داران: دسترسی سریع‌تر به کالا، با قیمت و شرایط بهتر',
      en: 'Gallery Owners: Faster Access to Goods, Better Prices and Terms',
      tu: 'Galeri Sahipleri: Ürünlere Daha Hızlı Erişim, Daha İyi Fiyat ve Şartlar',
    },
    description: {
      fa: 'کالاهای متنوع از بنکداران معتبر را با مقایسه شفاف قیمت و اجرت بیابید. خرید آسان، فرآیند پرداخت سریع و دسترسی به بسته‌های سودده، کسب‌وکار شما را رونق می‌بخشد.',
      en: 'Find diverse products from reputable wholesalers with transparent price and labor fee comparisons. Easy purchasing, fast payment processes, and access to profitable packages will boost your business.',
      tu: 'Şeffaf fiyat ve işçilik karşılaştırmalarıyla saygın toptancılardan çeşitli ürünler bulun. Kolay satın alma, hızlı ödeme süreçleri ve kârlı paketlere erişim işinizi canlandıracaktır.',
    },
    icon: StorefrontIcon,
    buttonText: {
      fa: 'جزئیات بیشتر',
      en: 'More Details',
      tu: 'Daha Fazla Detay',
    },
    buttonLink: '/galleries',
  },
  {
    id: 'revenue_model',
    title: {
      fa: 'ارزش‌آفرینی پایدار برای رشد شما',
      en: 'Sustainable Value Creation for Your Growth',
      tu: 'Büyümeniz İçin Sürdürülebilir Değer Yaratma',
    },
    description: {
      fa: 'ما با ایجاد زیرساخت و کاهش اصطکاک در بازار، به رشد کسب‌وکار شما کمک می‌کنیم. درآمد ما از این ارزش‌آفرینی حاصل می‌شود، نه از کسر سهم از معاملات شما.',
      en: 'We help your business grow by building infrastructure and reducing market friction. Our revenue comes from this value creation, not by taking a cut from your transactions.',
      tu: 'Altyapı oluşturarak ve piyasadaki sürtünmeyi azaltarak işinizin büyümesine yardımcı oluyoruz. Gelirimiz, işlemlerinizden pay alarak değil, bu değer yaratımından elde edilmektedir.',
    },
    icon: MonetizationOnIcon,
    buttonText: {
      fa: 'بیشتر بدانید',
      en: 'Learn More',
      tu: 'Daha Fazlasını Öğrenin',
    },
    buttonLink: '/about#revenue',
  },
];
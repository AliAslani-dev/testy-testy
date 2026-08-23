import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import { alpha } from '@mui/material';
import { MAIN_COLOR } from '@/constants';

export type UploadStep = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  desc: {
    fa: string;
    en: string;
    tu: string;
  };
  bg: string;
  color: string;
  Icon: any;
};

export type FAQItem = {
  q: {
    fa: string;
    en: string;
    tu: string;
  };
  a: {
    fa: string;
    en: string;
    tu: string;
  };
};

export const uploadSteps: UploadStep[] = [
  {
    Icon: PhotoCameraOutlinedIcon,
    title: {
      fa: '۱. ثبت آسان با موبایل',
      en: '1. Easy registration with mobile',
      tu: '1. Mobil ile Kolay Kayıt',
    },
    desc: {
      fa: 'با موبایل و بدون محدودیت خاصی عکس بگیرید.',
      en: 'Take photos with your mobile without any specific limitations.',
      tu: 'Cep telefonunuzla herhangi bir özel kısıtlama olmadan fotoğraf çekin.',
    },
    bg: 'rgba(203,175,113,0.18)',
    color: MAIN_COLOR,
  },
  {
    Icon: CloudUploadOutlinedIcon,
    title: {
      fa: '۲. بارگذاری سریع',
      en: '2. Fast upload',
      tu: '2. Hızlı Yükleme',
    },
    desc: {
      fa: 'وزن و اجرت قاب را وارد کنید.',
      en: 'Enter the weight and commission of the frame.',
      tu: 'Çerçevenin ağırlığını ve komisyonunu girin.',
    },
    bg: alpha('#662C8F', 0.08),
    color: '#662C8F',
  },
  {
    Icon: LanguageOutlinedIcon,
    title: {
      fa: '۳. دامنه فروشگاه',
      en: '3. Store domain',
      tu: '3. Mağaza Alan Adı',
    },
    desc: {
      fa: 'اگر دامنه دارید، برای ما ارسال کنید؛ در غیر این صورت، دامنه‌ای مناسب برای فروشگاهتان در اختیارتان قرار می‌دهیم.',
      en: 'If you have a domain, send it to us; otherwise, we will provide you with a suitable domain for your store.',
      tu: 'Alan adınız varsa bize gönderin; aksi takdirde, mağazanız için uygun bir alan adı sağlayacağız.',
    },
    bg: 'rgba(203,175,113,0.18)',
    color: MAIN_COLOR,
  },
  {
    Icon: RocketLaunchOutlinedIcon,
    title: {
      fa: '۴. شروع فروش',
      en: '4. Start selling',
      tu: '4. Satışa Başlayın',
    },
    desc: {
      fa: 'پس از تکمیل اطلاعات، فروشگاه فعال می‌شود.',
      en: 'After completing the information, the store will be activated.',
      tu: 'Bilgiler tamamlandıktan sonra mağaza aktif edilecektir.',
    },
    bg: alpha('#662C8F', 0.08),
    color: '#662C8F',
  },
];

export const faqItems: FAQItem[] = [
  {
    q: {
      fa: 'آیا برای بارگذاری محصولات، عکاسی حرفه‌ای لازم است؟',
      en: 'Is professional photography required to upload products?',
      tu: 'Ürünleri yüklemek için profesyonel fotoğrafçılık gerekli mi?',
    },
    a: {
      fa: 'خیر. یک موبایل کافی است؛ تصاویر پس از ارسال، به‌صورت خودکار بهینه‌سازی می‌شوند.',
      en: 'No. A mobile phone is sufficient; images are automatically optimized after submission.',
      tu: 'Hayır. Bir cep telefonu yeterlidir; görseller gönderildikten sonra otomatik olarak optimize edilir.',
    },
  },
  {
    q: {
      fa: 'اگر دامنه یا وب‌سایت نداشته باشیم، چه باید کرد؟',
      en: "What should we do if we don't have a domain or website?",
      tu: 'Alan adımız veya web sitemiz yoksa ne yapmalıyız?',
    },
    a: {
      fa: 'نگران نباشید؛ تیم زرهاب از انتخاب تا راه‌اندازی دامنه و مسیرِ آنلاین شدن فروشگاه، کنار شماست.',
      en: 'Don’t worry; the Jewel AI team is by your side from domain selection to setup and the entire journey of taking your store online.',
      tu: 'Merak etmeyin; Jewel AI ekibi, alan adı seçiminden kuruluma ve mağazanızın çevrimiçi olma yolculuğuna kadar yanınızdadır.',
    },
  },
  {
    q: {
      fa: 'فروشگاه چه مدت بعد از ارسال اطلاعات آماده می‌شود؟',
      en: 'How long after submitting information will the store be ready?',
      tu: 'Bilgileri gönderdikten ne kadar süre sonra mağaza hazır olur?',
    },
    a: {
      fa: 'در حالت معمول، پس از تکمیل و ارسال اطلاعات، فروشگاه در کمتر از ۲۴ ساعت آماده و فعال می‌شود.',
      en: 'Typically, after completing and submitting the information, the store is ready and active in less than 24 hours.',
      tu: 'Normal şartlarda, bilgiler tamamlanıp gönderildikten sonra mağaza 24 saatten kısa sürede hazır ve aktif hale gelir.',
    },
  },
  {
    q: {
      fa: 'بارگذاری محصولات تقریباً چقدر زمان می‌برد؟',
      en: 'Roughly how long does it take to upload products?',
      tu: 'Ürünleri yüklemek yaklaşık ne kadar sürer?',
    },
    a: {
      fa: 'برای حدود ۳۰ محصول، معمولاً کمتر از ۴۰ دقیقه زمان لازم است (بسته به آماده بودن عکس‌ها و اطلاعات).',
      en: 'For about 30 products, it usually takes less than 40 minutes (depending on the readiness of photos and information).',
      tu: 'Yaklaşık 30 ürün için, genellikle 40 dakikadan az sürer (fotoğrafların ve bilgilerin hazır olmasına bağlı olarak).',
    },
  },
];

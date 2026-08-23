import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import { alpha } from '@mui/material';
import { MAIN_COLOR } from '@/constants';
import type { UploadStep } from './types';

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

// GalleriesClient.tsx
import { Box } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';

import { mainContainerStyles, sectionStyles, signupSectionStyles } from './styles';
import Intro from './Intro';
import GalleriesFeatures from '@/components/galleries/components/features';
import GalleriesStatistics from '@/components/galleries/components/statistics';
import GalleriesFAQ from '@/components/galleries/components/faq';
import GalleriesSignup from '@/components/galleries/components/signup';

export default function Galleries() {
  const { t } = getServerText('galleries');

  return (
    <Box component="article" sx={mainContainerStyles}>
      {/* ===== بخش معرفی ===== */}
      <Box component="section" aria-label="معرفی زرهاب برای بنکداری‌ها">
        <Intro t={t} />
      </Box>

      {/* ===== بخش ویژگی‌ها ===== */}
      <Box component="section" aria-label="ویژگی‌ها" sx={sectionStyles}>
        <GalleriesFeatures />
      </Box>

      {/* ===== بخش آمار ===== */}
      <Box component="section" aria-label="آمار" sx={sectionStyles}>
        <GalleriesStatistics />
      </Box>

      {/* ===== بخش سوالات متداول ===== */}
      <Box component="section" aria-label="سوالات متداول" sx={sectionStyles}>
        <GalleriesFAQ />
      </Box>

      {/* ===== بخش ثبت‌نام ===== */}
      <Box id="galleries-signup" sx={signupSectionStyles}>
        <GalleriesSignup />
      </Box>
    </Box>
  );
}
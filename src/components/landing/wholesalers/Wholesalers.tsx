import { Box } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';

import { containerStyles, sectionStyles, signupSectionStyles } from './styles';
import HeroSection from './components/HeroSection';
import CTASection from './components/CTASection';
import WholesalersFeatures from '@/components/wholesalers/components/features';
import WholesalersStatistics from '@/components/wholesalers/components/statistics';
import WholesalersFAQ from '@/components/wholesalers/components/faq';
import WholesalersSignup from '@/components/wholesalers/components/signup';

export default function Wholesalers() {
  const { t } = getServerText('wholesalers');

  return (
    <Box component="article" sx={containerStyles.main}>
      {/* ===== بخش معرفی ===== */}
      <Box component="section" aria-label="معرفی زرهاب برای بنکداری‌ها" sx={sectionStyles.wide}>
        <HeroSection t={t} />
      </Box>

      {/* ===== بخش ویژگی‌ها ===== */}
      <Box component="section" aria-label="ویژگی‌ها" sx={sectionStyles.wide}>
        <WholesalersFeatures />
      </Box>

      {/* ===== بخش آمار ===== */}
      <Box component="section" aria-label="آمار" sx={sectionStyles.wide}>
        <WholesalersStatistics />
      </Box>

      {/* ===== بخش سوالات متداول ===== */}
      <Box component="section" aria-label="سوالات متداول" sx={sectionStyles.wide}>
        <WholesalersFAQ />
      </Box>

      {/* ===== بخش ثبت‌نام ===== */}
      <Box id="wholesalers-signup" sx={signupSectionStyles}>
        <WholesalersSignup />
      </Box>

      {/* ===== CTA پایین ===== */}
      <CTASection t={t} />
    </Box>
  );
}
'use client';

import useText from '@/hooks/useText';
import { useCallback, useRef } from 'react';
import Intro from '@/components/how-works/Intro';
import Upload from '@/components/how-works/Upload';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import WholesalersSignup from '../wholesalers/components/signup';
import ImportantQuestions from '@/components/how-works/ImportantQuestions';
import { useLang } from '@/hooks/LanContext';

export default function HowWorksClient() {
  const theme = useTheme();

  const notDesktop = useMediaQuery(theme.breakpoints.down('lg'), { noSsr: true });
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });

  const { lang } = useLang();
  const { t } = useText('howWorks', lang);

  const signupRef = useRef<HTMLDivElement | null>(null);

  const scrollToSignup = useCallback(() => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <Box
      component="article"
      sx={{
        position: 'relative',
        width: {
          xs: 'calc(100% - 48px)',
          sm: 'calc(100% - 120px)',
          md: 'calc(100% - 240px)',
          lg: '100%',
        },
        paddingX: { xs: '24px', sm: '60px', md: '120px', lg: 0 },
        bgcolor: '#f2f3f6',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '60px',
        marginBottom: '100px',
      }}
    >
      <Box
        component="section"
        aria-label="معرفی"
        sx={{
          position: 'relative',
          width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'column', md: 'column', lg: 'row' },
          gap: { xs: '30px', sm: '30px', md: '30px', lg: '30px' },
          justifyContent: { xs: 'initial', sm: 'initial', md: 'initial', lg: 'center' },
          marginTop: { xs: '26px', sm: '26px', md: '26px', lg: '26px' },
        }}
      >
        <Intro onSignupClick={scrollToSignup} />
      </Box>

      <Box
        component="section"
        aria-label="بارگذاری"
        sx={{ position: 'relative', width: { xs: '100%', lg: '1100px' } }}
      >
        <Upload />
      </Box>

      <Box
        component="section"
        aria-label="سوالات مهم"
        sx={{ position: 'relative', width: { xs: '100%', lg: '1100px' } }}
      >
        <ImportantQuestions />
      </Box>

      <Box
        component="section"
        ref={signupRef}
        id="landing-signup"
        aria-label="ثبت‌نام"
        sx={{
          position: 'relative',
          width: { xs: '100%', lg: '1100px' },
          scrollMarginTop: { xs: 90, lg: 120 },
        }}
      >
        <WholesalersSignup />
      </Box>
    </Box>
  );
}

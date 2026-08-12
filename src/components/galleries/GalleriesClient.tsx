'use client';

import useText from '@/hooks/useText';
import { galleriesIntroList } from './data';
import { FunctionComponent, useRef } from 'react';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import GalleriesFAQ from '@/components/galleries/components/faq';
import GalleriesSignup from '@/components/galleries/components/signup';
import { alpha, Box, Button, Chip, Typography } from '@mui/material';
import GalleriesFeatures from '@/components/galleries/components/features';
import GalleriesStatistics from '@/components/galleries/components/statistics';
import { useLang } from '@/hooks/LanContext';
import { SECONDARY_COLOR } from '@/constants';

const GalleriesClient: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('galleries', lang);

  const signupRef = useRef<HTMLDivElement | null>(null);

  const scrollToSignup = () => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
        marginBottom: '40px',
      }}
    >
      <Box
        component="section"
        aria-label="معرفی زرهاب برای بنکداری‌ها"
        sx={{
          position: 'relative',
          width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
          display: 'flex',
          flexDirection: 'column',
          gap: '30px',
          marginTop: '26px',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            borderRadius: '20px',
          }}
        >
          <Box
            component="header"
            sx={{
              width: '100%',
              height: '100%',
              paddingY: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '40px',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: { xs: '14px', sm: '6px' },
              }}
            >
              <Typography
                component="h1"
                variant="h1"
                sx={{
                  fontSize: { xs: '34px', sm: '38px', md: '46px' },
                  fontWeight: 800,
                  background: `linear-gradient(45deg, ${SECONDARY_COLOR} 30%, ${SECONDARY_COLOR} 90%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textAlign: 'center',
                  mb: 2,
                  filter: 'drop-shadow(0px 2px 4px rgba(166, 124, 0, 0.2))',
                }}
              >
                {t('zar_hub')}
              </Typography>

              {/* mobile title */}
              <Typography
                component="h2"
                variant="h2"
                sx={{
                  display: { xs: 'block', sm: 'none' },
                  fontSize: '24px',
                  fontWeight: 800,
                  color: '#2A2A2A',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.6,
                  textAlign: 'center',
                  letterSpacing: '-0.5px',
                }}
              >
                {t('title')}
              </Typography>

              {/* desktop + tablet title */}
              <Typography
                component="h2"
                variant="h2"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  fontSize: { xs: '28px', md: '30px' },
                  fontWeight: 800,
                  color: '#2A2A2A',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.6,
                  textAlign: 'center',
                  letterSpacing: '-0.5px',
                }}
              >
                {t('title_tablet')}
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: 'flex' },
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1.5,
                width: '100%',
              }}
            >
              {galleriesIntroList.map((text, i) => (
                <Chip
                  key={i}
                  label={text.fa}
                  sx={{
                    width: '100%',
                    maxWidth: { xs: '100%', sm: 620, md: 680 },
                    height: 'auto',
                    py: 0.75,
                    px: 1,
                    borderRadius: '14px',
                    bgcolor: alpha(SECONDARY_COLOR, 0.16),
                    border: '1px solid rgba(42, 84, 47, 0.2)',
                    color: '#3F2E00',
                    '& .MuiChip-label': {
                      whiteSpace: 'normal',
                      textAlign: 'center',
                      py: 0.5,
                      fontFamily: 'IranYekan',
                      fontSize: { xs: '13px', md: '15px' },
                      fontWeight: 700,
                      lineHeight: 1.8,
                    },
                  }}
                />
              ))}
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
                width: '100%',
                mt: 1,
                flexWrap: 'wrap',
              }}
            >
              <Button
                onClick={scrollToSignup}
                type="button"
                sx={{
                  background: SECONDARY_COLOR,
                  color: 'white',
                  padding: '12px 32px',
                  borderRadius: '12px',
                  border: `2px solid ${SECONDARY_COLOR}`,
                  width: { xs: '100%', md: 'auto' },
                  minWidth: '160px',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': { transform: 'scale(1.02)' },
                }}
              >
                {t('signup_button')}
              </Button>

              <Button
                component="a"
                href="tel:+982188903594"
                startIcon={<HeadsetMicIcon />}
                sx={{
                  padding: '12px 32px',
                  borderRadius: '12px',
                  transition: 'transform 0.3s ease-in-out',
                  width: { xs: '100%', md: 'auto' },
                  minWidth: '160px',
                  bgcolor: 'transparent',
                  border: `2px solid ${SECONDARY_COLOR}`,
                  color: SECONDARY_COLOR,
                  '&:hover': {
                    transform: 'scale(1.02)',
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: { xs: 0, sm: '-4px' },
                    marginLeft: { xs: 1, sm: 1 },
                  },
                }}
              >
                {t('support')}
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box component="section" aria-label="ویژگی‌ها" sx={{ width: { xs: '100%', lg: '1100px' } }}>
        <GalleriesFeatures />
      </Box>

      <Box component="section" aria-label="آمار" sx={{ width: { xs: '100%', lg: '1100px' } }}>
        <GalleriesStatistics />
      </Box>

      <Box
        component="section"
        aria-label="سوالات متداول"
        sx={{ width: { xs: '100%', lg: '1100px' } }}
      >
        <GalleriesFAQ />
      </Box>

      <Box
        component="section"
        ref={signupRef}
        id="galleries-signup"
        aria-label="ثبت‌نام"
        sx={{
          width: { xs: '100%', lg: '1100px' },
          scrollMarginTop: { xs: 90, lg: 120 },
          paddingBottom: { xs: 0, lg: '70px' },
        }}
      >
        <GalleriesSignup />
      </Box>
    </Box>
  );
};

export default GalleriesClient;

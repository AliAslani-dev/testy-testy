'use client';

import { useId } from 'react';
import { Box, Stack, Typography, useTheme } from '@mui/material';

import ImageNotSupportedRounded from '@mui/icons-material/ImageNotSupportedRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

const GOLD = '#A67C00';
const GOLD_LIGHT = 'rgba(166, 124, 0, 0.05)';
const GOLD_BORDER = 'rgba(166, 124, 0, 0.25)';

interface BannerSliderProps {
  banners: string[];
}

export default function BannerSlider({ banners }: BannerSliderProps) {
  const theme = useTheme();

  const swiperId = useId().replace(/:/g, '');

  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const isRtl = lang === 'Fa';

  const prevClass = `tag-banner-prev-${swiperId}`;
  const nextClass = `tag-banner-next-${swiperId}`;

  if (!banners?.length) {
    return <></>;
    // return (
    //   <Box
    //     sx={{
    //       width: '100%',
    //       aspectRatio: '4 / 1',
    //       display: 'grid',
    //       placeItems: 'center',
    //       borderRadius: {
    //         xs: 2.5,
    //         md: 3,
    //       },
    //       bgcolor: GOLD_LIGHT,
    //       border: `1px dashed ${GOLD_BORDER}`,
    //     }}
    //   >
    //     <Stack
    //       alignItems="center"
    //       spacing={0.75}
    //       sx={{
    //         color: 'text.secondary',
    //       }}
    //     >
    //       <ImageNotSupportedRounded
    //         sx={{
    //           color: GOLD,
    //         }}
    //       />
    //       <Typography variant="body2">{t('no_banner')}</Typography>
    //     </Stack>
    //   </Box>
    // );
  }

  return (
    <Box
      sx={{
        position: 'relative',

        width: '100%',
        aspectRatio: '4 / 1',

        overflow: 'hidden',

        borderRadius: {
          xs: 2.5,
          md: 3,
        },

        bgcolor: theme.palette.grey[50],

        '& .swiper': {
          width: '100%',
          height: '100%',
        },

        '& .swiper-slide': {
          width: '100%',
          height: '100%',
        },

        '& .swiper-pagination': {
          bottom: {
            xs: '5px !important',
            md: '8px !important',
          },
        },

        '& .swiper-pagination-bullet': {
          bgcolor: '#ccc',
          opacity: 0.8,
          width: 6,
          height: 6,
          transition: 'all .3s ease',
        },

        '& .swiper-pagination-bullet-active': {
          bgcolor: GOLD,
          opacity: 1,
          width: 20,
          borderRadius: 4,
        },
      }}
    >
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={
          banners.length > 1
            ? {
                nextEl: `.${nextClass}`,
                prevEl: `.${prevClass}`,
              }
            : false
        }
        pagination={
          banners.length > 1
            ? {
                clickable: true,
              }
            : false
        }
        loop={banners.length > 1}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={`${banner}-${index}`}>
            <Box
              component="img"
              src={banner}
              alt={t('banner_alt', {
                index: String(index + 1),
              })}
              loading="lazy"
              sx={{
                display: 'block',

                width: '100%',
                height: '100%',

                objectFit: 'cover',
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {banners.length > 1 && (
        <>
          <Box
            className={prevClass}
            role="button"
            aria-label={t('previous_slide')}
            sx={{
              position: 'absolute',
              top: '50%',

              ...(isRtl
                ? {
                    right: 8,
                  }
                : {
                    left: 8,
                  }),

              transform: 'translateY(-50%)',

              zIndex: 10,

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              width: {
                xs: 30,
                sm: 34,
              },

              height: {
                xs: 30,
                sm: 34,
              },

              borderRadius: '50%',

              bgcolor: 'rgba(255,255,255,.90)',
              backdropFilter: 'blur(8px)',

              boxShadow: '0 4px 12px rgba(0,0,0,.10)',

              border: '1px solid rgba(0,0,0,.05)',

              cursor: 'pointer',

              color: '#444',

              transition: 'all .2s ease',

              '&:hover': {
                bgcolor: '#fff',
                transform: 'translateY(-50%) scale(1.05)',
                color: '#1a1a1a',
              },

              '&.swiper-button-disabled': {
                opacity: 0.45,
                cursor: 'default',
              },
            }}
          >
            <KeyboardArrowDownRounded
              sx={{
                transform: isRtl ? 'rotate(-90deg)' : 'rotate(90deg)',

                fontSize: 20,
              }}
            />
          </Box>

          <Box
            className={nextClass}
            role="button"
            aria-label={t('next_slide')}
            sx={{
              position: 'absolute',
              top: '50%',

              ...(isRtl
                ? {
                    left: 8,
                  }
                : {
                    right: 8,
                  }),

              transform: 'translateY(-50%)',

              zIndex: 10,

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              width: {
                xs: 30,
                sm: 34,
              },

              height: {
                xs: 30,
                sm: 34,
              },

              borderRadius: '50%',

              bgcolor: 'rgba(255,255,255,.90)',
              backdropFilter: 'blur(8px)',

              boxShadow: '0 4px 12px rgba(0,0,0,.10)',

              border: '1px solid rgba(0,0,0,.05)',

              cursor: 'pointer',

              color: '#444',

              transition: 'all .2s ease',

              '&:hover': {
                bgcolor: '#fff',
                transform: 'translateY(-50%) scale(1.05)',
                color: '#1a1a1a',
              },

              '&.swiper-button-disabled': {
                opacity: 0.45,
                cursor: 'default',
              },
            }}
          >
            <KeyboardArrowDownRounded
              sx={{
                transform: isRtl ? 'rotate(90deg)' : 'rotate(-90deg)',

                fontSize: 20,
              }}
            />
          </Box>
        </>
      )}
    </Box>
  );
}

'use client';

import { useState } from 'react';

import { Box, Stack, Typography } from '@mui/material';

import { TagDTO } from '@/api/public/dto';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

import BannerSlider from './BannerSlider';
import TagFrameCard from './TagFrameCard';
import OrderDialog from './OrderDialog';
import { tPD } from '@/utils';

interface TagSectionProps {
  tag: TagDTO;
}

export default function TagSection({ tag }: TagSectionProps) {
  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const isRtl = lang === 'Fa';

  const [orderDialogOpen, setOrderDialogOpen] = useState(false);

  const categoryName = lang === 'Fa' ? tag.categoryFaName : tag.categoryEnName;

  const handleOpenRegister = () => {
    window.open('https://admin.zar.plus/', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Box
        component="section"
        sx={{
          width: '100%',
          minWidth: 0,

          direction: isRtl ? 'rtl' : 'ltr',
        }}
      >
        {/* Tag name */}
        <Box
          sx={{
            mb: {
              xs: 1.25,
              md: 1.75,
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: '#1a1a1a',

              fontWeight: 900,

              fontSize: {
                xs: '1.1rem',
                sm: '1.25rem',
                md: '1.45rem',
              },

              lineHeight: 1.5,
            }}
          >
            {tag.name}
          </Typography>

          <Typography
            sx={{
              mt: 0.2,

              color: '#888',

              fontSize: {
                xs: '0.72rem',
                md: '0.82rem',
              },

              fontWeight: 600,
            }}
          >
            {t('tag_products_count', {
              count: tPD(String(tag.bundles.length)),
            })}
          </Typography>
        </Box>

        {/* Banner */}
        <BannerSlider banners={tag.banners} />

        {/* Frames */}
        <Box
          sx={{
            width: '100%',
            minWidth: 0,

            mt: {
              xs: 1.5,
              md: 2,
            },

            overflowX: 'auto',
            overflowY: 'hidden',

            WebkitOverflowScrolling: 'touch',

            scrollbarWidth: 'none',

            msOverflowStyle: 'none',

            overscrollBehaviorX: 'contain',

            '&::-webkit-scrollbar': {
              display: 'none',
              width: 0,
              height: 0,
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',

              flexDirection: 'row',

              alignItems: 'stretch',

              gap: {
                xs: 1.5,
                md: 2,
              },

              width: 'max-content',

              minWidth: '100%',

              direction: isRtl ? 'rtl' : 'ltr',
              paddingBottom: {
                xs: 2,
                md: 6,
              },
            }}
          >
            {tag.bundles.map((bundle) => (
              <Box
                key={bundle.id}
                sx={{
                  flex: '0 0 auto',
                }}
              >
                <TagFrameCard
                  frame={bundle.frame}
                  categoryName={categoryName}
                  onViewProduct={() => setOrderDialogOpen(true)}
                />
              </Box>
            ))}

            {/*
              Important:
              This guarantees that the last
              product can fully enter the
              visible area when scrolling.
            */}
            <Box
              aria-hidden
              sx={{
                flex: '0 0 auto',

                width: {
                  xs: '24px',
                  sm: '30px',
                  md: '40px',
                },
              }}
            />
          </Box>
        </Box>
      </Box>

      <OrderDialog
        open={orderDialogOpen}
        onClose={() => setOrderDialogOpen(false)}
        wholesalerId={tag.sellerId}
        handleOpenZarplusRegisterDialog={handleOpenRegister}
      />
    </>
  );
}

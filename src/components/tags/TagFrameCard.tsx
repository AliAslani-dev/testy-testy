'use client';

import { useEffect, useState } from 'react';

import {
  Box,
  ButtonBase,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import { FrameDTO } from '@/api/public/dto';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

import { tPD } from '@/utils';

interface TagFrameCardProps {
  frame: FrameDTO;
  categoryName?: string;
  onViewProduct: () => void;
}

export default function TagFrameCard({
  frame,
  categoryName = '',
  onViewProduct,
}: TagFrameCardProps) {
  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const theme = useTheme();

  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const isRtl = lang === 'Fa';

  const [hovered, setHovered] = useState(false);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const placeholder = '/images/BlurProduct.jpg';

  const mainImage = frame.covers?.length > 0 ? frame.covers[0] : placeholder;

  const hasSecondImage = frame.covers?.length > 1;

  const hoverImage = hasSecondImage && isDesktop ? frame.covers[1] : mainImage;

  return (
    <Card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        width: {
          xs: 210,
          sm: 235,
          md: 260,
          lg: 275,
        },

        minWidth: {
          xs: 210,
          sm: 235,
          md: 260,
          lg: 275,
        },

        maxWidth: {
          xs: 210,
          sm: 235,
          md: 260,
          lg: 275,
        },

        borderRadius: {
          xs: 6,
          md: 8,
        },

        bgcolor: '#fff',

        border: '1px solid #f0f0f0',

        overflow: 'hidden',

        display: 'flex',
        flexDirection: 'column',

        opacity: mounted ? 1 : 0,

        boxShadow: hovered ? '0 20px 45px rgba(0,0,0,0.08)' : '0 5px 15px rgba(0,0,0,0.02)',

        transition: 'transform .35s ease, box-shadow .35s ease, opacity .25s ease',

        transform: hovered && isDesktop ? 'translateY(-3px)' : 'none',
      }}
    >
      <Box
        sx={{
          p: {
            xs: 1,
            md: 1.5,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',

            width: '100%',

            aspectRatio: '1 / 1',

            overflow: 'hidden',

            borderRadius: {
              xs: 5,
              md: 6,
            },

            bgcolor: '#f8f8f8',
          }}
        >
          <CardMedia
            component="img"
            image={mainImage}
            alt={frame.model}
            loading="lazy"
            sx={{
              position: 'absolute',
              inset: 0,

              width: '100%',
              height: '100%',

              objectFit: 'cover',

              transition: 'transform .8s ease, opacity .5s ease-in-out',

              opacity: hovered && hasSecondImage && isDesktop ? 0 : 1,

              transform: hovered && isDesktop ? 'scale(1.06)' : 'scale(1)',
            }}
          />

          {hasSecondImage && isDesktop && (
            <CardMedia
              component="img"
              image={hoverImage}
              alt={frame.model}
              loading="lazy"
              sx={{
                position: 'absolute',
                inset: 0,

                width: '100%',
                height: '100%',

                objectFit: 'cover',

                transition: 'opacity .5s ease-in-out, transform .8s ease',

                opacity: hovered ? 1 : 0,

                transform: hovered ? 'scale(1.06)' : 'scale(1)',
              }}
            />
          )}
        </Box>
      </Box>

      <CardContent
        sx={{
          pt: 0.25,

          px: {
            xs: 1.5,
            md: 2,
          },

          pb: '0 !important',

          flexGrow: 1,

          display: 'flex',
          flexDirection: 'column',

          direction: isRtl ? 'rtl' : 'ltr',

          textAlign: isRtl ? 'right' : 'left',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            mb: 1.2,

            flexWrap: 'wrap',

            gap: '4px',
          }}
        >
          {categoryName && (
            <Chip
              label={categoryName}
              sx={{
                bgcolor: '#fff9e6',

                color: '#b8860b',

                fontWeight: 900,

                fontSize: '0.65rem',

                height: '22px',
              }}
            />
          )}

          {frame.carat !== '' && (
            <Typography
              variant="caption"
              sx={{
                color: '#b8860b',

                fontWeight: 900,

                fontSize: {
                  xs: '.6rem',
                  md: '.7rem',
                },

                ...(isRtl
                  ? {
                      mr: 'auto !important',
                    }
                  : {
                      ml: 'auto !important',
                    }),
              }}
            >
              {tPD(frame.carat)} {t('carat')}
            </Typography>
          )}
        </Stack>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,

            fontSize: {
              xs: '0.9rem',
              md: '1.05rem',
            },

            color: '#222',

            lineHeight: 1.5,

            display: '-webkit-box',

            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',

            overflow: 'hidden',
            textOverflow: 'ellipsis',

            minHeight: {
              xs: '2.7rem',
              md: '3.15rem',
            },
          }}
        >
          {frame.model}
        </Typography>

        <Box
          sx={{
            mt: 'auto',
            pt: 1,
          }}
        >
          <ButtonBase
            onClick={onViewProduct}
            sx={{
              width: '100%',

              py: {
                xs: 1.2,
                md: 1.4,
              },

              borderTop: '1px solid #f4f4f4',

              color: '#b8860b',

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',

              borderRadius: 0,

              opacity: hovered ? 1 : 0.82,
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,

                fontSize: {
                  xs: '0.75rem',
                  md: '0.85rem',
                },
              }}
            >
              {t('view_product')}
            </Typography>

            {isRtl ? (
              <ChevronLeftIcon
                sx={{
                  fontSize: '1.2rem',

                  transition: 'transform .3s ease',

                  transform: hovered ? 'translateX(-4px)' : 'none',
                }}
              />
            ) : (
              <ChevronRightIcon
                sx={{
                  fontSize: '1.2rem',

                  transition: 'transform .3s ease',

                  transform: hovered ? 'translateX(4px)' : 'none',
                }}
              />
            )}
          </ButtonBase>
        </Box>
      </CardContent>
    </Card>
  );
}

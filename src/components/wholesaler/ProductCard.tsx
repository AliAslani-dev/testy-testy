'use client';

import { tPD } from '@/utils';
import { useEffect, useState } from 'react';
import { FrameDTO } from '@/api/public/dto';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Stack,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';

interface ProductCardProps {
  frame: FrameDTO;
  categoryName: string;
  genderName: string;
  caratName: string;
  onClick: () => void;
}

export default function ProductCard({
  frame,
  categoryName,
  genderName,
  caratName,
  onClick,
}: ProductCardProps) {
  const { lang } = useLang();
  const { t } = useText('wholesaler', lang);
  const [hovered, setHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const placeholder = '/images/BlurProduct.jpg';
  const mainImage = frame.covers && frame.covers.length > 0 ? frame.covers[0] : placeholder;
  const hasSecondImage = frame.covers && frame.covers.length > 1;
  const hoverImage = hasSecondImage && isDesktop ? frame.covers[1] : mainImage;

  return (
    <Card
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        borderRadius: { xs: 6, md: 8 },
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        bgcolor: 'white',
        boxShadow: hovered ? '0 20px 45px rgba(0,0,0,0.08)' : '0 5px 15px rgba(0,0,0,0.02)',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #f0f0f0',

        opacity: isMounted ? 1 : 0,
      }}
    >
      <Box sx={{ p: { xs: 1, md: 1.5 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            pt: '100%',
            borderRadius: { xs: 5, md: 6 },
            bgcolor: '#f8f8f8',
          }}
        >
          <CardMedia
            component="img"
            image={mainImage}
            alt={frame.model}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.8s ease, opacity 0.5s ease-in-out',
              opacity: hovered && hasSecondImage && isDesktop ? 0 : 1,
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />
          {hasSecondImage && isDesktop && (
            <CardMedia
              component="img"
              image={hoverImage}
              alt={`${frame.model} hover`}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'opacity 0.5s ease-in-out, transform 0.8s ease',
                opacity: hovered ? 1 : 0,
                transform: hovered ? 'scale(1.06)' : 'scale(1)',
              }}
            />
          )}
        </Box>
      </Box>

      <CardContent sx={{ pb: { xs: 1, md: 2.5 }, pt: 0.25, flexGrow: 1, textAlign: 'right' }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.5}
          sx={{ mb: 1.2, flexWrap: 'wrap', gap: '4px' }}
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
          {genderName && (
            <Chip
              label={genderName}
              sx={{
                bgcolor: '#f5f5f5',
                color: '#777',
                fontWeight: 700,
                fontSize: '0.65rem',
                height: '22px',
              }}
            />
          )}
          {caratName !== '' && (
            <Typography
              variant="caption"
              sx={{
                color: '#b8860b',
                fontWeight: 900,
                alignSelf: 'center',
                ml: 'auto !important',
                fontSize: { xs: '.6rem', md: '.7rem' },
              }}
            >
              {tPD(caratName)} {t('carat')}
            </Typography>
          )}
        </Stack>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '0.9rem', md: '1.05rem' },
            color: '#222',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            minHeight: { xs: '2.7rem', md: '3.15rem' },
          }}
        >
          {frame.model}
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          sx={{
            mt: 0.5,
            pt: 1,
            borderTop: '1px solid #f8f8f8',
            color: '#b8860b',
            opacity: hovered ? 1 : 0.8,
          }}
        >
          <Typography sx={{ fontWeight: 900, fontSize: { xs: '0.75rem', md: '0.85rem' } }}>
            {t('view_product')}
          </Typography>
          <ChevronLeftIcon
            sx={{
              fontSize: '1.2rem',
              transition: '0.3s',
              transform: hovered ? 'translateX(-4px)' : 'none',
            }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { FrameDTO } from '@/api/public/dto';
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
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';
import { tPD } from '@/utils';

import {
  productCardStyles,
  productCardImageWrapperStyles,
  productCardImageBoxStyles,
  productCardMainImageStyles,
  productCardHoverImageStyles,
  productCardContentStyles,
  productCardChipStackStyles,
  productCardCategoryChipStyles,
  productCardGenderChipStyles,
  productCardCaratStyles,
  productCardModelStyles,
  productCardFooterStyles,
  productCardViewTextStyles,
  productCardChevronStyles,
} from './styles';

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
      sx={productCardStyles(hovered, isMounted)}
    >
      <Box sx={productCardImageWrapperStyles}>
        <Box sx={productCardImageBoxStyles}>
          <CardMedia
            component="img"
            image={mainImage}
            alt={frame.model}
            sx={productCardMainImageStyles(hovered, hasSecondImage, isDesktop)}
          />
          {hasSecondImage && isDesktop && (
            <CardMedia
              component="img"
              image={hoverImage}
              alt={`${frame.model} hover`}
              sx={productCardHoverImageStyles(hovered)}
            />
          )}
        </Box>
      </Box>

      <CardContent sx={productCardContentStyles}>
        <Stack direction="row" alignItems="center" spacing={0.5} sx={productCardChipStackStyles}>
          {categoryName && (
            <Chip label={categoryName} sx={productCardCategoryChipStyles} />
          )}
          {genderName && (
            <Chip label={genderName} sx={productCardGenderChipStyles} />
          )}
          {caratName !== '' && (
            <Typography variant="caption" sx={productCardCaratStyles}>
              {tPD(caratName)} {t('carat')}
            </Typography>
          )}
        </Stack>

        <Typography variant="h6" sx={productCardModelStyles}>
          {frame.model}
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          sx={productCardFooterStyles(hovered)}
        >
          <Typography sx={productCardViewTextStyles}>
            {t('view_product')}
          </Typography>
          <ChevronLeftIcon sx={productCardChevronStyles(hovered)} />
        </Stack>
      </CardContent>
    </Card>
  );
}
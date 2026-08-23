import { Box, Grid, Typography } from '@mui/material';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import { productSectionStyles, productTitleStyles, sentinelStyles } from '../styles';
import { SKELETON_COUNT } from '../constants';
import { getCategoryName, getGenderName, getCaratName } from '../utils';
import { WholesalerData } from '../types';

interface ProductGridProps {
  data: WholesalerData;
  isInitialLoading: boolean;
  visibleCount: number;
  isFakeLoading: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  onProductClick: () => void;
  t: (key: string) => string;
}

export default function ProductGrid({
  data,
  isInitialLoading,
  visibleCount,
  isFakeLoading,
  sentinelRef,
  onProductClick,
  t,
}: ProductGridProps) {
  const { frames, categories, genders, carats } = data;

  if (isInitialLoading) {
    return (
      <Box sx={productSectionStyles}>
        <Typography variant="h4" sx={productTitleStyles}>
          {t('products_vitrin')}
        </Typography>
        <Grid container spacing={{ xs: 2, md: 4 }}>
          {Array.from(new Array(SKELETON_COUNT)).map((_, i) => (
            <Grid key={`init-skel-${i}`} size={{ xs: 6, sm: 6, md: 3 }}>
              <ProductSkeleton />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  if (frames.length === 0) {
    return null;
  }

  return (
    <Box sx={productSectionStyles}>
      <Typography variant="h4" sx={productTitleStyles}>
        {t('products_vitrin')}
      </Typography>

      <Grid container spacing={{ xs: 2, md: 4 }}>
        {frames.slice(0, visibleCount).map((frame, index) => (
          <Grid key={index} size={{ xs: 6, sm: 6, md: 3 }}>
            <ProductCard
              frame={frame}
              categoryName={getCategoryName(frame.category, categories)}
              genderName={getGenderName(frame.genderCategory, genders)}
              caratName={getCaratName(frame.carat, carats)}
              onClick={onProductClick}
            />
          </Grid>
        ))}

        {isFakeLoading &&
          Array.from(new Array(SKELETON_COUNT)).map((_, index) => (
            <Grid key={`lazy-skel-${index}`} size={{ xs: 6, sm: 6, md: 3 }}>
              <ProductSkeleton />
            </Grid>
          ))}
      </Grid>

      <Box ref={sentinelRef} sx={sentinelStyles} />
    </Box>
  );
}

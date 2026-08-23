'use client';

import { Box, Stack, Typography } from '@mui/material';
import { useRef, useEffect } from 'react';
import { tPD } from '@/utils';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';

import CustomTextField from '@/components/shared/custom-text-field';
import {
  mainContainerStyles,
  contentContainerStyles,
  titleStyles,
  resultsStyles,
  gridContainerStyles,
  sentinelStyles,
} from './styles';

import { useShops } from './hooks/useShops';
import { ShopCard, SkeletonCard, FilterButtons } from './components';
import { trim } from './utils';
import { ModifiedShopDTO } from './types';

interface ShopsClientProps {
  initialShops: ModifiedShopDTO[];
}

export default function Shops({ initialShops }: ShopsClientProps) {
  const { lang } = useLang();
  const { t } = useText('shops', lang);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const {
    loadingBest,
    query,
    setQuery,
    filterMode,
    visibleShops,
    filteredShops,
    loadingMore,
    loadMore,
    handleFilterChange,
    INITIAL,
    STEP,
  } = useShops(initialShops);

  // Setup intersection observer for infinite scroll
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadMore();
        }
      },
      { root: null, rootMargin: '300px 0px 600px 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  const initialSkeletons = Array.from({ length: INITIAL }, (_, i) => i);
  const moreSkeletons = Array.from({ length: Math.min(STEP, 6) }, (_, i) => i);

  return (
    <Box component="main" aria-label="صفحه بنکداری‌ها" sx={mainContainerStyles}>
      <Box sx={contentContainerStyles}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Typography component="h1" sx={titleStyles}>
            {t('wholesalers')}
          </Typography>

          <Typography sx={resultsStyles}>
            {tPD(filteredShops.length)} {t('results')}
          </Typography>
        </Stack>

        <CustomTextField
          id="shop-search"
          title=""
          value={query}
          setValue={setQuery}
          placeholder={t('search_field_placeholder')}
        />

        <FilterButtons filterMode={filterMode} onFilterChange={handleFilterChange} t={t} />
      </Box>

      <Box sx={gridContainerStyles}>
        {loadingBest
          ? initialSkeletons.map((i) => <SkeletonCard key={`init-${i}`} />)
          : visibleShops.map((row, idx) => (
              <ShopCard key={trim(row.domain) || trim(row.bucketName) || String(idx)} row={row} />
            ))}

        {!loadingBest && loadingMore
          ? moreSkeletons.map((i) => <SkeletonCard key={`more-${i}`} />)
          : null}
      </Box>

      {!loadingBest ? <Box ref={sentinelRef} sx={sentinelStyles} /> : null}
    </Box>
  );
}

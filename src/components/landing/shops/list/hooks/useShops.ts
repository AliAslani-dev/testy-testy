// shops/hooks/useShops.ts
'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';
import { getProviders } from '@/api/public/service';
import { ModifiedShopDTO, ShopFilterMode } from '../types';
import { convertRawToDto, normalizeSearchText } from '../utils';
import { TEHRAN_PROVINCE_NAME, INITIAL_VISIBLE_COUNT, STEP_COUNT } from '../components/constants';

export function useShops(initialShops: ModifiedShopDTO[]) {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'), { noSsr: true });

  const getInitialCount = () => {
    if (isXs) return INITIAL_VISIBLE_COUNT.xs;
    if (isMdDown) return INITIAL_VISIBLE_COUNT.sm;
    return INITIAL_VISIBLE_COUNT.md;
  };

  const getStep = () => {
    if (isXs) return STEP_COUNT.xs;
    if (isMdDown) return STEP_COUNT.sm;
    return STEP_COUNT.md;
  };

  const [bestRows, setBestRows] = useState<ModifiedShopDTO[]>(initialShops);
  const [loadingBest, setLoadingBest] = useState(false);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<ShopFilterMode>('moreSales');
  const [visibleCount, setVisibleCount] = useState(getInitialCount());
  const [loadingMore, setLoadingMore] = useState(false);

  const loadMoreTimerRef = useRef<number | null>(null);
  const aliveRef = useRef(true);
  const bestInFlightRef = useRef(false);
  const bestFetchedRef = useRef(!!initialShops?.length); // اگر دیتای اولیه داشته باشیم، دیگه نیازی به fetch نیست

  const INITIAL = getInitialCount();
  const STEP = getStep();

  // فقط اگر دیتای اولیه نداشتیم، fetch کن
  useEffect(() => {
    aliveRef.current = true;

    // اگر دیتای اولیه داریم، نیازی به fetch نیست
    if (initialShops && initialShops.length > 0) {
      setBestRows(initialShops);
      bestFetchedRef.current = true;
      return;
    }

    const loadBest = async () => {
      if (bestInFlightRef.current || bestFetchedRef.current) return;
      bestInFlightRef.current = true;
      setLoadingBest(true);
      try {
        const res = await getProviders();
        const rawList = Array.isArray(res) ? res : [];
        if (aliveRef.current) {
          setBestRows(convertRawToDto(rawList));
          bestFetchedRef.current = true;
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (aliveRef.current) setLoadingBest(false);
        bestInFlightRef.current = false;
      }
    };

    loadBest();

    return () => {
      aliveRef.current = false;
      if (loadMoreTimerRef.current) clearTimeout(loadMoreTimerRef.current);
    };
  }, [initialShops]);

  // Reset visible count when filters or query change
  useEffect(() => {
    setVisibleCount(INITIAL);
    setLoadingMore(false);
    if (loadMoreTimerRef.current) {
      clearTimeout(loadMoreTimerRef.current);
      loadMoreTimerRef.current = null;
    }
  }, [INITIAL, filterMode, query]);

  // Filter shops
  const filteredShops = useMemo(() => {
    let base = bestRows;

    if (filterMode === 'tehran') {
      base = base.filter((s) => s.province === TEHRAN_PROVINCE_NAME);
    } else if (filterMode === 'other') {
      base = base.filter((s) => s.province !== TEHRAN_PROVINCE_NAME);
    }

    const q = normalizeSearchText(query);
    if (!q) return base;

    return base.filter((s) => {
      const hay = normalizeSearchText(
        [s.bucketName, s.address, s.province, s.city, s.domain].join(' | '),
      );
      return hay.includes(q);
    });
  }, [bestRows, filterMode, query]);

  const hasMore = visibleCount < filteredShops.length;
  const visibleShops = useMemo(
    () => filteredShops.slice(0, visibleCount),
    [filteredShops, visibleCount],
  );

  const loadMore = useCallback(() => {
    if (loadingBest || !hasMore) return;
    if (loadMoreTimerRef.current) return;

    setLoadingMore(true);
    loadMoreTimerRef.current = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(c + STEP, filteredShops.length));
      setLoadingMore(false);
      loadMoreTimerRef.current = null;
    }, 200);
  }, [STEP, hasMore, loadingBest, filteredShops.length]);

  const handleFilterChange = useCallback(
    (mode: ShopFilterMode) => {
      setFilterMode(mode);
      setVisibleCount(INITIAL);
      if (loadMoreTimerRef.current) {
        clearTimeout(loadMoreTimerRef.current);
        loadMoreTimerRef.current = null;
      }
    },
    [INITIAL],
  );

  return {
    loadingBest,
    query,
    setQuery,
    filterMode,
    visibleShops,
    filteredShops,
    loadingMore,
    hasMore,
    loadMore,
    handleFilterChange,
    INITIAL,
    STEP,
  };
}
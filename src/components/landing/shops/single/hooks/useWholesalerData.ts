// components/landing/shops/single/hooks/useWholesalerData.ts
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getProviderFrames,
  getFrameCategories,
  getFrameGenderCategories,
  getFrameCarats,
} from '@/api/public/service';
import { WholesalerData } from '../types';
import { PAGE_SIZE, FAKE_LOADING_DELAY } from '../constants';

export function useWholesalerData(domain: string, initialData: WholesalerData) {
  const [data, setData] = useState<WholesalerData>(initialData);
  const [isInitialLoading, setIsInitialLoading] = useState(false); // false چون دیتا از سرور اومده
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isFakeLoading, setIsFakeLoading] = useState(false);

  const loadMoreTimerRef = useRef<NodeJS.Timeout | null>(null);

  // فقط اگر دیتای اولیه نداشتیم یا خالی بود، fetch کن
  useEffect(() => {
    const hasData = 
      initialData.frames.length > 0 ||
      initialData.categories.length > 0 ||
      initialData.genders.length > 0 ||
      initialData.carats.length > 0;

    if (hasData) {
      setData(initialData);
      return;
    }

    // اگر دیتای اولیه نداشتیم، fetch کن (فال‌بک)
    async function fetchData() {
      setIsInitialLoading(true);
      try {
        const [fRes, cRes, gRes, crRes] = await Promise.all([
          getProviderFrames(domain),
          getFrameCategories(),
          getFrameGenderCategories(),
          getFrameCarats(),
        ]);
        setData({
          frames: fRes || [],
          categories: cRes || [],
          genders: gRes || [],
          carats: crRes || [],
        });
      } catch (error) {
        console.error('Error fetching vitrine data:', error);
      } finally {
        setIsInitialLoading(false);
      }
    }
    fetchData();
  }, [domain, initialData]);

  // Load more function
  const loadMore = useCallback(() => {
    if (visibleCount < data.frames.length && !isFakeLoading && !isInitialLoading) {
      setIsFakeLoading(true);
      loadMoreTimerRef.current = setTimeout(() => {
        setVisibleCount((prev) => prev + PAGE_SIZE);
        setIsFakeLoading(false);
        loadMoreTimerRef.current = null;
      }, FAKE_LOADING_DELAY);
    }
  }, [visibleCount, data.frames.length, isFakeLoading, isInitialLoading]);

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (loadMoreTimerRef.current) {
        clearTimeout(loadMoreTimerRef.current);
      }
    };
  }, []);

  return {
    data,
    isInitialLoading,
    visibleCount,
    isFakeLoading,
    loadMore,
  };
}
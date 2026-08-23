'use client';

import Image from 'next/image';
import useText from '@/hooks/useText';
import { getStatistics } from '@/api/public/service';
import { Box, Skeleton, Typography } from '@mui/material';
import { FunctionComponent, useEffect, useMemo, useState } from 'react';
import { GalleriesStatisticItem, galleriesStatisticItems } from '../../../landing/galleries/data';
import { useLang } from '@/hooks/LanContext';

export interface StatisticsDTO {
  activeWholesalers: number;
  productsCount: number;
  wageAverage: number;
}

type StatisticCardProps = {
  item: GalleriesStatisticItem;
  loadingValue?: boolean;
};

const StatisticCard: FunctionComponent<StatisticCardProps> = ({ item, loadingValue = false }) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)',
        border: '1px solid rgba(255,255,255,0.15)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'default',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 20px 40px -12px rgba(166, 124, 0, 0.25)',
        },
      }}
    >
      <Image
        alt={item.title.en}
        src={item.image}
        fill
        sizes="(max-width: 600px) 100vw, 50vw"
        style={{ objectFit: 'cover' }}
      />

      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(
              to bottom, 
              rgba(0, 0, 0, 0.1) 0%, 
              rgba(0, 0, 0, 0.4) 50%,
              rgba(0, 0, 0, 0.85) 100%
            )
          `,
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          p: 3,
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <Box
          sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5, mb: 1 }}
        >
          {loadingValue ? (
            <>
              <Skeleton
                variant="text"
                width={120}
                height={58}
                sx={{ transform: 'none', borderRadius: 2, bgcolor: 'rgba(255,255,255,0.22)' }}
              />
              <Skeleton
                variant="text"
                width={90}
                height={28}
                sx={{ transform: 'none', borderRadius: 2, bgcolor: 'rgba(255,255,255,0.18)' }}
              />
            </>
          ) : (
            <>
              {item.topLabel && (
                <Typography
                  component="span"
                  sx={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: { xs: '16px', sm: '18px', md: '18px', lg: '22px' },
                    fontWeight: 700,
                    mb: 0.5,
                    fontFamily: 'inherit',
                  }}
                >
                  {item.topLabel.fa}
                </Typography>
              )}

              <Typography
                component="p"
                variant="h3"
                sx={{
                  background: 'linear-gradient(135deg, #FFD700 0%, rgb(240, 192, 36) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '32px', sm: '36px', md: '38px', lg: '48px' },
                  fontWeight: 900,
                  fontFamily: 'IranYekan, sans-serif',
                  lineHeight: 1,
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))',
                  m: 0,
                }}
              >
                {item.value}
              </Typography>

              <Typography
                component="p"
                variant="h3"
                sx={{
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: { xs: '16px', sm: '18px', md: '18px', lg: '22px' },
                  fontWeight: 700,
                  m: 0,
                }}
              >
                {item.value_p.fa}
              </Typography>
            </>
          )}
        </Box>

        <Box
          sx={{
            height: '1px',
            width: '40px',
            bgcolor: 'rgba(212, 175, 55, 0.5)',
            my: { xs: 1, sm: 2, md: 1, lg: 2 },
          }}
        />

        <Typography
          component="p"
          variant="subtitle1"
          sx={{
            color: '#F0F0F0',
            fontSize: { xs: '13px', sm: '14px', md: '12px', lg: '16px' },
            fontWeight: 500,
            opacity: 0.9,
            m: 0,
          }}
        >
          {item.title.fa}
        </Typography>
      </Box>
    </Box>
  );
};

function normalizeStatisticsDTO(res: any): StatisticsDTO | null {
  const data = res?.data ?? res;

  const activeWholesalers = Number(data?.activeWholesalers);
  const productsCount = Number(data?.productsCount);
  const wageAverage = Number(data?.wageAverage);

  if (!Number.isFinite(activeWholesalers) || activeWholesalers < 0) return null;
  if (!Number.isFinite(productsCount) || productsCount < 0) return null;
  if (!Number.isFinite(wageAverage) || wageAverage < 0) return null;

  return { activeWholesalers, productsCount, wageAverage };
}

const GalleriesStatistics: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('galleries', lang);

  const [stats, setStats] = useState<StatisticsDTO | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      setStatsLoading(true);
      try {
        const res = await getStatistics();

        if (controller.signal.aborted) return;

        const dto = normalizeStatisticsDTO(res);
        if (dto) setStats(dto);
      } finally {
        if (!controller.signal.aborted) setStatsLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  const numberFa = useMemo(() => new Intl.NumberFormat('fa-IR'), []);

  const dynamicReady = useMemo(() => {
    return (
      typeof stats?.activeWholesalers === 'number' &&
      Number.isFinite(stats.activeWholesalers) &&
      typeof stats?.productsCount === 'number' &&
      Number.isFinite(stats.productsCount) &&
      typeof stats?.wageAverage === 'number' &&
      Number.isFinite(stats.wageAverage)
    );
  }, [stats]);

  const itemsWithDynamicValues = useMemo(() => {
    return galleriesStatisticItems.map((item) => {
      if (!item.dynamicKey) return item;

      const raw = stats?.[item.dynamicKey];
      if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
        return { ...item, value: numberFa.format(raw) };
      }
      return item;
    });
  }, [stats, numberFa]);

  return (
    <Box
      component="section"
      aria-labelledby="stats-heading"
      sx={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 4, height: 24, bgcolor: '#159224', borderRadius: 1 }} />
        <Typography
          id="stats-heading"
          component="h2"
          variant="h4"
          sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
        >
          {t('statistics')}
        </Typography>
      </Box>

      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: { xs: 2, sm: 3 },
        }}
      >
        {itemsWithDynamicValues.map((item) => {
          const isDynamic = !!item.dynamicKey;

          return (
            <StatisticCard
              key={item.dynamicKey ?? item.title.en}
              item={item}
              loadingValue={isDynamic && statsLoading && !dynamicReady}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default GalleriesStatistics;

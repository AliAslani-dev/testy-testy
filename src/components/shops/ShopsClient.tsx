'use client';

import Image from 'next/image';
import { persianToEnglishNumber, tPD } from '@/utils';
import { getProviders } from '@/api/public/service';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import CustomTextField from '@/components/shared/custom-text-field';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import LocationCityRoundedIcon from '@mui/icons-material/LocationCityRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import {
  Box,
  Card,
  Chip,
  Stack,
  alpha,
  Skeleton,
  useTheme,
  Typography,
  ToggleButton,
  useMediaQuery,
  CardActionArea,
  ToggleButtonGroup,
} from '@mui/material';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

const TEHRAN_PROVINCE_NAME = 'تهران';

type ModifiedShopDTO = {
  bucketName: string;
  address: string;
  logo: string;
  province: string;
  city: string;
  showcase: string;
  domain: string;
};

type ShopFilterMode = 'moreSales' | 'tehran' | 'other';

const trim = (v?: string | null) => (v ?? '').trim();
function isHttpUrl(v: string) {
  return /^https?:\/\//i.test(v);
}
function toShopUrl(domain: string) {
  const p = trim(domain);
  if (!p) return '';
  if (isHttpUrl(p)) return p;
  return `http://zarhub.net/${p}`;
  // return `http://localhost:3000/${p}`;
}

function normalizeSearchText(v: string) {
  return persianToEnglishNumber(trim(v)).toLowerCase();
}

function LogoBadge({ src, title }: { src?: string | null; title: string }) {
  const s = trim(src);
  const [fit, setFit] = useState<'byWidth' | 'byHeight'>('byWidth');
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
    setFit('byWidth');
  }, [s]);

  if (!s || broken) {
    return (
      <Typography sx={{ fontWeight: 800, color: 'rgba(0,0,0,0.7)' }}>
        {title?.trim()?.[0] ?? '•'}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Image
        src={s}
        alt={`لوگوی ${title}`}
        width={46}
        height={46}
        sizes="46px"
        unoptimized
        onLoadingComplete={(img) => {
          const w = (img as HTMLImageElement).naturalWidth || 1;
          const h = (img as HTMLImageElement).naturalHeight || 1;
          setFit(w >= h ? 'byWidth' : 'byHeight');
        }}
        onError={() => setBroken(true)}
        style={{
          width: fit === 'byWidth' ? '100%' : 'auto',
          height: fit === 'byHeight' ? '100%' : 'auto',
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Box>
  );
}

function ShopCard({ row }: { row: ModifiedShopDTO }) {
  const theme = useTheme();
  const { lang } = useLang();
  const { t } = useText('shops', lang);

  const title = trim(row.bucketName) || t('without_title');
  const province = trim(row.province);
  const cityName = trim(row.city);
  const address = trim(row.address);
  const logo = trim(row.logo);
  const showcase = trim(row.showcase);
  const href = toShopUrl(row.domain);

  const [showcaseBroken, setShowcaseBroken] = useState(false);
  useEffect(() => setShowcaseBroken(false), [showcase]);

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 5,
        overflow: 'hidden',
        border: `1px solid ${alpha(theme.palette.common.black, 0.08)}`,
        bgcolor: '#fff',
        transition: 'transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          borderColor: alpha(theme.palette.common.black, 0.14),
          boxShadow: `0 18px 30px ${alpha(theme.palette.common.black, 0.12)}`,
        },
        '@media (hover: none)': {
          '&:hover': {
            transform: 'none',
            boxShadow: 'none',
            borderColor: alpha(theme.palette.common.black, 0.08),
          },
        },
      }}
    >
      <CardActionArea
        component={href ? 'a' : 'div'}
        href={href || undefined}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        sx={{ display: 'block' }}
        aria-label={href ? `${t('enter_to_wholesaler')} ${title}` : `${t('wholesaler')} ${title}`}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4 / 3',
            bgcolor: alpha(theme.palette.common.black, 0.03),
          }}
        >
          {showcase && !showcaseBroken ? (
            <Image
              src={showcase || '/images/Showcase.png'}
              alt={`${t('wholesaler_showcase')} ${title}`}
              fill
              sizes="(max-width:600px) 100vw, (max-width:1200px) 50vw, 366px"
              style={{ objectFit: 'cover' }}
              onError={() => setShowcaseBroken(true)}
              unoptimized
            />
          ) : null}

          <Box
            sx={{
              pointerEvents: 'none',
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.00) 35%, rgba(0,0,0,0.65) 100%)',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              top: 14,
              left: 14,
              width: 46,
              height: 46,
              borderRadius: 999,
              overflow: 'hidden',
              border: `1px solid ${alpha(theme.palette.common.white, 0.55)}`,
              bgcolor: alpha(theme.palette.common.white, 0.85),
              display: 'grid',
              placeItems: 'center',
              boxShadow: `0 10px 26px ${alpha(theme.palette.common.black, 0.25)}`,
            }}
          >
            <LogoBadge src={logo} title={title} />
          </Box>

          <Box
            sx={{
              position: 'absolute',
              left: 14,
              right: 14,
              bottom: 12,
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <Typography
              component="h3"
              sx={{
                fontWeight: 900,
                fontSize: { xs: 16, md: 18 },
                lineHeight: 1.25,
                textShadow: '0 0 2px rgba(0,0,0,0.8)',
                mb: 0.6,
              }}
              noWrap
              title={title}
            >
              {title}
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ rowGap: 0.8 }}>
              {province ? (
                <Chip
                  size="small"
                  label={province}
                  sx={{
                    bgcolor: alpha('#fff', 0.18),
                    color: '#fff',
                    border: `1px solid ${alpha('#fff', 0.22)}`,
                    fontWeight: 700,
                  }}
                />
              ) : null}

              {cityName ? (
                <Chip
                  size="small"
                  label={cityName}
                  sx={{
                    bgcolor: alpha('#fff', 0.14),
                    color: '#fff',
                    border: `1px solid ${alpha('#fff', 0.18)}`,
                    fontWeight: 700,
                  }}
                />
              ) : null}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ p: 2.2 }}>
          <Typography
            sx={{
              color: alpha(theme.palette.common.black, 0.72),
              fontSize: 13,
              lineHeight: 1.7,
              minHeight: 44,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
            title={address}
          >
            {address || '—'}
          </Typography>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mt: 1.4 }}
          >
            <Typography sx={{ fontSize: 12, color: alpha(theme.palette.common.black, 0.5) }}>
              {href ? t('click_for_see') : '—'}
            </Typography>

            {href ? (
              <Box
                sx={{
                  px: 1.2,
                  py: 0.6,
                  borderRadius: 999,
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: theme.palette.primary.main,
                  fontWeight: 800,
                  fontSize: 12,
                }}
              >
                {t('enter')}
              </Box>
            ) : null}
          </Stack>
        </Box>
      </CardActionArea>
    </Card>
  );
}

function SkeletonCard() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 5,
        overflow: 'hidden',
        border: '1px solid rgba(0,0,0,0.08)',
        bgcolor: '#fff',
      }}
    >
      <Skeleton variant="rectangular" height={220} />
      <Box sx={{ p: 2.2 }}>
        <Skeleton width="55%" />
        <Skeleton width="90%" />
        <Skeleton width="70%" />
      </Box>
    </Card>
  );
}

export default function ShopsClient() {
  const { lang } = useLang();
  const { t } = useText('shops', lang);
  const [bestRows, setBestRows] = useState<ModifiedShopDTO[]>([]);
  const [loadingBest, setLoadingBest] = useState(false);

  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<ShopFilterMode>('moreSales');

  const loadMoreTimerRef = useRef<number | null>(null);

  const theme = useTheme();

  const isXs = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'), { noSsr: true });

  const INITIAL = isXs ? 4 : isMdDown ? 6 : 9;
  const STEP = isXs ? 4 : isMdDown ? 6 : 9;

  const [visibleCount, setVisibleCount] = useState<number>(INITIAL);
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const aliveRef = useRef(true);

  const bestInFlightRef = useRef(false);
  const bestFetchedRef = useRef(false);

  const convertRawToDto = useCallback((rawList: any[]): ModifiedShopDTO[] => {
    return (rawList ?? []).map((row: any) => ({
      bucketName: row.bucketName,
      address: row.address,
      logo: row.logo,
      province: row.province,
      city: row.city,
      showcase: row.showcase,
      domain: row.domain,
    }));
  }, []);

  // Fetch best sellers only once
  useEffect(() => {
    aliveRef.current = true;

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
  }, [convertRawToDto]);

  // Reset visible count when filters or query change
  useEffect(() => {
    setVisibleCount(INITIAL);
    setLoadingMore(false);
    if (loadMoreTimerRef.current) {
      clearTimeout(loadMoreTimerRef.current);
      loadMoreTimerRef.current = null;
    }
  }, [INITIAL, filterMode, query]);

  const baseList = bestRows;
  const listLoading = loadingBest;

  const filteredShops = useMemo(() => {
    let base = baseList;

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
  }, [baseList, filterMode, query]);

  const hasMore = visibleCount < filteredShops.length;
  const visibleShops = useMemo(
    () => filteredShops.slice(0, visibleCount),
    [filteredShops, visibleCount],
  );

  const loadMore = useCallback(() => {
    if (listLoading || !hasMore) return;
    if (loadMoreTimerRef.current) return;

    setLoadingMore(true);
    loadMoreTimerRef.current = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(c + STEP, filteredShops.length));
      setLoadingMore(false);
      loadMoreTimerRef.current = null;
    }, 200);
  }, [STEP, hasMore, listLoading, filteredShops.length]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) loadMore();
      },
      { root: null, rootMargin: '300px 0px 600px 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  const initialSkeletons = useMemo(() => Array.from({ length: INITIAL }, (_, i) => i), [INITIAL]);
  const moreSkeletons = useMemo(
    () => Array.from({ length: Math.min(STEP, 6) }, (_, i) => i),
    [STEP],
  );

  const handleFilterChange = useCallback(
    (_: any, v: ShopFilterMode | null) => {
      if (!v) return;
      setFilterMode(v);
      setVisibleCount(INITIAL);
      if (loadMoreTimerRef.current) {
        clearTimeout(loadMoreTimerRef.current);
        loadMoreTimerRef.current = null;
      }
    },
    [INITIAL],
  );

  return (
    <Box
      component="main"
      aria-label="صفحه بنکداری‌ها"
      sx={{
        position: 'relative',
        width: {
          xs: 'calc(100% - 48px)',
          sm: 'calc(100% - 120px)',
          md: 'calc(100% - 240px)',
          lg: '100%',
        },
        paddingX: { xs: '24px', sm: '60px', md: '120px', lg: 0 },
        bgcolor: '#f2f3f6',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '18px',
        marginBottom: '100px',
        pb: { xs: 6, md: 8 },
      }}
    >
      <Box
        sx={{
          width: { xs: '100%', lg: '1100px' },
          mt: { xs: '26px', lg: '26px' },
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Typography
            component="h1"
            sx={{ fontWeight: 900, fontSize: { xs: 20, md: 26 }, color: 'rgb(93, 93, 93)' }}
          >
            {t('wholesalers')}
          </Typography>

          <Typography sx={{ fontSize: 12, color: 'rgba(0,0,0,0.55)' }}>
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

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <Box
            sx={{
              position: 'relative',
              width: { xs: '100%', sm: '100%', md: 'fit-content' },
              maxWidth: { xs: '100%', sm: '100%', md: '100%' },
              p: { xs: '10px', md: '6px' },
              borderRadius: { xs: 4, md: '999px' },
              overflow: 'hidden',
              border: '1px solid rgba(0,0,0,0.10)',
              bgcolor: 'rgba(255,255,255)',
              backdropFilter: 'blur(14px)',
              boxShadow: '0 18px 40px rgba(0,0,0,0.08)',
            }}
          >
            <ToggleButtonGroup
              exclusive
              value={filterMode}
              onChange={handleFilterChange}
              aria-label={t('wholesalers_filters')}
              sx={{
                width: '100%',
                display: { xs: 'grid', md: 'inline-flex' },
                gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'none' },
                gap: { xs: 0.5, sm: 1 },

                '& .MuiToggleButtonGroup-grouped': {
                  border: 0,
                  borderRadius: { xs: 3, md: '999px !important' },
                  m: 0,
                  minHeight: 40,
                },

                '& .MuiToggleButton-root, & .MuiToggleButton-root.Mui-disabled': {
                  border: '0 !important',
                },

                '& .MuiToggleButton-root': {
                  position: 'relative',
                  width: { xs: '100%', md: 'auto' },
                  justifyContent: 'center',
                  gap: 0.9,
                  px: { xs: 1.1, sm: 1.4, md: 2.0 },
                  py: { xs: 1.0, md: 0.9 },
                  fontWeight: 900,
                  fontSize: 13,
                  color: 'rgba(0,0,0,0.62)',
                  whiteSpace: 'nowrap',
                  transition: 'all 180ms ease',
                  '& svg': { fontSize: 18, opacity: 0.85 },
                  '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' },
                },

                '& .MuiToggleButton-root.Mui-selected': {
                  color: 'white',
                  bgcolor: 'transparent',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    borderRadius: { xs: 3, md: '999px' },
                    backgroundColor: MAIN_COLOR,
                    border: '1px solid rgba(203,175,113,0.45)',
                    zIndex: -1,
                  },
                  '& svg': { opacity: 1 },
                },
              }}
            >
              <ToggleButton value="moreSales">
                <WorkspacePremiumRoundedIcon />
                {t('wholesalers')}
              </ToggleButton>

              <ToggleButton value="tehran">
                <LocationCityRoundedIcon />
                {t('capital_wholesalers')}
              </ToggleButton>

              <ToggleButton value="other">
                <PublicRoundedIcon />
                {t('other_cities')}
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
          display: 'grid',
          gap: { xs: 2, md: 2.5 },
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
            lg: 'repeat(3, minmax(0, 1fr))',
          },
        }}
      >
        {listLoading
          ? initialSkeletons.map((i) => <SkeletonCard key={`init-${i}`} />)
          : visibleShops.map((row, idx) => (
              <ShopCard key={trim(row.domain) || trim(row.bucketName) || String(idx)} row={row} />
            ))}

        {!listLoading && loadingMore
          ? moreSkeletons.map((i) => <SkeletonCard key={`more-${i}`} />)
          : null}
      </Box>

      {!listLoading ? (
        <Box
          ref={sentinelRef}
          sx={{
            width: { xs: '100%', lg: '1100px' },
            height: 24,
          }}
        />
      ) : null}
    </Box>
  );
}

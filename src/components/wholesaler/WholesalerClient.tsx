'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box,
  Typography,
  Grid,
  Container,
  Avatar,
  Divider,
  Button,
  Stack,
  Skeleton,
} from '@mui/material';
import { tPD } from '@/utils';
import OrderDialog from './OrderDialog';
import ProductCard from './ProductCard';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import {
  ProviderDTO,
  FrameDTO,
  FrameCategoryDTO,
  FrameGenderCategoryDTO,
  FrameCaratDTO,
} from '@/api/public/dto';
import {
  getProviderFrames,
  getFrameCategories,
  getFrameGenderCategories,
  getFrameCarats,
} from '@/api/public/service';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';
import RegisterDialog from './register';

interface WholesalerClientProps {
  provider: ProviderDTO;
  domain: string;
}

const PAGE_SIZE = 8;

export default function WholesalerClient({ provider, domain }: WholesalerClientProps) {
  const { lang } = useLang();
  const { t } = useText('wholesaler', lang);

  // --- Data States ---
  const [frames, setFrames] = useState<FrameDTO[]>([]);
  const [categories, setCategories] = useState<FrameCategoryDTO[]>([]);
  const [genders, setGenders] = useState<FrameGenderCategoryDTO[]>([]);
  const [carats, setCarats] = useState<FrameCaratDTO[]>([]);

  // --- UI States ---
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isZarPlusRegisterDialogOpen, setIsZarPlusRegisterDialogOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isFakeLoading, setIsFakeLoading] = useState(false);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // --- Helper Functions ---
  const getCategoryName = (id: number | null) => categories.find((c) => c.id === id)?.faName || '';
  const getGenderName = (id: number | null) => genders.find((g) => g.id === id)?.faName || '';
  const getCaratName = (id: string | null) => carats.find((g) => g.value === id)?.amount || '';

  const handleOpenDialog = () => setIsDialogOpen(true);
  const handleCloseDialog = () => setIsDialogOpen(false);

  const handleOpenZarplusRegisterDialog = () => {
    setIsDialogOpen(false);
    setIsZarPlusRegisterDialogOpen(true);
  };

  // --- 1. Initial Data Fetching ---
  useEffect(() => {
    async function initFetch() {
      try {
        const [fRes, cRes, gRes, crRes] = await Promise.all([
          getProviderFrames(domain),
          getFrameCategories(),
          getFrameGenderCategories(),
          getFrameCarats(),
        ]);
        setFrames(fRes || []);
        setCategories(cRes || []);
        setGenders(gRes || []);
        setCarats(crRes || []);
      } catch (error) {
        console.error('Error fetching vitrine data:', error);
      } finally {
        setIsInitialLoading(false);
      }
    }
    initFetch();
  }, [domain]);

  // --- 2. Fake Lazy Loading Logic ---
  const loadMore = useCallback(() => {
    if (visibleCount < frames.length && !isFakeLoading && !isInitialLoading) {
      setIsFakeLoading(true);
      setTimeout(() => {
        setVisibleCount((prev) => prev + PAGE_SIZE);
        setIsFakeLoading(false);
      }, 600);
    }
  }, [visibleCount, frames.length, isFakeLoading, isInitialLoading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 },
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  // --- Reusable Skeleton Component ---
  const ProductSkeleton = () => (
    <Box
      sx={{
        borderRadius: 6,
        bgcolor: 'white',
        border: '1px solid #f0f0f0',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 5px 15px rgba(0,0,0,0.02)',
      }}
    >
      <Box sx={{ p: { xs: 1, md: 1.5 } }}>
        <Skeleton
          variant="rounded"
          sx={{ pt: '100%', width: '100%', borderRadius: 5, bgcolor: '#f8f8f8' }}
        />
      </Box>
      <Box sx={{ p: { xs: 1.5, md: 2.5 }, pt: 0, flexGrow: 1 }}>
        <Stack direction="row" spacing={0.5} sx={{ mb: 1.2 }}>
          <Skeleton variant="rounded" width={50} height={22} sx={{ borderRadius: 1.5 }} />
          <Skeleton variant="rounded" width={40} height={22} sx={{ borderRadius: 1.5 }} />
          <Box sx={{ flexGrow: 1 }} />
          <Skeleton variant="text" width={40} height={20} />
        </Stack>
        <Box sx={{ minHeight: { xs: '2.7rem', md: '3.15rem' } }}>
          <Skeleton variant="text" width="90%" height={25} />
          <Skeleton variant="text" width="60%" height={25} />
        </Box>
        <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid #f8f8f8' }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Skeleton variant="text" width={80} height={20} />
            <Skeleton variant="circular" width={15} height={15} />
          </Stack>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box dir="rtl" sx={{ bgcolor: '#f2f3f6', minHeight: '100vh', pb: 10 }}>
      {/* Hero Showcase Section */}
      <Box
        sx={{
          height: { xs: '320px', sm: '480px', md: '600px' },
          width: '100%',
          position: 'relative',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${provider.showcase})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          mb: { xs: -12, lg: -14 },
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 900,
            textAlign: 'center',
            fontSize: { xs: '2.2rem', sm: '3.5rem', md: '4.8rem' },
            textShadow: '0 4px 25px rgba(0,0,0,0.5)',
          }}
        >
          {provider.bucketName}
        </Typography>
      </Box>

      <Container maxWidth="lg">
        {/* Wholesaler Information Card */}
        <Box
          sx={{
            bgcolor: 'white',
            borderRadius: 8,
            p: { xs: 3, md: 6 },
            boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'flex-start',
            gap: { xs: 4, md: 6 },
          }}
        >
          <Avatar
            src={provider.logo}
            sx={{
              width: { xs: 120, md: 180 },
              height: { xs: 120, md: 180 },
              border: '8px solid #fff',
              boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
              alignSelf: { xs: 'center', md: 'flex-start' },
            }}
          />
          <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'right' } }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                color: '#1a1a1a',
                fontSize: { xs: '1.8rem', md: '2.8rem' },
                mb: 1,
              }}
            >
              {provider.bucketName}
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: '#b8860b',
                fontWeight: 600,
                fontSize: { xs: '1.1rem', md: '1.4rem' },
                mb: 2.5,
              }}
            >
              {t('management')}: {provider.fullName}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#555',
                lineHeight: 1.8,
                mb: 3,
                textAlign: 'justify',
                fontSize: { xs: '0.9rem', md: '1.05rem' },
              }}
            >
              {provider.description}
            </Typography>
            <Typography variant="body2" sx={{ color: '#888', fontWeight: 500 }}>
              📍 {provider.address}
            </Typography>
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: 'none', md: 'block' }, opacity: 0.5 }}
          />
          <Stack
            direction="column"
            alignItems="center"
            spacing={4}
            sx={{ minWidth: { md: '240px' }, width: { xs: '100%', md: 'auto' } }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant="caption"
                sx={{ color: '#aaa', fontWeight: 700, display: 'block', mb: 0.5 }}
              >
                {t('call_serller')}
              </Typography>
              <Typography
                variant="h5"
                sx={{ dir: 'ltr', fontWeight: 900, color: '#b8860b', letterSpacing: 1.5 }}
              >
                {tPD(provider.sellerMobile)}
              </Typography>
            </Box>
            <Button
              variant="contained"
              fullWidth
              startIcon={<PersonAddAlt1Icon sx={{ ml: 1, mr: 0 }} />}
              onClick={handleOpenDialog}
              sx={{
                bgcolor: '#b8860b',
                color: 'white',
                borderRadius: '16px',
                py: 2,
                fontWeight: 800,
                fontSize: '1.05rem',
                boxShadow: '0 10px 25px rgba(184, 134, 11, 0.25)',
                '&:hover': { bgcolor: '#9a6e08', transform: 'translateY(-2px)' },
                transition: 'all 0.3s',
              }}
            >
              {t('follow_for_buy')}
            </Button>
          </Stack>
        </Box>

        {/* Product Showcase Section */}
        {(isInitialLoading || frames.length > 0) && (
          <Box sx={{ mt: 15 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '1.4rem', md: '2rem' },
                mb: 6,
                textAlign: 'center',
              }}
            >
              {t('products_vitrin')}
            </Typography>

            <Grid container spacing={{ xs: 2, md: 4 }}>
              {isInitialLoading ? (
                // Initial Load: Show 4 Skeletons
                Array.from(new Array(4)).map((_, i) => (
                  <Grid key={`init-skel-${i}`} size={{ xs: 6, sm: 6, md: 3 }}>
                    <ProductSkeleton />
                  </Grid>
                ))
              ) : (
                <>
                  {/* Real Frames */}
                  {frames.slice(0, visibleCount).map((frame, index) => (
                    <Grid key={index} size={{ xs: 6, sm: 6, md: 3 }}>
                      <ProductCard
                        frame={frame}
                        categoryName={getCategoryName(frame.category)}
                        genderName={getGenderName(frame.genderCategory)}
                        caratName={getCaratName(frame.carat)}
                        onClick={handleOpenDialog}
                      />
                    </Grid>
                  ))}

                  {/* Fake Lazy Loading Skeletons */}
                  {isFakeLoading &&
                    Array.from(new Array(4)).map((_, index) => (
                      <Grid key={`lazy-skel-${index}`} size={{ xs: 6, sm: 6, md: 3 }}>
                        <ProductSkeleton />
                      </Grid>
                    ))}
                </>
              )}
            </Grid>

            {/* Intersection Sentinel */}
            {!isInitialLoading && <Box ref={loaderRef} sx={{ height: '50px', mt: 4 }} />}
          </Box>
        )}
      </Container>

      <OrderDialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        handleOpenZarplusRegisterDialog={handleOpenZarplusRegisterDialog}
        wholesalerId={provider.id}
      />
      <RegisterDialog
        open={isZarPlusRegisterDialogOpen}
        onClose={() => setIsZarPlusRegisterDialogOpen(false)}
        wholesalerId={provider.id}
      />
    </Box>
  );
}

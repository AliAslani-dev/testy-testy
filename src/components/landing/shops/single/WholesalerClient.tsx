// components/landing/shops/single/WholesalerClient.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Box, Container } from '@mui/material';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';
import { WholesalerClientProps } from './types';
import { mainContainerStyles } from './styles';
import { useWholesalerData } from './hooks/useWholesalerData';
import HeroSection from './components/HeroSection';
import WholesalerInfo from './components/WholesalerInfo';
import ProductGrid from './components/ProductGrid';
import OrderDialog from '@/components/tags/OrderDialog';
import RegisterDialog from '@/components/wholesaler/register';

export default function WholesalerClient({ provider, domain, initialData }: WholesalerClientProps) {
  const { lang } = useLang();
  const { t } = useText('wholesaler', lang);

  // State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isZarPlusRegisterDialogOpen, setIsZarPlusRegisterDialogOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Data - با دیتای اولیه از سرور
  const { data, isInitialLoading, visibleCount, isFakeLoading, loadMore } =
    useWholesalerData(domain, initialData);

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

  // Handlers
  const handleOpenDialog = () => setIsDialogOpen(true);
  const handleCloseDialog = () => setIsDialogOpen(false);
  const handleOpenZarplusRegisterDialog = () => {
    setIsDialogOpen(false);
    setIsZarPlusRegisterDialogOpen(true);
  };

  return (
    <Box dir="rtl" sx={mainContainerStyles}>
      {/* Hero Section */}
      <HeroSection showcase={provider.showcase} bucketName={provider.bucketName} />

      <Container maxWidth="lg">
        {/* Wholesaler Information */}
        <WholesalerInfo provider={provider} onFollowClick={handleOpenDialog} t={t} />

        {/* Product Grid */}
        <ProductGrid
          data={data}
          isInitialLoading={isInitialLoading}
          visibleCount={visibleCount}
          isFakeLoading={isFakeLoading}
          sentinelRef={sentinelRef}
          onProductClick={handleOpenDialog}
          t={t}
        />
      </Container>

      {/* Dialogs */}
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
'use client';

import Image from 'next/image';
import { Box, Card, Chip, Stack, Typography, CardActionArea } from '@mui/material';
import { useState, useEffect } from 'react';
import useText from '@/hooks/useText';
import { useLang } from '@/hooks/LanContext';
import { ModifiedShopDTO } from '../types';
import { trim, toShopUrl } from '../utils';
import LogoBadge from './LogoBadge';
import {
  shopCardStyles,
  shopCardActionAreaStyles,
  shopCardImageContainerStyles,
  shopCardImageOverlayStyles,
  shopCardLogoBoxStyles,
  shopCardInfoBoxStyles,
  shopCardTitleStyles,
  shopCardChipStyles,
  shopCardAddressStyles,
  shopCardFooterStyles,
  shopCardClickTextStyles,
  shopCardEnterBadgeStyles,
} from '../styles';

interface ShopCardProps {
  row: ModifiedShopDTO;
}

export default function ShopCard({ row }: ShopCardProps) {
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
    <Card elevation={0} sx={shopCardStyles}>
      <CardActionArea
        component={href ? 'a' : 'div'}
        href={href || undefined}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        sx={shopCardActionAreaStyles}
        aria-label={href ? `${t('enter_to_wholesaler')} ${title}` : `${t('wholesaler')} ${title}`}
      >
        <Box sx={shopCardImageContainerStyles}>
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

          <Box sx={shopCardImageOverlayStyles} />

          <Box sx={shopCardLogoBoxStyles}>
            <LogoBadge src={logo} title={title} />
          </Box>

          <Box sx={shopCardInfoBoxStyles}>
            <Typography component="h3" sx={shopCardTitleStyles} noWrap title={title}>
              {title}
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ rowGap: 0.8 }}>
              {province ? (
                <Chip size="small" label={province} sx={shopCardChipStyles('primary')} />
              ) : null}

              {cityName ? (
                <Chip size="small" label={cityName} sx={shopCardChipStyles('secondary')} />
              ) : null}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ p: 2.2 }}>
          <Typography sx={shopCardAddressStyles} title={address}>
            {address || '—'}
          </Typography>

          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={shopCardFooterStyles}>
            <Typography sx={shopCardClickTextStyles}>
              {href ? t('click_for_see') : '—'}
            </Typography>

            {href ? (
              <Box sx={shopCardEnterBadgeStyles}>
                {t('enter')}
              </Box>
            ) : null}
          </Stack>
        </Box>
      </CardActionArea>
    </Card>
  );
}
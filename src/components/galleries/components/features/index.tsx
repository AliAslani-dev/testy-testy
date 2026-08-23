'use client';
import useText from '@/hooks/useText';
import { FunctionComponent } from 'react';
import { Box, Divider, Typography } from '@mui/material';
import {
  GalleriesFeature,
  galleriesFeaturesList1,
  galleriesFeaturesList2,
} from '../../../landing/galleries/data';
import { useLang } from '@/hooks/LanContext';

const rowItemsCreator = (items: GalleriesFeature[]) => {
  return (
    <Box
      component="ul"
      sx={{
        width: '100%',
        display: 'flex',
        gap: '20px',
        flexDirection: { xs: 'column', sm: 'column', md: 'row', lg: 'row' },
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {items.map((item) => (
        <Box
          component="li"
          key={item.title.fa}
          sx={{
            position: 'relative',
            width: { xs: 'calc(100% - 40px)', sm: 'calc(100% - 40px)', md: '50%', lg: '50%' },
            borderRadius: '20px',
            padding: '20px',
            bgcolor: 'white',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': { transform: 'scale(1.02)' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: '20px' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: item.bgColor,
                borderRadius: 4,
                width: 50,
                height: 50,
                minWidth: 50,
                minHeight: 50,
              }}
            >
              <item.icon sx={{ color: item.iconColor, height: '24px', width: '24px' }} size={18} />
            </Box>

            <Typography
              component="h3"
              variant="h5"
              sx={{
                color: 'rgb(47, 47, 47)',
                fontSize: { xs: '16px', sm: '16px', md: '16px', lg: '18px' },
                fontWeight: 600,
              }}
            >
              {item.title.fa}
            </Typography>
          </Box>

          <Divider
            sx={{
              border: '1px solid rgb(240, 240, 240)',
              marginX: '4px',
              marginTop: '8px',
              marginBottom: '4px',
            }}
          />

          <Typography
            component="p"
            variant="body1"
            sx={{
              fontSize: { xs: '14px', sm: '14px', md: '14px', lg: '16px' },
              color: 'rgb(101, 101, 101)',
              m: 0,
              whiteSpace: 'pre-line',
              lineHeight: 1.8,
            }}
          >
            {item.description.fa}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

const galleriesFeatures: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('galleries', lang);

  return (
    <Box
      component="section"
      aria-labelledby="features-heading"
      sx={{ position: 'relative', width: '100%' }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 4, height: 24, bgcolor: '#159224', borderRadius: 1 }} />
          <Typography
            id="features-heading"
            component="h2"
            variant="h4"
            sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
          >
            {t('features')}
          </Typography>
        </Box>

        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {rowItemsCreator(galleriesFeaturesList1)}
          {rowItemsCreator(galleriesFeaturesList2)}
        </Box>
      </Box>
    </Box>
  );
};

export default galleriesFeatures;

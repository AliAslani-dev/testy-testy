// shops/styles.ts
import { alpha, SxProps, Theme } from '@mui/material';
import { MAIN_COLOR } from '@/constants';

// ============ استایل‌های کانتینر اصلی ============
export const mainContainerStyles: SxProps<Theme> = {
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
};

export const contentContainerStyles: SxProps<Theme> = {
  width: { xs: '100%', lg: '1100px' },
  mt: { xs: '26px', lg: '26px' },
  display: 'flex',
  flexDirection: 'column',
  gap: 3,
};

export const titleStyles: SxProps<Theme> = {
  fontWeight: 900,
  fontSize: { xs: 20, md: 26 },
  color: 'rgb(93, 93, 93)',
};

export const resultsStyles: SxProps<Theme> = {
  fontSize: 12,
  color: 'rgba(0,0,0,0.55)',
};

// ============ استایل‌های فیلتر ============
export const filterContainerStyles: SxProps<Theme> = {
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
};

export const toggleButtonGroupStyles: SxProps<Theme> = {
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
};

// ============ استایل‌های گرید ============
export const gridContainerStyles: SxProps<Theme> = {
  width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
  display: 'grid',
  gap: { xs: 2, md: 2.5 },
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(3, minmax(0, 1fr))',
    lg: 'repeat(3, minmax(0, 1fr))',
  },
};

export const sentinelStyles: SxProps<Theme> = {
  width: { xs: '100%', lg: '1100px' },
  height: 24,
};

// ============ استایل‌های ShopCard ============
export const shopCardStyles: SxProps<Theme> = {
  borderRadius: 5,
  overflow: 'hidden',
  border: `1px solid ${alpha('#000', 0.08)}`,
  bgcolor: '#fff',
  transition: 'transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    borderColor: alpha('#000', 0.14),
    boxShadow: `0 18px 30px ${alpha('#000', 0.12)}`,
  },
  '@media (hover: none)': {
    '&:hover': {
      transform: 'none',
      boxShadow: 'none',
      borderColor: alpha('#000', 0.08),
    },
  },
};

export const shopCardActionAreaStyles: SxProps<Theme> = {
  display: 'block',
};

export const shopCardImageContainerStyles: SxProps<Theme> = {
  position: 'relative',
  width: '100%',
  aspectRatio: '4 / 3',
  bgcolor: alpha('#000', 0.03),
};

export const shopCardImageOverlayStyles: SxProps<Theme> = {
  pointerEvents: 'none',
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(180deg, rgba(0,0,0,0.00) 35%, rgba(0,0,0,0.65) 100%)',
};

export const shopCardLogoBoxStyles: SxProps<Theme> = {
  position: 'absolute',
  top: 14,
  left: 14,
  width: 46,
  height: 46,
  borderRadius: 999,
  overflow: 'hidden',
  border: `1px solid ${alpha('#fff', 0.55)}`,
  bgcolor: alpha('#fff', 0.85),
  display: 'grid',
  placeItems: 'center',
  boxShadow: `0 10px 26px ${alpha('#000', 0.25)}`,
};

export const shopCardInfoBoxStyles: SxProps<Theme> = {
  position: 'absolute',
  left: 14,
  right: 14,
  bottom: 12,
  color: '#fff',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};

export const shopCardTitleStyles: SxProps<Theme> = {
  fontWeight: 900,
  fontSize: { xs: 16, md: 18 },
  lineHeight: 1.25,
  textShadow: '0 0 2px rgba(0,0,0,0.8)',
  mb: 0.6,
};

export const shopCardChipStyles = (color: string): SxProps<Theme> => ({
  bgcolor: alpha('#fff', color === 'primary' ? 0.18 : 0.14),
  color: '#fff',
  border: `1px solid ${alpha('#fff', color === 'primary' ? 0.22 : 0.18)}`,
  fontWeight: 700,
});

export const shopCardAddressStyles: SxProps<Theme> = {
  color: alpha('#000', 0.72),
  fontSize: 13,
  lineHeight: 1.7,
  minHeight: 44,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
};

export const shopCardFooterStyles: SxProps<Theme> = {
  mt: 1.4,
};

export const shopCardClickTextStyles: SxProps<Theme> = {
  fontSize: 12,
  color: alpha('#000', 0.5),
};

export const shopCardEnterBadgeStyles: SxProps<Theme> = {
  px: 1.2,
  py: 0.6,
  borderRadius: 999,
  bgcolor: alpha(MAIN_COLOR, 0.08),
  color: MAIN_COLOR,
  fontWeight: 800,
  fontSize: 12,
};

// ============ استایل‌های LogoBadge ============
export const logoBadgeContainerStyles: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export const logoBadgeFallbackStyles: SxProps<Theme> = {
  fontWeight: 800,
  color: 'rgba(0,0,0,0.7)',
};

// ============ استایل‌های SkeletonCard ============
export const skeletonCardStyles: SxProps<Theme> = {
  borderRadius: 5,
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.08)',
  bgcolor: '#fff',
};

export const skeletonContentStyles: SxProps<Theme> = {
  p: 2.2,
};
// wholesaler/styles.ts
import { SxProps, Theme } from '@mui/material';

// ============ استایل‌های کانتینر اصلی ============
export const mainContainerStyles: SxProps<Theme> = {
  bgcolor: '#f2f3f6',
  minHeight: '100vh',
  pb: 10,
};

// ============ استایل‌های Hero ============
export const heroContainerStyles = (showcase: string): SxProps<Theme> => ({
  height: { xs: '320px', sm: '480px', md: '600px' },
  width: '100%',
  position: 'relative',
  backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${showcase})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  mb: { xs: -12, lg: -14 },
});

export const heroTitleStyles: SxProps<Theme> = {
  fontWeight: 900,
  textAlign: 'center',
  fontSize: { xs: '2.2rem', sm: '3.5rem', md: '4.8rem' },
  textShadow: '0 4px 25px rgba(0,0,0,0.5)',
};

// ============ استایل‌های Wholesaler Info ============
export const infoCardStyles: SxProps<Theme> = {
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
};

export const avatarStyles: SxProps<Theme> = {
  width: { xs: 120, md: 180 },
  height: { xs: 120, md: 180 },
  border: '8px solid #fff',
  boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
  alignSelf: { xs: 'center', md: 'flex-start' },
};

export const infoContentStyles: SxProps<Theme> = {
  flex: 1,
  textAlign: { xs: 'center', md: 'right' },
};

export const infoNameStyles: SxProps<Theme> = {
  fontWeight: 900,
  color: '#1a1a1a',
  fontSize: { xs: '1.8rem', md: '2.8rem' },
  mb: 1,
};

export const infoManagementStyles: SxProps<Theme> = {
  color: '#b8860b',
  fontWeight: 600,
  fontSize: { xs: '1.1rem', md: '1.4rem' },
  mb: 2.5,
};

export const infoDescriptionStyles: SxProps<Theme> = {
  color: '#555',
  lineHeight: 1.8,
  mb: 3,
  textAlign: 'justify',
  fontSize: { xs: '0.9rem', md: '1.05rem' },
};

export const infoAddressStyles: SxProps<Theme> = {
  color: '#888',
  fontWeight: 500,
};

export const infoDividerStyles: SxProps<Theme> = {
  display: { xs: 'none', md: 'block' },
  opacity: 0.5,
};

export const infoActionStackStyles: SxProps<Theme> = {
  minWidth: { md: '240px' },
  width: { xs: '100%', md: 'auto' },
};

export const callSellerLabelStyles: SxProps<Theme> = {
  color: '#aaa',
  fontWeight: 700,
  display: 'block',
  mb: 0.5,
};

export const callSellerPhoneStyles: SxProps<Theme> = {
  dir: 'ltr',
  fontWeight: 900,
  color: '#b8860b',
  letterSpacing: 1.5,
};

export const followButtonStyles: SxProps<Theme> = {
  bgcolor: '#b8860b',
  color: 'white',
  borderRadius: '16px',
  py: 2,
  fontWeight: 800,
  fontSize: '1.05rem',
  boxShadow: '0 10px 25px rgba(184, 134, 11, 0.25)',
  '&:hover': {
    bgcolor: '#9a6e08',
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.3s',
};

// ============ استایل‌های Product ============
export const productSectionStyles: SxProps<Theme> = {
  mt: 15,
};

export const productTitleStyles: SxProps<Theme> = {
  fontWeight: 900,
  fontSize: { xs: '1.4rem', md: '2rem' },
  mb: 6,
  textAlign: 'center',
};

export const productSkeletonContainerStyles: SxProps<Theme> = {
  borderRadius: 6,
  bgcolor: 'white',
  border: '1px solid #f0f0f0',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '0 5px 15px rgba(0,0,0,0.02)',
};

export const productSkeletonImageStyles: SxProps<Theme> = {
  p: { xs: 1, md: 1.5 },
};

export const productSkeletonContentStyles: SxProps<Theme> = {
  p: { xs: 1.5, md: 2.5 },
  pt: 0,
  flexGrow: 1,
};

export const productSkeletonChipStyles: SxProps<Theme> = {
  borderRadius: 1.5,
};

export const productSkeletonDividerStyles: SxProps<Theme> = {
  mt: 2,
  pt: 1.5,
  borderTop: '1px solid #f8f8f8',
};

// ============ استایل‌های Sentinel ============
export const sentinelStyles: SxProps<Theme> = {
  height: '50px',
  mt: 4,
};
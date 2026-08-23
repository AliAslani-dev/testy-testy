// wholesaler/components/ProductCard/styles.ts
import { SxProps, Theme } from '@mui/material';

// ============ استایل‌های Card ============
export const productCardStyles = (hovered: boolean, isMounted: boolean): SxProps<Theme> => ({
  borderRadius: { xs: 6, md: 8 },
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  bgcolor: 'white',
  boxShadow: hovered ? '0 20px 45px rgba(0,0,0,0.08)' : '0 5px 15px rgba(0,0,0,0.02)',
  cursor: 'pointer',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid #f0f0f0',
  opacity: isMounted ? 1 : 0,
});

// ============ استایل‌های Image ============
export const productCardImageWrapperStyles: SxProps<Theme> = {
  p: { xs: 1, md: 1.5 },
};

export const productCardImageBoxStyles: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  pt: '100%',
  borderRadius: { xs: 5, md: 6 },
  bgcolor: '#f8f8f8',
};

export const productCardMainImageStyles = (
  hovered: boolean,
  hasSecondImage: boolean,
  isDesktop: boolean
): SxProps<Theme> => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.8s ease, opacity 0.5s ease-in-out',
  opacity: hovered && hasSecondImage && isDesktop ? 0 : 1,
  transform: hovered ? 'scale(1.06)' : 'scale(1)',
});

export const productCardHoverImageStyles = (hovered: boolean): SxProps<Theme> => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'opacity 0.5s ease-in-out, transform 0.8s ease',
  opacity: hovered ? 1 : 0,
  transform: hovered ? 'scale(1.06)' : 'scale(1)',
});

// ============ استایل‌های Content ============
export const productCardContentStyles: SxProps<Theme> = {
  pb: { xs: 1, md: 2.5 },
  pt: 0.25,
  flexGrow: 1,
  textAlign: 'right',
};

export const productCardChipStackStyles: SxProps<Theme> = {
  mb: 1.2,
  flexWrap: 'wrap',
  gap: '4px',
};

export const productCardCategoryChipStyles: SxProps<Theme> = {
  bgcolor: '#fff9e6',
  color: '#b8860b',
  fontWeight: 900,
  fontSize: '0.65rem',
  height: '22px',
};

export const productCardGenderChipStyles: SxProps<Theme> = {
  bgcolor: '#f5f5f5',
  color: '#777',
  fontWeight: 700,
  fontSize: '0.65rem',
  height: '22px',
};

export const productCardCaratStyles: SxProps<Theme> = {
  color: '#b8860b',
  fontWeight: 900,
  alignSelf: 'center',
  ml: 'auto !important',
  fontSize: { xs: '.6rem', md: '.7rem' },
};

export const productCardModelStyles: SxProps<Theme> = {
  fontWeight: 800,
  fontSize: { xs: '0.9rem', md: '1.05rem' },
  color: '#222',
  lineHeight: 1.5,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  minHeight: { xs: '2.7rem', md: '3.15rem' },
};

// ============ استایل‌های Footer ============
export const productCardFooterStyles = (hovered: boolean): SxProps<Theme> => ({
  mt: 0.5,
  pt: 1,
  borderTop: '1px solid #f8f8f8',
  color: '#b8860b',
  opacity: hovered ? 1 : 0.8,
});

export const productCardViewTextStyles: SxProps<Theme> = {
  fontWeight: 900,
  fontSize: { xs: '0.75rem', md: '0.85rem' },
};

export const productCardChevronStyles = (hovered: boolean): SxProps<Theme> => ({
  fontSize: '1.2rem',
  transition: '0.3s',
  transform: hovered ? 'translateX(-4px)' : 'none',
});
import { alpha, Box, Button, Chip, SxProps, Theme, Typography } from '@mui/material';
import { SECONDARY_COLOR } from '@/constants';

// استایل کانتینر اصلی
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
  gap: '60px',
  marginBottom: '40px',
};

// استایل بخش معرفی
export const introSectionStyles: SxProps<Theme> = {
  position: 'relative',
  width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
  display: 'flex',
  flexDirection: 'column',
  gap: '30px',
  marginTop: '26px',
};

// استایل wrapper هدر
export const headerWrapperStyles: SxProps<Theme> = {
  position: 'relative',
  width: '100%',
  borderRadius: '20px',
};

// استایل هدر
export const headerStyles: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  paddingY: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  justifyContent: 'center',
};

// استایل کانتینر تایتل‌ها
export const titlesContainerStyles: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: { xs: '14px', sm: '6px' },
};

// استایل تایتل اصلی (h1)
export const mainTitleStyles: SxProps<Theme> = {
  fontSize: { xs: '34px', sm: '38px', md: '46px' },
  fontWeight: 800,
  background: `linear-gradient(45deg, ${SECONDARY_COLOR} 30%, ${SECONDARY_COLOR} 90%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textAlign: 'center',
  mb: 2,
  filter: 'drop-shadow(0px 2px 4px rgba(166, 124, 0, 0.2))',
};

// استایل تایتل موبایل (h2)
export const mobileTitleStyles: SxProps<Theme> = {
  display: { xs: 'block', sm: 'none' },
  fontSize: '24px',
  fontWeight: 800,
  color: '#2A2A2A',
  whiteSpace: 'pre-line',
  lineHeight: 1.6,
  textAlign: 'center',
  letterSpacing: '-0.5px',
};

// استایل تایتل دسکتاپ و تبلت (h2)
export const desktopTitleStyles: SxProps<Theme> = {
  display: { xs: 'none', sm: 'block' },
  fontSize: { xs: '28px', md: '30px' },
  fontWeight: 800,
  color: '#2A2A2A',
  whiteSpace: 'pre-line',
  lineHeight: 1.6,
  textAlign: 'center',
  letterSpacing: '-0.5px',
};

// استایل کانتینر چیپ‌ها
export const chipsContainerStyles: SxProps<Theme> = {
  display: { xs: 'flex' },
  flexDirection: 'column',
  alignItems: 'center',
  gap: 1.5,
  width: '100%',
};

// استایل هر چیپ
export const chipStyles: SxProps<Theme> = {
  width: '100%',
  maxWidth: { xs: '100%', sm: 620, md: 680 },
  height: 'auto',
  py: 0.75,
  px: 1,
  borderRadius: '14px',
  bgcolor: alpha(SECONDARY_COLOR, 0.16),
  border: '1px solid rgba(42, 84, 47, 0.2)',
  color: '#3F2E00',
  '& .MuiChip-label': {
    whiteSpace: 'normal',
    textAlign: 'center',
    py: 0.5,
    fontFamily: 'IranYekan',
    fontSize: { xs: '13px', md: '15px' },
    fontWeight: 700,
    lineHeight: 1.8,
  },
};

// استایل کانتینر دکمه‌ها
export const buttonsContainerStyles: SxProps<Theme> = {
  display: 'flex',
  flexDirection: { xs: 'column', md: 'row' },
  justifyContent: 'center',
  alignItems: 'center',
  gap: 2,
  width: '100%',
  mt: 1,
  flexWrap: 'wrap',
};

// استایل دکمه ثبت‌نام
export const signupButtonStyles: SxProps<Theme> = {
  background: SECONDARY_COLOR,
  color: 'white',
  padding: '12px 32px',
  borderRadius: '12px',
  border: `2px solid ${SECONDARY_COLOR}`,
  width: { xs: '100%', md: 'auto' },
  minWidth: '160px',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': { transform: 'scale(1.02)' },
};

// استایل دکمه پشتیبانی
export const supportButtonStyles: SxProps<Theme> = {
  padding: '12px 32px',
  borderRadius: '12px',
  transition: 'transform 0.3s ease-in-out',
  width: { xs: '100%', md: 'auto' },
  minWidth: '160px',
  bgcolor: 'transparent',
  border: `2px solid ${SECONDARY_COLOR}`,
  color: SECONDARY_COLOR,
  '&:hover': {
    transform: 'scale(1.02)',
  },
  '& .MuiButton-startIcon': {
    marginRight: { xs: 0, sm: '-4px' },
    marginLeft: { xs: 1, sm: 1 },
  },
};

// استایل بخش‌های عمومی (ویژگی‌ها، آمار، سوالات، ثبت‌نام)
export const sectionStyles: SxProps<Theme> = {
  width: { xs: '100%', lg: '1100px' },
};

// استایل بخش ثبت‌نام با ref
export const signupSectionStyles: SxProps<Theme> = {
  width: { xs: '100%', lg: '1100px' },
  scrollMarginTop: { xs: 90, lg: 120 },
  paddingBottom: { xs: 0, lg: '70px' },
};
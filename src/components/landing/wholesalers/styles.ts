import { alpha } from '@mui/material';
import { MAIN_COLOR } from '@/constants';

// ===== Main Container =====
export const containerStyles = {
  main: {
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
  },
};

// ===== Section Widths =====
export const sectionStyles = {
  wide: {
    width: { xs: '100%', lg: '1100px' },
  },
};

export const signupSectionStyles = {
  width: { xs: '100%', lg: '1100px' },
  scrollMarginTop: { xs: 90, lg: 120 },
};

// ===== Hero Section =====
export const heroStyles = {
  container: {
    position: 'relative',
    width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    marginTop: '26px',
  },
  wrapper: {
    position: 'relative',
    width: '100%',
    borderRadius: '20px',
  },
  header: {
    width: '100%',
    height: '100%',
    paddingY: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
    justifyContent: 'center',
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: { xs: '14px', sm: '6px' },
  },
};

// ===== Titles =====
export const mainTitleStyles = {
  fontSize: { xs: '34px', sm: '38px', md: '46px' },
  fontWeight: 800,
  background: `linear-gradient(45deg, ${MAIN_COLOR} 30%, ${MAIN_COLOR} 90%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textAlign: 'center',
  mb: 2,
  filter: 'drop-shadow(0px 2px 4px rgba(166, 124, 0, 0.2))',
};

export const mobileTitleStyles = {
  display: { xs: 'block', sm: 'none' },
  fontSize: '24px',
  fontWeight: 800,
  color: '#2A2A2A',
  whiteSpace: 'pre-line',
  lineHeight: 1.6,
  textAlign: 'center',
  letterSpacing: '-0.5px',
};

export const tabletTitleStyles = {
  display: { xs: 'none', sm: 'block' },
  fontSize: { xs: '28px', md: '30px' },
  fontWeight: 800,
  color: '#2A2A2A',
  whiteSpace: 'pre-line',
  lineHeight: 1.6,
  textAlign: 'center',
  letterSpacing: '-0.5px',
};

// ===== Chips =====
export const chipContainerStyles = {
  display: { xs: 'flex' },
  flexDirection: 'column',
  alignItems: 'center',
  gap: 1.5,
  width: '100%',
};

export const chipStyles = {
  width: '100%',
  maxWidth: { xs: '100%', sm: 620, md: 680 },
  height: 'auto',
  py: 0.75,
  px: 1,
  borderRadius: '14px',
  bgcolor: alpha('#D4AF37', 0.12),
  border: '1px solid rgba(212, 175, 55, 0.35)',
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

// ===== Buttons =====
export const buttonGroupStyles = {
  display: 'flex',
  flexDirection: { xs: 'column', md: 'row' },
  justifyContent: 'center',
  alignItems: 'center',
  gap: 2,
  width: '100%',
  mt: 1,
  flexWrap: 'wrap',
};

export const primaryButtonStyles = {
  background: MAIN_COLOR,
  color: 'white',
  padding: '12px 32px',
  borderRadius: '12px',
  border: `2px solid ${MAIN_COLOR}`,
  width: { xs: '100%', md: 'auto' },
  minWidth: '160px',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': { transform: 'scale(1.02)' },
};

export const secondaryButtonStyles = {
  padding: '12px 32px',
  borderRadius: '12px',
  transition: 'transform 0.3s ease-in-out',
  width: { xs: '100%', md: 'auto' },
  minWidth: '160px',
  bgcolor: 'transparent',
  border: `2px solid ${MAIN_COLOR}`,
  color: MAIN_COLOR,
  '&:hover': { transform: 'scale(1.02)' },
};

export const supportButtonStyles = {
  padding: '12px 32px',
  borderRadius: '12px',
  transition: 'transform 0.3s ease-in-out',
  width: { xs: '100%', md: 'auto' },
  minWidth: '160px',
  bgcolor: 'transparent',
  border: `2px solid ${MAIN_COLOR}`,
  color: MAIN_COLOR,
  '&:hover': { transform: 'scale(1.02)' },
  '& .MuiButton-startIcon': {
    marginRight: { xs: 0, sm: '-4px' },
    marginLeft: { xs: 1, sm: 1 },
  },
};

// ===== CTA Section =====
export const ctaStyles = {
  container: {
    width: { xs: '100%', lg: '1100px' },
    display: 'flex',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: MAIN_COLOR,
    color: 'white',
    padding: '10px 20px',
    borderRadius: '8px',
    width: 'fit-content',
    transition: 'transform 0.3s ease-in-out',
    '&:hover': { transform: 'scale(1.02)' },
  },
  buttonText: {
    fontSize: '16px',
  },
};
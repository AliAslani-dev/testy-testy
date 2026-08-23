import { SxProps, Theme } from '@mui/material';
import { MAIN_COLOR, SECONDARY_COLOR } from '@/constants';

export const mainStyles: Record<string, any> = {
  container: {
    width: '100%',
    bgcolor: '#f2f3f6',
    overflow: 'hidden',
    pb: 12,
  },

  contentWrapper: {
    position: 'relative',
    zIndex: 1,
  },

  heroSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    pb: { xs: 6, md: 10 },
    pt: { xs: 6, md: 7 },
    gap: 3,
  },

  heroTitle: {
    fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' },
    fontWeight: 700,
    color: '#1e293b',
    maxWidth: '800px',
    lineHeight: 1.4,
    letterSpacing: '-0.01em',
  },

  heroDescription: {
    fontSize: { xs: '1rem', sm: '1.1rem' },
    color: '#475569',
    maxWidth: '600px',
    lineHeight: 1.7,
  },

  logoImage: {
    width: 'auto',
    height: '2.5rem',
    '@media (min-width:600px)': { height: '3rem' },
    '@media (min-width:900px)': { height: '3.8rem' },
  },

  ctaWrapper: {
    display: 'flex',
    gap: 2,
    flexWrap: 'wrap',
    justifyContent: 'center',
    mt: 2,
  },

  ctaButtonWholesaler: {
    borderRadius: '12px',
    px: 4,
    py: 1.2,
    fontWeight: 700,
    bgcolor: MAIN_COLOR,
    boxShadow: 0,
    '&:hover': {
      bgcolor: '#cc9e11',
      transform: 'scale(1.05)',
      boxShadow: 0,
    },
    transition: 'all 0.4s ease-in-out',
  },

  ctaButtonGallery: {
    borderRadius: '12px',
    px: 4,
    py: 1.2,
    fontWeight: 700,
    bgcolor: SECONDARY_COLOR,
    boxShadow: 0,
    '&:hover': {
      bgcolor: '#159224',
      transform: 'scale(1.05)',
      boxShadow: 0,
    },
    transition: 'all 0.4s ease-in-out',
  },

  sectionTitle: {
    fontSize: { xs: '1.6rem', sm: '1.8rem', md: '2rem' },
    fontWeight: 600,
    textAlign: 'center',
    color: '#0f172a',
    mb: 6,
  },

  featureCardsWrapper: {
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    gap: 3,
    justifyContent: 'center',
  },

  featureCard: (bgColor: string): SxProps<Theme> => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    p: 4,
    bgcolor: 'white',
    borderRadius: '32px',
    boxShadow: '0 20px 35px -12px rgba(0,0,0,0.08)',
    transition: 'all 0.6s ease-in-out',
    '&:hover': {
      transform: { xs: 0, md: 'scale(1.03)' },
      bgcolor: bgColor,
    },
  }),

  featureIconWrapper: (bgColor: string, hoverBg: string): SxProps<Theme> => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: '24px',
    bgcolor: bgColor,
    mb: 3,
    transition: '0.2s',
    '&:hover': { bgcolor: hoverBg },
  }),

  featureIcon: (color: string): SxProps<Theme> => ({
    fontSize: 44,
    color: color,
  }),

  featureTitle: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#0f172a',
    mb: 2,
  },

  featureDescription: {
    color: '#475569',
    lineHeight: 1.7,
    mb: 4,
    maxWidth: '600px',
  },

  featureButton: (mainColor: string, darkColor: string): SxProps<Theme> => ({
    borderRadius: '40px',
    bgcolor: mainColor,
    px: 3,
    py: 1,
    fontWeight: 600,
    boxShadow: 0,
    '&:hover': {
      bgcolor: darkColor,
      boxShadow: 0,
    },
    transition: 'all 0.4s ease-in-out',
  }),

  revenueWrapper: {
    maxWidth: { xs: '600px', md: 'initial' },
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    alignItems: 'center',
    gap: 6,
    bgcolor: 'white',
    borderRadius: '40px',
    p: { xs: 3, md: 5 },
    border: '1px solid rgba(212,160,23,0.15)',
    boxShadow: '0 20px 35px -12px rgba(0,0,0,0.08)',
    transition: 'all 0.6s ease-in-out',
    '&:hover': {
      transform: { xs: 0, md: 'scale(1.03)' },
    },
  },

  revenueIconWrapper: {
    flex: 0.5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  revenueIconBox: {
    bgcolor: 'rgba(212,160,23,0.1)',
    borderRadius: '50%',
    p: 3,
    display: 'inline-flex',
  },

  revenueIcon: {
    fontSize: { xs: 80, md: 120 },
    color: '#D4A017',
  },

  revenueContent: {
    flex: 1,
    textAlign: { xs: 'center', sm: 'right' },
  },

  revenueTitle: {
    fontSize: { xs: '1.4rem', md: '1.6rem' },
    fontWeight: 700,
    color: '#0f172a',
    mb: 2,
  },

  revenueDescription: {
    fontSize: '1rem',
    color: '#475569',
    lineHeight: 1.7,
    mb: 3,
  },

  flexColumnCenter: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
  },
};
import { SxProps, Theme } from '@mui/material';
import { MAIN_COLOR } from '@/constants';
import { alpha } from '@mui/material';

export const introStyles: Record<string, SxProps<Theme>> = {
  section: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: { xs: 4, md: 6 },
    py: { xs: 2, md: 4 },
  },

  header: {
    width: '100%',
    maxWidth: '900px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
    textAlign: 'center',
  },

  badgesStack: {
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 1,
  },

  badgeMuted: {
    height: '28px',
    bgcolor: 'white',
    color: '#555',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '8px',
    fontWeight: 700,
    fontSize: '0.8rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
  },

  badgeAccent: {
    height: '28px',
    bgcolor: alpha(MAIN_COLOR, 0.1),
    color: MAIN_COLOR,
    border: `1px solid ${alpha(MAIN_COLOR, 0.2)}`,
    borderRadius: '8px',
    fontWeight: 800,
    fontSize: '0.8rem',
  },

  titleDesktop: {
    display: { xs: 'block', sm: 'none', lg: 'block' },
    fontSize: { xs: '28px', sm: '32px', md: '42px', lg: '48px' },
    fontWeight: 900,
    lineHeight: 1.4,
    whiteSpace: 'pre-line',
    background: `linear-gradient(45deg, #222 30%, ${MAIN_COLOR} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.1))',
    m: 0,
  },

  titleTablet: {
    display: { xs: 'none', sm: 'block', lg: 'none' },
    fontSize: { xs: '28px', sm: '32px', md: '42px', lg: '48px' },
    fontWeight: 900,
    lineHeight: 1.4,
    whiteSpace: 'pre-line',
    background: `linear-gradient(45deg, #222 30%, ${MAIN_COLOR} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.1))',
    m: 0,
  },

  description: {
    fontSize: { xs: '15px', md: '17px' },
    fontWeight: 400,
    color: 'text.secondary',
    lineHeight: 2,
    maxWidth: '710px',
    mx: 'auto',
    m: 0,
  },

  actions: {
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
    width: '100%',
    mt: 1,
    flexWrap: 'wrap',
  },

  primaryButton: {
    px: 3,
    py: 1.5,
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 700,
    transition: 'all 0.3s ease',
    fontFamily: 'IranYekan',
    width: { xs: '100%', md: 'auto' },
    minWidth: '200px',
    border: `2px solid ${MAIN_COLOR}`,
    background: `linear-gradient(135deg, ${MAIN_COLOR} 0%, #C89D26 100%)`,
    color: 'white',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 12px 25px -4px rgba(166, 124, 0, 0.5)',
    },
  },

  secondaryButton: {
    px: 3,
    py: 1.5,
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 700,
    transition: 'all 0.3s ease',
    fontFamily: 'IranYekan',
    width: { xs: '100%', md: 'auto' },
    minWidth: '160px',
    bgcolor: 'transparent',
    border: `2px solid ${MAIN_COLOR}`,
    color: MAIN_COLOR,
    '&:hover': {
      transform: 'translateY(-2px)',
      bgcolor: alpha(MAIN_COLOR, 0.05),
      boxShadow: '0 4px 12px rgba(166, 124, 0, 0.15)',
    },
    '& .MuiButton-startIcon': {
      marginRight: { xs: 0, sm: '-4px' },
      marginLeft: { xs: 1, sm: 1 },
    },
  },
};
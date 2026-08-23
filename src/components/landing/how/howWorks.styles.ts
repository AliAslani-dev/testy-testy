import { SxProps, Theme } from '@mui/material';

export const howWorksStyles: Record<string, SxProps<Theme>> = {
  container: {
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
    marginBottom: '100px',
  },

  introSection: {
    position: 'relative',
    width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'column', md: 'column', lg: 'row' },
    gap: { xs: '30px', sm: '30px', md: '30px', lg: '30px' },
    justifyContent: { xs: 'initial', sm: 'initial', md: 'initial', lg: 'center' },
    marginTop: { xs: '26px', sm: '26px', md: '26px', lg: '26px' },
  },

  uploadSection: {
    position: 'relative',
    width: { xs: '100%', lg: '1100px' },
  },

  faqSection: {
    position: 'relative',
    width: { xs: '100%', lg: '1100px' },
  },

  signupSection: {
    position: 'relative',
    width: { xs: '100%', lg: '1100px' },
  },
};
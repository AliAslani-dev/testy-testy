import { SxProps, Theme } from '@mui/material';

export const processStyles: Record<string, SxProps<Theme>> = {
  section: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },

  heading: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },

  headingBar: {
    width: 4,
    height: 24,
    bgcolor: '#D4AF37',
    borderRadius: 1,
  },

  headingTitle: {
    fontSize: '18px',
    fontWeight: 800,
    color: '#1a1a1a',
  },

  stepList: {
    width: '100%',
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    m: 0,
    p: 0,
    listStyle: 'none',
  },

  stepItem: {
    width: { xs: '100%', sm: 'calc(50% - 50px)', lg: 'calc(25% - 53px)' },
    borderRadius: '20px',
    bgcolor: 'white',
    border: '1px solid rgba(0,0,0,0.06)',
    p: '18px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'transform 0.25s ease',
    '&:hover': { transform: 'scale(1.01)' },
  },

  stepHeader: {
    display: 'flex',
    flexDirection: 'row',
    gap: '10px',
    alignItems: 'center',
  },

  stepIconBox: {
    width: 46,
    height: 46,
    minWidth: 46,
    minHeight: 46,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepTitle: {
    fontWeight: 800,
    fontSize: '14px',
    color: 'rgb(47,47,47)',
    m: 0,
  },

  stepDivider: {
    borderColor: 'rgb(240,240,240)',
  },

  stepDescription: {
    color: 'rgb(101,101,101)',
    lineHeight: 1.9,
    fontSize: '14px',
    m: 0,
  },
};
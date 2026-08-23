import { SxProps, Theme } from '@mui/material';

export const faqStyles: Record<string, SxProps<Theme>> = {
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

  faqList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  accordion: {
    borderRadius: '20px',
    boxShadow: 'none',
    bgcolor: 'white',
    border: '1px solid rgba(0,0,0,0.06)',
    '&::before': { display: 'none' },
    overflow: 'hidden',
  },

  accordionSummary: {
    padding: '8px 20px',
  },

  questionText: {
    fontSize: { xs: '14px', sm: '14px', md: '14px', lg: '16px' },
    fontWeight: 500,
    whiteSpace: 'break-spaces',
    m: 0,
  },

  accordionDetails: {
    margin: '12px 20px',
    borderTop: '1px solid rgb(240,240,240)',
  },

  answerText: {
    color: 'rgb(101,101,101)',
    lineHeight: 2,
    fontSize: { xs: '13px', sm: '14px', md: '15px', lg: '18px' },
    m: 0,
  },
};
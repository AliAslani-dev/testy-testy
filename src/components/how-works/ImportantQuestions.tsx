'use client';

import useText from '@/hooks/useText';
import { howWorksFAQList } from './data';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import { useLang } from '@/hooks/LanContext';

export default function ImportantQuestions() {
  const { lang } = useLang();
  const { t } = useText('howWorks', lang);

  return (
    <Box
      component="section"
      aria-labelledby="important-questions-heading"
      sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 4, height: 24, bgcolor: '#D4AF37', borderRadius: 1 }} />
        <Typography
          id="important-questions-heading"
          component="h2"
          variant="h4"
          sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
        >
          {t('questions')}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {howWorksFAQList.map((x, i) => {
          const summaryId = `important-q-summary-${i}`;
          const detailsId = `important-q-details-${i}`;

          return (
            <Accordion
              key={x.q.en}
              sx={{
                borderRadius: '20px',
                boxShadow: 'none',
                bgcolor: 'white',
                border: '1px solid rgba(0,0,0,0.06)',
                '&::before': { display: 'none' },
                overflow: 'hidden',
              }}
            >
              <AccordionSummary
                id={summaryId}
                aria-controls={detailsId}
                expandIcon={<ExpandMoreIcon />}
                sx={{ padding: '8px 20px' }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontSize: { xs: '14px', sm: '14px', md: '14px', lg: '16px' },
                    fontWeight: 500,
                    whiteSpace: 'break-spaces',
                    m: 0,
                  }}
                >
                  {x.q.fa}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                id={detailsId}
                aria-labelledby={summaryId}
                sx={{ margin: '12px 20px', borderTop: '1px solid rgb(240,240,240)' }}
              >
                <Typography
                  component="p"
                  sx={{
                    color: 'rgb(101,101,101)',
                    lineHeight: 2,
                    fontSize: { xs: '13px', sm: '14px', md: '15px', lg: '18px' },
                    m: 0,
                  }}
                >
                  {x.a.fa}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>
    </Box>
  );
}

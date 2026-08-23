'use client';

import { faqList } from '../../../landing/galleries/data';
import useText from '@/hooks/useText';
import { FunctionComponent, useState } from 'react';
import AltArrowDownIcon from '@/components/shared/icon/AltArrowDownIcon';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Collapse,
  Typography,
} from '@mui/material';
import { useLang } from '@/hooks/LanContext';

const GalleriesFAQ: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('galleries', lang);
  const [showAll, setShowAll] = useState(false);

  const hasMoreItems = faqList.length > 4;
  const visibleItems = faqList.slice(0, 4);
  const hiddenItems = faqList.slice(4);

  const toggleShowAll = () => setShowAll((prev) => !prev);

  return (
    <Box
      component="section"
      aria-labelledby="landing-faq-heading"
      sx={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 4, height: 24, bgcolor: '#159224', borderRadius: 1 }} />
        <Typography
          id="landing-faq-heading"
          component="h2"
          variant="h4"
          sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
        >
          {t('faq')}
        </Typography>
      </Box>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {visibleItems.map((item, index) => {
          const summaryId = `faq-summary-${index}`;
          const detailsId = `faq-details-${index}`;

          return (
            <Accordion
              key={item.title.fa ?? index}
              sx={{
                borderRadius: '20px',
                boxShadow: 'none',
                '&::before': { display: 'none' },
                '&:first-of-type': {
                  borderTopLeftRadius: '20px',
                  borderTopRightRadius: '20px',
                },
                '&:last-of-type': {
                  borderBottomLeftRadius: '20px',
                  borderBottomRightRadius: '20px',
                },
              }}
            >
              <AccordionSummary
                id={summaryId}
                aria-controls={detailsId}
                expandIcon={<AltArrowDownIcon size={24} />}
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
                  {item.title.fa}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                id={detailsId}
                aria-labelledby={summaryId}
                sx={{ margin: '12px 20px' }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontSize: { xs: '13px', sm: '14px', md: '15px', lg: '18px' },
                    color: 'rgb(101, 101, 101)',
                    lineHeight: 1.9,
                    m: 0,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {item.description.fa}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}

        {hasMoreItems && (
          <Collapse in={showAll} timeout="auto" unmountOnExit>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {hiddenItems.map((item, index) => {
                const originalIndex = index + 4;
                const summaryId = `faq-summary-${originalIndex}`;
                const detailsId = `faq-details-${originalIndex}`;
                const isFirstHidden = index === 0;
                const isLastHidden = index === hiddenItems.length - 1;

                return (
                  <Accordion
                    key={item.title.fa ?? originalIndex}
                    sx={{
                      borderRadius: '20px',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&:first-of-type': {
                        borderTopLeftRadius: isFirstHidden ? '20px' : '0',
                        borderTopRightRadius: isFirstHidden ? '20px' : '0',
                      },
                      '&:last-of-type': {
                        borderBottomLeftRadius: isLastHidden ? '20px' : '0',
                        borderBottomRightRadius: isLastHidden ? '20px' : '0',
                      },
                    }}
                  >
                    <AccordionSummary
                      id={summaryId}
                      aria-controls={detailsId}
                      expandIcon={<AltArrowDownIcon size={24} />}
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
                        {item.title.fa}
                      </Typography>
                    </AccordionSummary>

                    <AccordionDetails
                      id={detailsId}
                      aria-labelledby={summaryId}
                      sx={{ margin: '12px 20px' }}
                    >
                      <Typography
                        component="p"
                        sx={{
                          fontSize: { xs: '13px', sm: '14px', md: '15px', lg: '18px' },
                          color: 'rgb(101, 101, 101)',
                          lineHeight: 1.9,
                          m: 0,
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {item.description.fa}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </Box>
          </Collapse>
        )}
      </Box>

      {hasMoreItems && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button
            onClick={toggleShowAll}
            variant="text"
            sx={{
              mt: '-18px',
              color: '#2a542f',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '14px',
              borderRadius: '10px',
              '&:hover': { backgroundColor: 'rgba(71, 212, 55, 0.08)' },
            }}
          >
            {showAll ? t('see_less') : t('see_more')}
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default GalleriesFAQ;

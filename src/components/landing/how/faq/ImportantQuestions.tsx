
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getServerText } from '@/lib/i18n/getServerText';
import { faqItems } from '../data';
import { faqStyles } from './faq.styles';

export default function ImportantQuestions() {
  const { t } = getServerText('howWorks');

  return (
    <Box component="section" aria-labelledby="important-questions-heading" sx={faqStyles.section}>
      <Box sx={faqStyles.heading}>
        <Box sx={faqStyles.headingBar} />
        <Typography
          id="important-questions-heading"
          component="h2"
          variant="h4"
          sx={faqStyles.headingTitle}
        >
          {t('questions')}
        </Typography>
      </Box>

      <Box sx={faqStyles.faqList}>
        {faqItems.map((x, i) => {
          const summaryId = `important-q-summary-${i}`;
          const detailsId = `important-q-details-${i}`;

          return (
            <Accordion key={x.q.en} sx={faqStyles.accordion}>
              <AccordionSummary
                id={summaryId}
                aria-controls={detailsId}
                expandIcon={<ExpandMoreIcon />}
                sx={faqStyles.accordionSummary}
              >
                <Typography component="h3" sx={faqStyles.questionText}>
                  {x.q.fa}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                id={detailsId}
                aria-labelledby={summaryId}
                sx={faqStyles.accordionDetails}
              >
                <Typography component="p" sx={faqStyles.answerText}>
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

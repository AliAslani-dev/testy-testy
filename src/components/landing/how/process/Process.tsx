import { Box, Divider, Typography } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';
import { uploadSteps } from '../data';
import { processStyles } from './process.styles';

export default function Process() {
  const { t } = getServerText('howWorks');

  return (
    <Box component="section" aria-labelledby="howworks-upload-heading" sx={processStyles.section}>
      <Box sx={processStyles.heading}>
        <Box sx={processStyles.headingBar} />
        <Typography
          id="howworks-upload-heading"
          component="h2"
          variant="h4"
          sx={processStyles.headingTitle}
        >
          {t('upload')}
        </Typography>
      </Box>

      <Box component="ul" sx={processStyles.stepList}>
        {uploadSteps.map((s) => (
          <Box component="li" key={s.title.en} sx={processStyles.stepItem}>
            <Box sx={processStyles.stepHeader}>
              <Box sx={{ ...processStyles.stepIconBox, bgcolor: s.bg }}>
                <s.Icon sx={{ color: s.color }} aria-hidden="true" />
              </Box>

              <Typography component="h3" sx={processStyles.stepTitle}>
                {s.title.fa}
              </Typography>
            </Box>

            <Divider sx={processStyles.stepDivider} />

            <Typography component="p" sx={processStyles.stepDescription}>
              {s.desc.fa}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

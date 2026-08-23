import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import { getServerText } from '@/lib/i18n/getServerText';
import { introStyles } from './intro.styles';
import ScrollButton from './ScrollButton';

export default function Intro() {
  const { t } = getServerText('howWorks');

  return (
    <Box component="section" aria-label="معرفی نحوه کار زرهاب" sx={introStyles.section}>
      <Box component="header" sx={introStyles.header}>
        <Stack direction="row" sx={introStyles.badgesStack}>
          <Chip label={t('badge_1')} sx={introStyles.badgeMuted} />
          <Chip label={t('badge_2')} sx={introStyles.badgeAccent} />
        </Stack>

        <Typography component="h1" variant="h1" sx={introStyles.titleDesktop}>
          {t('desktop_title')}
        </Typography>

        <Typography component="h1" variant="h1" sx={introStyles.titleTablet}>
          {t('tablet_title')}
        </Typography>

        <Typography component="p" sx={introStyles.description}>
          {t('description')}
        </Typography>

        <Box sx={introStyles.actions}>
          {/* رندر این دکمه سمت کلاینت */}
          <ScrollButton text={t('help_form')} />

          <Button
            component="a"
            href="tel:+982188903594"
            startIcon={<HeadsetMicIcon />}
            sx={introStyles.secondaryButton}
          >
            {t('support')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

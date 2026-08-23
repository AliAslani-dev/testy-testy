import { Box, Button } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';
import { mainStyles } from './styles/landingStyles';

const CtaButtons = () => {
  const { t } = getServerText('base');

  return (
    <Box sx={mainStyles.ctaWrapper as any}>
      <Button
        variant="contained"
        href="/wholesalers"
        size="large"
        sx={mainStyles.ctaButtonWholesaler as any}
      >
        {t('btn_1')}
      </Button>
      <Button
        variant="contained"
        href="/galleries"
        size="large"
        sx={mainStyles.ctaButtonGallery as any}
      >
        {t('btn_2')}
      </Button>
    </Box>
  );
};

export default CtaButtons;

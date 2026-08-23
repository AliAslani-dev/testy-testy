import { Box, Container } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';
import { landingIntroList } from './data/landingData';
import { mainStyles } from './styles/landingStyles';
import HeroSection from './HeroSection';
import SectionTitle from './SectionTitle';
import FeatureCardsSection from './FeatureCardsSection';
import RevenueSection from './RevenueSection';

const MainPage = () => {
  const { t } = getServerText('base');

  const featureCards = (landingIntroList || []).filter(
    (item) => item.id === 'wholesaler' || item.id === 'gallery',
  );
  const revenueItem = (landingIntroList || []).find(
    (item) => item.id === 'revenue_model',
  );

  return (
    <Box component="article" sx={mainStyles.container as any}>
      <Container maxWidth="lg" sx={mainStyles.contentWrapper as any}>
        <HeroSection title={t('title')} description={t('description')} />

        <Box sx={mainStyles.flexColumnCenter as any}>
          <Box component="section">
            <SectionTitle title={t('qestion')} />
            <FeatureCardsSection items={featureCards} />
          </Box>

          {revenueItem && <RevenueSection item={revenueItem} />}
        </Box>
      </Container>
    </Box>
  );
};

export default MainPage;
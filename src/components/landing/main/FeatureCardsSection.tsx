import { Box } from '@mui/material';
import { LandingItem } from './types/landing.types';
import FeatureCard from './FeatureCard';
import { mainStyles } from './styles/landingStyles';

interface FeatureCardsSectionProps {
  items: LandingItem[];
}

const FeatureCardsSection = ({ items }: FeatureCardsSectionProps) => {
  return (
    <Box sx={mainStyles.featureCardsWrapper as any}>
      {items.map((item) => (
        <FeatureCard key={item.id} item={item} />
      ))}
    </Box>
  );
};

export default FeatureCardsSection;
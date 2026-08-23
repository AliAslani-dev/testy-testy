import { Box, Typography } from '@mui/material';
import CtaButtons from './CtaButtons';
import { mainStyles } from './styles/landingStyles';

interface HeroSectionProps {
  title: string;
  description: string;
}

const HeroSection = ({ title, description }: HeroSectionProps) => {
  return (
    <Box component="section" sx={mainStyles.heroSection as any}>
      <Box
        component="img"
        src="/logos/ZarHubText.svg"
        alt="زرهاب"
        sx={mainStyles.logoImage as any}
      />

      <Typography component="h2" variant="h2" sx={mainStyles.heroTitle as any}>
        {title}
      </Typography>

      <Typography variant="body1" sx={mainStyles.heroDescription as any}>
        {description}
      </Typography>

      <CtaButtons />
    </Box>
  );
};

export default HeroSection;

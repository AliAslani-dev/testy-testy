import Link from 'next/link';
import { Box, Typography, Button, alpha } from '@mui/material';
import { LandingItem } from './types/landing.types';
import { MAIN_COLOR, SECONDARY_COLOR } from '@/constants';
import { mainStyles } from './styles/landingStyles';

interface FeatureCardProps {
  item: LandingItem;
}

const FeatureCard = ({ item }: FeatureCardProps) => {
  const IconComponent = item.icon;

  const getColorScheme = (id: string) => {
    if (id === 'wholesaler') {
      return {
        main: MAIN_COLOR,
        bg: 'rgb(254, 251, 245)',
        dark: '#cc9e11',
        light: alpha(MAIN_COLOR, 0.12),
        hover: alpha(MAIN_COLOR, 0.2),
      };
    } else {
      return {
        main: SECONDARY_COLOR,
        bg: 'rgb(247, 251, 247)',
        dark: '#159224',
        light: alpha(SECONDARY_COLOR, 0.12),
        hover: alpha(SECONDARY_COLOR, 0.2),
      };
    }
  };

  const colors = getColorScheme(item.id);

  return (
    <Link href={item.buttonLink} style={{ textDecoration: 'none' }}>
      <Box sx={mainStyles.featureCard(colors.bg) as any}>
        <Box sx={mainStyles.featureIconWrapper(colors.light, colors.hover) as any}>
          <IconComponent sx={mainStyles.featureIcon(colors.main) as any} />
        </Box>

        <Typography component="h4" sx={mainStyles.featureTitle as any}>
          {item.title.fa}
        </Typography>

        <Typography variant="body1" sx={mainStyles.featureDescription as any}>
          {item.description.fa}
        </Typography>

        <Button
          variant="contained"
          href={item.buttonLink}
          sx={mainStyles.featureButton(colors.main, colors.dark) as any}
        >
          {item.buttonText.fa}
        </Button>
      </Box>
    </Link>
  );
};

export default FeatureCard;
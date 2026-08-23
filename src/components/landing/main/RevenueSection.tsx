import { Box, Typography, alpha } from '@mui/material';
import HandshakeIcon from '@mui/icons-material/Handshake';
import { LandingItem } from './types/landing.types';
import { mainStyles } from './styles/landingStyles';

interface RevenueSectionProps {
  item: LandingItem;
}

const RevenueSection = ({ item }: RevenueSectionProps) => {
  return (
    <Box component="section" sx={mainStyles.revenueWrapper as any}>
      <Box sx={mainStyles.revenueIconWrapper as any}>
        <Box sx={mainStyles.revenueIconBox as any}>
          <HandshakeIcon sx={mainStyles.revenueIcon as any} />
        </Box>
      </Box>

      <Box sx={mainStyles.revenueContent as any}>
        <Typography component="h3" sx={mainStyles.revenueTitle as any}>
          {item.title.fa}
        </Typography>
        <Typography variant="body1" sx={mainStyles.revenueDescription as any}>
          {item.description.fa}
        </Typography>
      </Box>
    </Box>
  );
};

export default RevenueSection;
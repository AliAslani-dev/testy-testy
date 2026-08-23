import { Box, Typography } from '@mui/material';
import { heroContainerStyles, heroTitleStyles } from '../styles';

interface HeroSectionProps {
  showcase: string;
  bucketName: string;
}

export default function HeroSection({ showcase, bucketName }: HeroSectionProps) {
  return (
    <Box sx={heroContainerStyles(showcase)}>
      <Typography variant="h2" sx={heroTitleStyles}>
        {bucketName}
      </Typography>
    </Box>
  );
}
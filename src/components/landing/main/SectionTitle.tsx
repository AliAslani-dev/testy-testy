import { Typography } from '@mui/material';
import { mainStyles } from './styles/landingStyles';

interface SectionTitleProps {
  title: string;
}

const SectionTitle = ({ title }: SectionTitleProps) => {
  return (
    <Typography component="h3" variant="h3" sx={mainStyles.sectionTitle as any}>
      {title}
    </Typography>
  );
};

export default SectionTitle;
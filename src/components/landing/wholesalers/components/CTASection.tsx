import { Box, Button, Typography } from '@mui/material';
import Link from 'next/link';
import { ctaStyles } from '../styles';

interface CTASectionProps {
  t: (key: string) => string;
}

export default function CTASection({ t }: CTASectionProps) {
  return (
    <Box sx={ctaStyles.container}>
      <Link href="/how" passHref legacyBehavior>
        <Button component="a" sx={ctaStyles.button}>
          <Typography component="span" variant="body2" sx={ctaStyles.buttonText}>
            {t('how_works_button')}
          </Typography>
        </Button>
      </Link>
    </Box>
  );
}
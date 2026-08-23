'use client';

import { Button } from '@mui/material';
import { introStyles } from './intro.styles';

export default function ScrollButton({ text }: { text: string }) {
  const scrollToSignup = () => {
    const el = document.getElementById('signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <Button 
      onClick={scrollToSignup}
      type="button" 
      sx={introStyles.primaryButton}
    >
      {text}
    </Button>
  );
}
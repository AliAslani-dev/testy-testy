'use client';

import { Button } from '@mui/material';
import { primaryButtonStyles, secondaryButtonStyles } from '../styles';

interface ScrollButtonProps {
  text: string;
  variant?: 'primary' | 'secondary';
}

export default function ScrollButton({ text, variant = 'primary' }: ScrollButtonProps) {
  const scrollToSignup = () => {
    const el = document.getElementById('wholesalers-signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const buttonStyles = variant === 'primary' 
    ? primaryButtonStyles 
    : secondaryButtonStyles;

  return (
    <Button 
      onClick={scrollToSignup} 
      type="button" 
      sx={buttonStyles}
    >
      {text}
    </Button>
  );
}
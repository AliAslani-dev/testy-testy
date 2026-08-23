// ScrollButton.tsx
'use client';

import { Button } from '@mui/material';
import { signupButtonStyles } from './styles';

interface ScrollButtonProps {
  text: string;
}

export default function ScrollButton({ text }: ScrollButtonProps) {
  const scrollToSignup = () => {
    const el = document.getElementById('galleries-signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Button onClick={scrollToSignup} type="button" sx={signupButtonStyles}>
      {text}
    </Button>
  );
}

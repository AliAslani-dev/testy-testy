'use client';

import { useCallback, useRef, ReactNode } from 'react';
import React from 'react';
import { Box } from '@mui/material';
import { howWorksStyles } from './howWorks.styles';
import { Intro } from './intro';
import WholesalersSignup from '@/components/wholesalers/components/signup';

export default function ScrollHandler({ children }: { children: ReactNode }) {
  const signupRef = useRef<HTMLDivElement | null>(null);

  const scrollToSignup = useCallback(() => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const childrenWithProps = React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === Intro) {
      return React.cloneElement(child, { onSignupClick: scrollToSignup } as any);
    }
    if (React.isValidElement(child) && child.type === WholesalersSignup) {
      return (
        <Box ref={signupRef} sx={howWorksStyles.signupSection}>
          {child}
        </Box>
      );
    }
    return child;
  });

  return <>{childrenWithProps}</>;
}

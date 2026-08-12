'use client';

import React from 'react';
import { SnackbarProvider } from 'notistack';
import { LangProvider } from '@/hooks/LanContext';
import { RegisterDialogProvider } from '@/hooks/useRegisterDialog';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <RegisterDialogProvider>
        <SnackbarProvider maxSnack={4} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
          {children}
        </SnackbarProvider>
      </RegisterDialogProvider>
    </LangProvider>
  );
}

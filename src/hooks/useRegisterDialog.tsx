import React, { createContext, useState, useContext, ReactNode } from 'react';

interface RegisterDialogContextType {
  openRegisterDialog: boolean;
  setOpenRegisterDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

const RegisterDialogContext = createContext<RegisterDialogContextType | undefined>(undefined);

export const RegisterDialogProvider = ({ children }: { children: ReactNode }) => {
  const [openRegisterDialog, setOpenRegisterDialog] = useState(false);

  return (
    <RegisterDialogContext.Provider value={{ openRegisterDialog, setOpenRegisterDialog }}>
      {children}
    </RegisterDialogContext.Provider>
  );
};

export const useRegisterDialog = () => {
  const context = useContext(RegisterDialogContext);
  if (!context) {
    throw new Error('useRegisterDialog must be used within an RegisterDialogProvider');
  }
  return context;
};

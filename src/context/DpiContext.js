'use client';

import { createContext, useContext, useState } from 'react';

const DpiContext = createContext();

export function DpiProvider({ children }) {
  const [dpi, setDpi] = useState(96);
  const [isCustomDpi, setIsCustomDpi] = useState(false);
  const [customDpi, setCustomDpi] = useState('');

  // Get the active DPI value
  const activeDpi = isCustomDpi ? (parseFloat(customDpi) || 96) : dpi;

  return (
    <DpiContext.Provider value={{
      dpi,
      setDpi,
      isCustomDpi,
      setIsCustomDpi,
      customDpi,
      setCustomDpi,
      activeDpi
    }}>
      {children}
    </DpiContext.Provider>
  );
}

export function useDpi() {
  const context = useContext(DpiContext);
  if (!context) {
    throw new Error('useDpi must be used within a DpiProvider');
  }
  return context;
}

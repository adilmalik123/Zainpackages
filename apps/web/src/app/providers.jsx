'use client';

import { LanguageProvider } from '@/context/LanguageContext';
import { Toaster } from '@/components/ui/sonner';

const Providers = ({ children }) => (
  <LanguageProvider>
    <Toaster />
    {children}
  </LanguageProvider>
);

export default Providers;

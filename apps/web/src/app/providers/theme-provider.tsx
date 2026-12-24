import type { ReactNode } from 'react';

import { useThemeApply, useThemeSync } from '@shared/theme';

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  useThemeSync();
  useThemeApply();

  return <>{children}</>;
};

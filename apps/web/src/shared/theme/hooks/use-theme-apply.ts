import { resolvedThemeAtom } from '../model/theme.atoms';
import { Theme } from '../model/theme.const';
import { useAtomValue } from 'jotai';
import { useEffect } from 'react';

export const useThemeApply = (): void => {
  const resolvedTheme = useAtomValue(resolvedThemeAtom);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle(Theme.Dark, resolvedTheme === Theme.Dark);
    root.classList.toggle(Theme.Light, resolvedTheme === Theme.Light);
  }, [resolvedTheme]);
};

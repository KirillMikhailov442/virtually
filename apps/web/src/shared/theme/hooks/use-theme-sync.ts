import { systemPrefersDarkAtom } from '../model/theme.atoms';
import { useSetAtom } from 'jotai';
import { useEffect } from 'react';

export const useThemeSync = (): void => {
  const setSystemPrefersDark = useSetAtom(systemPrefersDarkAtom);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const sync = (): void => setSystemPrefersDark(mediaQuery.matches);

    sync();
    mediaQuery.addEventListener('change', sync);

    return () => mediaQuery.removeEventListener('change', sync);
  }, [setSystemPrefersDark]);
};

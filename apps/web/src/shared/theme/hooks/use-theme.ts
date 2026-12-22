import { resolvedThemeAtom, themeAtom } from '../model/theme.atoms';
import type { Theme } from '../model/theme.const';
import { useAtomValue, useSetAtom } from 'jotai';

interface IUseThemeResult {
  theme: Theme;
  resolvedTheme: Exclude<Theme, Theme.System>;
  setTheme: (theme: Theme) => void;
}

export const useTheme = (): IUseThemeResult => {
  return {
    theme: useAtomValue(themeAtom),
    resolvedTheme: useAtomValue(resolvedThemeAtom),
    setTheme: useSetAtom(themeAtom),
  };
};

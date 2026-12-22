import { DEFAULT_THEME, Theme, THEME_STORAGE_KEY } from './theme.const';
import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const themeAtom = atomWithStorage<Theme>(THEME_STORAGE_KEY, DEFAULT_THEME, undefined, {
  getOnInit: true,
});

export const systemPrefersDarkAtom = atom(false);

export const resolvedThemeAtom = atom((get) => {
  const theme = get(themeAtom);

  if (theme !== Theme.System) return theme;

  return get(systemPrefersDarkAtom) ? Theme.Dark : Theme.Light;
});

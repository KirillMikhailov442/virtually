import type { Locale } from './locales.const';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY } from './locales.const';
import { atomWithStorage } from 'jotai/utils';

export const localeAtom = atomWithStorage<Locale>(LOCALE_STORAGE_KEY, DEFAULT_LOCALE, undefined, {
  getOnInit: true,
});

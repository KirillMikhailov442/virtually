import { localeAtom } from '../model/lang.atoms';
import type { Locale } from '../model/locales.const';
import { getDefaultStore } from 'jotai';

export const getLocale = (): Locale => {
  return getDefaultStore().get(localeAtom);
};

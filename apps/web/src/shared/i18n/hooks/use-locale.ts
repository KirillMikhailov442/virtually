import i18next from 'i18next';
import { useAtomValue, useSetAtom } from 'jotai';

import '../lib/init-i18n';

import { localeAtom } from '../model/lang.atoms';
import type { Locale } from '../model/locales.const';

interface IUseLocaleResult {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocale = (): IUseLocaleResult => {
  const value = useAtomValue(localeAtom);
  const setValue = useSetAtom(localeAtom);

  return {
    locale: value,
    setLocale: (locale: Locale): void => {
      setValue(locale);
      void i18next.changeLanguage(locale);
    },
  };
};

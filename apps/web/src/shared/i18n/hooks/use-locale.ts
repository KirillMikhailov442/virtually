import { useAtomValue, useSetAtom } from 'jotai'

import { localeAtom } from '../model/lang.atoms'
import { Locale } from '../model/locales.const'

interface IUseLocaleResult {
  locale: Locale
  setLocale: (locale: Locale) => void
}

export const useLocale = (): IUseLocaleResult => {
  return {
    locale: useAtomValue(localeAtom),
    setLocale: useSetAtom(localeAtom),
  }
}

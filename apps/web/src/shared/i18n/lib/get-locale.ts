import { getDefaultStore } from 'jotai'

import { localeAtom } from '../model/lang.atoms'
import { Locale } from '../model/locales.const'

export const getLocale = (): Locale => {
  return getDefaultStore().get(localeAtom)
}

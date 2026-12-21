import { atomWithStorage } from 'jotai/utils'

import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, Locale } from './locales.const'

export const localeAtom = atomWithStorage<Locale>(LOCALE_STORAGE_KEY, DEFAULT_LOCALE, undefined, {
  getOnInit: true,
})

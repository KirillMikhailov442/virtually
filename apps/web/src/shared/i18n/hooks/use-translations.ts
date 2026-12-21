import { useAtomValue } from 'jotai'

import enJson from '../locales/en.json'
import ruJson from '../locales/ru.json'
import { localeAtom } from '../model/lang.atoms'
import { Locale } from '../model/locales.const'
import type { ITranslations } from '../types'

const DICTIONARIES: Record<Locale, ITranslations> = { [Locale.Ru]: ruJson, [Locale.En]: enJson }

export const useTranslations = (): ITranslations => {
  const locale = useAtomValue(localeAtom)
  return DICTIONARIES[locale]
}

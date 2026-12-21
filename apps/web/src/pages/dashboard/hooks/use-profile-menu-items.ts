import { Globe } from 'lucide-react'
import { Locale, useLocale, useTranslations } from '@shared/i18n'
import { useTheme } from '@shared/theme'

import { NEXT_THEME, THEME_ICONS, THEME_LABEL_KEYS } from '../model/theme-menu.const'
import type { IProfileMenuItemView } from '../types'

export const useProfileMenuItems = (): readonly IProfileMenuItemView[] => {
  const t = useTranslations()
  const { locale, setLocale } = useLocale()
  const { theme, setTheme } = useTheme()

  return [
    {
      id: 'language',
      label: t.profileLanguage,
      value: t.langName,
      icon: Globe,
      onSelect: () => {
        setLocale(locale === Locale.Ru ? Locale.En : Locale.Ru)
      },
    },
    {
      id: 'theme',
      label: t.profileTheme,
      value: t[THEME_LABEL_KEYS[theme]],
      icon: THEME_ICONS[theme],
      onSelect: () => {
        setTheme(NEXT_THEME[theme])
      },
    },
  ]
}

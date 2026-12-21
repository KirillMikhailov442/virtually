import { Monitor, Moon, Sun } from 'lucide-react'
import { type ITranslations } from '@shared/i18n'
import { Theme } from '@shared/theme'

export const THEME_ICONS: Record<Theme, typeof Moon> = {
  [Theme.Dark]: Moon,
  [Theme.Light]: Sun,
  [Theme.System]: Monitor,
}

export const NEXT_THEME: Record<Theme, Theme> = {
  [Theme.Dark]: Theme.Light,
  [Theme.Light]: Theme.System,
  [Theme.System]: Theme.Dark,
}

export const THEME_LABEL_KEYS: Record<Theme, keyof ITranslations> = {
  [Theme.Dark]: 'themeDark',
  [Theme.Light]: 'themeLight',
  [Theme.System]: 'themeSystem',
}

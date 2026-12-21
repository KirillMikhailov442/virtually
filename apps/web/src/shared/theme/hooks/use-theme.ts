import { useAtomValue, useSetAtom } from 'jotai'

import { resolvedThemeAtom, themeAtom } from '../model/theme.atoms'
import { Theme } from '../model/theme.const'

interface IUseThemeResult {
  theme: Theme
  resolvedTheme: Exclude<Theme, Theme.System>
  setTheme: (theme: Theme) => void
}

export const useTheme = (): IUseThemeResult => {
  return {
    theme: useAtomValue(themeAtom),
    resolvedTheme: useAtomValue(resolvedThemeAtom),
    setTheme: useSetAtom(themeAtom),
  }
}

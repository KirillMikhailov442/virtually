import type { TFunction } from 'i18next';
import { Monitor, Moon, Sun } from 'lucide-react';

import { Theme } from '@shared/theme';

export const THEME_ICONS: Record<Theme, typeof Moon> = {
  [Theme.Dark]: Moon,
  [Theme.Light]: Sun,
  [Theme.System]: Monitor,
};

export const NEXT_THEME: Record<Theme, Theme> = {
  [Theme.Dark]: Theme.Light,
  [Theme.Light]: Theme.System,
  [Theme.System]: Theme.Dark,
};

export const THEME_LABELS: Record<Theme, (t: TFunction) => string> = {
  [Theme.Dark]: (t) => t('theme.dark'),
  [Theme.Light]: (t) => t('theme.light'),
  [Theme.System]: (t) => t('theme.system'),
};

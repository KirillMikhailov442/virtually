import { NEXT_THEME, THEME_ICONS, THEME_LABELS } from '../model/theme-menu.const';
import type { IProfileMenuItemView } from '../types';
import { Globe } from 'lucide-react';
import { Locale, useLocale, useTranslations } from '@shared/i18n';
import { useTheme } from '@shared/theme';

export const useProfileMenuItems = (): readonly IProfileMenuItemView[] => {
  const t = useTranslations();
  const { locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();

  return [
    {
      id: 'language',
      label: t('profile.language'),
      value: t('locale.name'),
      icon: Globe,
      onSelect: () => {
        setLocale(locale === Locale.Ru ? Locale.En : Locale.Ru);
      },
    },
    {
      id: 'theme',
      label: t('profile.theme'),
      value: THEME_LABELS[theme](t),
      icon: THEME_ICONS[theme],
      onSelect: () => {
        setTheme(NEXT_THEME[theme]);
      },
    },
  ];
};

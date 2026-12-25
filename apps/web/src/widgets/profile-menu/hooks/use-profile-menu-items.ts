import { NEXT_THEME, THEME_ICONS, THEME_LABELS } from '../model/theme-menu.const';
import type { IProfileMenuItems, IProfileMenuItemView } from '../types';
import { useNavigate } from '@tanstack/react-router';
import { Globe, LogOut, UserRound } from 'lucide-react';

import { RoutePath } from '@shared/config';
import { Locale, useLocale, useTranslations } from '@shared/i18n';
import { ModalId, useModal } from '@shared/modal';
import { useTheme } from '@shared/theme';

import { useLogout } from '@entities/session';

const getNextLocale = (locale: Locale): Locale => {
  if (locale === Locale.Ru) {
    return Locale.En;
  }

  return Locale.Ru;
};

export const useProfileMenuItems = (): IProfileMenuItems => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();
  const { open: openProfile } = useModal(ModalId.Profile);
  const logoutMutation = useLogout();

  const logout = (): void => {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        void navigate({ to: RoutePath.SignIn, replace: true });
      },
    });
  };

  const items: readonly IProfileMenuItemView[] = [
    {
      id: 'profile',
      label: t('profile.profile'),
      icon: UserRound,
      closeOnSelect: true,
      onSelect: openProfile,
    },
    {
      id: 'language',
      label: t('profile.language'),
      value: t('locale.name'),
      icon: Globe,
      closeOnSelect: false,
      onSelect: () => {
        setLocale(getNextLocale(locale));
      },
    },
    {
      id: 'theme',
      label: t('profile.theme'),
      value: THEME_LABELS[theme](t),
      icon: THEME_ICONS[theme],
      closeOnSelect: false,
      onSelect: () => {
        setTheme(NEXT_THEME[theme]);
      },
    },
  ];

  const logoutItem: IProfileMenuItemView = {
    id: 'logout',
    label: t('profile.logout'),
    icon: LogOut,
    closeOnSelect: true,
    disabled: logoutMutation.isPending,
    onSelect: logout,
  };

  return { items, logoutItem };
};

import { useLocale, useTranslations } from '@shared/i18n';

import type { ICallLobby } from '@entities/call';

const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const useLobbyDateLabel = (lobby: ICallLobby): string => {
  const t = useTranslations();
  const { locale } = useLocale();

  const callDate = new Date(`${lobby.dateIso}T${lobby.from}`);

  if (isSameDay(callDate, new Date())) {
    return `${t('lobby.today')}, ${lobby.from}–${lobby.to}`;
  }

  const dayLabel = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(callDate);

  return `${dayLabel}, ${lobby.from}–${lobby.to}`;
};

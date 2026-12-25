import { useLocale, useTranslations } from '@shared/i18n';

import type { IRoom } from '@entities/room';

const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const useLobbyDateLabel = (room: IRoom): string => {
  const t = useTranslations();
  const { locale } = useLocale();
  const start = new Date(room.scheduledStartAt);
  const end = new Date(room.scheduledEndAt);
  const timeFormat = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });
  const timeLabel = `${timeFormat.format(start)}–${timeFormat.format(end)}`;

  if (isSameDay(start, new Date())) {
    return `${t('lobby.today')}, ${timeLabel}`;
  }

  const dayLabel = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(start);

  return `${dayLabel}, ${timeLabel}`;
};

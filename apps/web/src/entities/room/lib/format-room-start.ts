import type { Locale } from '@shared/i18n';

const EMPTY_START = '—';

export const formatRoomStart = (startAt: string, locale: Locale): string => {
  const date = new Date(startAt);

  if (Number.isNaN(date.getTime())) {
    return EMPTY_START;
  }

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

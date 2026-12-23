import { Locale } from '@shared/i18n';
import { parseTimeToMinutes } from '@shared/lib';

const MINUTES_PER_HOUR = 60;

const UNITS: Record<Locale, { hour: string; minute: string }> = {
  [Locale.Ru]: { hour: 'ч', minute: 'мин' },
  [Locale.En]: { hour: 'h', minute: 'min' },
};

const formatDuration = (hours: number, minutes: number, locale: Locale): string => {
  const units = UNITS[locale];
  const hourLabel = hours > 0 ? `${hours} ${units.hour}` : null;
  const minuteLabel = minutes > 0 ? `${minutes} ${units.minute}` : null;

  return [hourLabel, minuteLabel].filter((label) => label !== null).join(' ');
};

export const formatCallDuration = (from: string, to: string, locale: Locale): string => {
  const duration = Math.max(parseTimeToMinutes(to) - parseTimeToMinutes(from), 0);
  const hours = Math.floor(duration / MINUTES_PER_HOUR);
  const minutes = duration % MINUTES_PER_HOUR;

  return formatDuration(hours, minutes, locale);
};

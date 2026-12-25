import { Locale } from '@shared/i18n';

const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;
const EMPTY_DURATION = '—';

const UNITS: Record<Locale, { hour: string; minute: string }> = {
  [Locale.Ru]: { hour: 'ч', minute: 'мин' },
  [Locale.En]: { hour: 'h', minute: 'min' },
};

export const formatRoomDuration = (durationMs: number | null, locale: Locale): string => {
  if (durationMs === null) {
    return EMPTY_DURATION;
  }

  const totalMinutes = Math.max(Math.floor(durationMs / MS_PER_MINUTE), 0);
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const minutes = totalMinutes % MINUTES_PER_HOUR;
  const units = UNITS[locale];
  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ${units.hour}`);
  }

  if (minutes > 0 || parts.length === 0) {
    parts.push(`${minutes} ${units.minute}`);
  }

  return parts.join(' ');
};

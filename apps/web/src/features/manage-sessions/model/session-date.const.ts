import { Locale } from '@shared/i18n';

export const SESSION_DATE_LOCALES: Record<Locale, string> = {
  [Locale.Ru]: 'ru-RU',
  [Locale.En]: 'en-US',
};

export const SESSION_DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
};

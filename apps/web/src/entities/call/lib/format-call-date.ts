import type { Locale } from '@shared/i18n';

export const formatCallDate = (dateIso: string, locale: Locale): string => {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(new Date(dateIso));
};

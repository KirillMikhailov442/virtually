import { SESSION_DATE_FORMAT_OPTIONS, SESSION_DATE_LOCALES } from '../model/session-date.const';

import type { Locale } from '@shared/i18n';

export const formatSessionDate = (dateIso: string, locale: Locale): string => {
  const date = new Date(dateIso);

  if (Number.isNaN(date.getTime())) {
    return dateIso;
  }

  return new Intl.DateTimeFormat(SESSION_DATE_LOCALES[locale], SESSION_DATE_FORMAT_OPTIONS).format(date);
};

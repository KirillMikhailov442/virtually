import { queryOptions } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

import { callListKeys, callsFetch } from '@entities/call';

export const callsQueryOptions = (locale: Locale) =>
  queryOptions({
    queryKey: callListKeys.byLocale(locale),
    queryFn: ({ signal }) => callsFetch(locale, signal),
  });

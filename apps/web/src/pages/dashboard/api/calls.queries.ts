import { queryOptions } from '@tanstack/react-query';

import type { Locale } from '@shared/i18n';

import { CALL_QUERY_KEYS, fetchCalls } from '@entities/call';

export const callsQueryOptions = (locale: Locale) =>
  queryOptions({
    queryKey: CALL_QUERY_KEYS.list(locale),
    queryFn: ({ signal }) => fetchCalls(locale, signal),
  });

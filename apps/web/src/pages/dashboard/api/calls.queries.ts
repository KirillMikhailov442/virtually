import { queryOptions } from '@tanstack/react-query'

import { CALL_QUERY_KEYS, fetchCalls } from '@entities/call'
import type { Locale } from '@shared/i18n'

export const callsQueryOptions = (locale: Locale) =>
  queryOptions({
    queryKey: CALL_QUERY_KEYS.list(locale),
    queryFn: ({ signal }) => fetchCalls(locale, signal),
    staleTime: 30_000,
  })
